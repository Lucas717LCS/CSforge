/* Cena 3D do hero (Three.js). Autor: Lucas da Conceição */
(function(){
  const canvas = document.getElementById('scene');
  if(!canvas || !window.THREE) return;
  let renderer;
  try{ renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true}); }
  catch(e){ canvas.style.display='none'; return; }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05070d, 0.045);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 0, 9);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const BLUE = 0x2f7bff, CYAN = 0x38bdf8;

  // luzes
  scene.add(new THREE.AmbientLight(0x1a2a55, 0.9));
  const l1 = new THREE.PointLight(CYAN, 2.2, 30); l1.position.set(5, 4, 6); scene.add(l1);
  const l2 = new THREE.PointLight(BLUE, 2.6, 30); l2.position.set(-6, -3, 4); scene.add(l2);

  // grupo principal (lado direito no desktop)
  const hero = new THREE.Group(); scene.add(hero);

  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.6, 0.46, 220, 28),
    new THREE.MeshStandardMaterial({color:0x0b1a3a, metalness:.9, roughness:.25, emissive:0x0b3a9a, emissiveIntensity:.55})
  );
  hero.add(knot);

  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.9, 1),
    new THREE.MeshBasicMaterial({color:CYAN, wireframe:true, transparent:true, opacity:.22})
  );
  hero.add(wire);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.6, 0.015, 8, 160),
    new THREE.MeshBasicMaterial({color:BLUE, transparent:true, opacity:.7})
  );
  ring.rotation.x = Math.PI / 2.4; hero.add(ring);

  const ring2 = ring.clone(); ring2.scale.setScalar(1.25); ring2.rotation.set(Math.PI/1.8, .5, 0);
  ring2.material = ring.material.clone(); ring2.material.opacity = .35; hero.add(ring2);

  // satélites
  const sats = [];
  for(let i=0;i<5;i++){
    const m = new THREE.Mesh(
      new THREE.OctahedronGeometry(.16 + Math.random()*.1),
      new THREE.MeshBasicMaterial({color: i%2 ? CYAN : 0xffffff})
    );
    sats.push({m, r:3.2+Math.random()*1.4, s:.3+Math.random()*.5, o:Math.random()*6.28, y:(Math.random()-.5)*2.4});
    hero.add(m);
  }

  // partículas
  const N = 900, pos = new Float32Array(N*3);
  for(let i=0;i<N;i++){
    pos[i*3]   = (Math.random()-.5)*40;
    pos[i*3+1] = (Math.random()-.5)*24;
    pos[i*3+2] = (Math.random()-.5)*30 - 4;
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(pg, new THREE.PointsMaterial({color:0x7fb2ff, size:.045, transparent:true, opacity:.8}));
  scene.add(points);

  // interação
  const mouse = {x:0, y:0, tx:0, ty:0};
  addEventListener('pointermove', e => {
    mouse.tx = (e.clientX / innerWidth - .5) * 2;
    mouse.ty = (e.clientY / innerHeight - .5) * 2;
  }, {passive:true});

  function resize(){
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const wide = w > 860;
    hero.position.set(wide ? 3.6 : 0, wide ? 0 : 2.4, 0);
    hero.scale.setScalar(wide ? 1 : .62);
  }
  resize(); addEventListener('resize', resize);

  let visible = true;
  new IntersectionObserver(en => visible = en[0].isIntersecting).observe(canvas);

  const clock = new THREE.Clock();
  function tick(){
    requestAnimationFrame(tick);
    if(!visible) return;
    const t = clock.getElapsedTime() * (reduce ? .15 : 1);
    mouse.x += (mouse.tx - mouse.x) * .05;
    mouse.y += (mouse.ty - mouse.y) * .05;

    knot.rotation.x = t * .25 + mouse.y * .4;
    knot.rotation.y = t * .35 + mouse.x * .5;
    wire.rotation.y = -t * .12; wire.rotation.x = t * .08;
    ring.rotation.z = t * .2; ring2.rotation.z = -t * .15;
    hero.position.y += ((Math.sin(t) * .15) - (hero.position.y - (innerWidth > 860 ? 0 : 2.4))) * .02;

    sats.forEach(s => {
      const a = t * s.s + s.o;
      s.m.position.set(Math.cos(a) * s.r, s.y + Math.sin(a * 1.3) * .4, Math.sin(a) * s.r);
      s.m.rotation.x = a * 2; s.m.rotation.y = a;
    });

    points.rotation.y = t * .015 + mouse.x * .05;
    camera.position.x = mouse.x * .6; camera.position.y = -mouse.y * .4;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  tick();
})();
