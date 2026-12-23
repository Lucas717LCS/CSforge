/* Lógica do portal. Autor: Lucas da Conceição */
(function(){
  const C = window.SITE;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const store = {
    get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } },
    set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} },
    del(k){ try{ localStorage.removeItem(k); }catch(e){} }
  };
  const zapLink = msg => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;
  const fmtFone = n => { const d=String(n).replace(/\D/g,'').replace(/^55/,''); return d.length>=10 ? `(${d.slice(0,2)}) ${d.slice(2,d.length-4)}-${d.slice(-4)}` : n; };
  function toast(m){ const t=$('toast'); t.textContent=m; t.classList.add('show'); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.remove('show'),3200); }

  /* ---------- Textos da configuração ---------- */
  document.title = `${C.empresa} | ${C.slogan}`;
  ['navNome','footNome','footNome2'].forEach(i => $(i).textContent = C.empresa);
  $('heroSlogan').textContent = C.slogan;
  $('fotoFundador').src = C.foto;
  $('nomeFundador').textContent = C.fundador;
  $('cargoFundador').textContent = C.cargo;
  $('textoSobre').textContent = C.sobre;
  $('ano').textContent = new Date().getFullYear();
  $('zapTexto').textContent = fmtFone(C.whatsapp);
  $('mailTexto').textContent = C.email;
  const zapGeral = zapLink(`Olá! Vim pelo site da ${C.empresa} e gostaria de solicitar um orçamento.`);
  $('cardZap').href = zapGeral; $('ctaOrcamento').href = zapGeral; $('ctaSobre').href = zapGeral;
  $('cardMail').href = `mailto:${C.email}?subject=${encodeURIComponent('Orçamento - ' + C.empresa)}`;

  /* ---------- Autenticação (Supabase ou modo demonstração) ---------- */
  const useSB = !!(C.supabaseUrl && C.supabaseKey && window.supabase);
  const sb = useSB ? window.supabase.createClient(C.supabaseUrl, C.supabaseKey) : null;
  let user = null;
  let lista = C.projetos;

  /* Com Supabase, o catálogo vem do banco (só para quem está logado). Sem ele, usa o config.js */
  async function carregarProjetos(){
    lista = C.projetos;
    if(!useSB || !user) return;
    try{
      const { data, error } = await sb.from('projetos').select('*').eq('ativo', true).order('ordem');
      if(!error && data && data.length) lista = data.map(p => ({ ...p, tags: p.tags || [] }));
    }catch(e){}
  }
  function registrarInteresse(projeto){
    if(!useSB || !user) return;
    sb.from('leads').insert({ projeto }).then(() => {}, () => {});
  }

  async function sha(t){
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('csforge:' + t));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2,'0')).join('');
  }
  async function getUser(){
    if(useSB){
      const { data } = await sb.auth.getSession();
      const u = data.session?.user;
      return u ? { email:u.email, nome:u.user_metadata?.nome || u.email.split('@')[0] } : null;
    }
    return store.get('csf_session');
  }
  async function signIn(email, senha){
    if(useSB){
      const { data, error } = await sb.auth.signInWithPassword({ email, password:senha });
      if(error) throw new Error('E-mail ou senha incorretos.');
      return { email, nome:data.user.user_metadata?.nome || email.split('@')[0] };
    }
    const users = store.get('csf_users') || {};
    const u = users[email];
    if(!u || u.hash !== await sha(senha)) throw new Error('E-mail ou senha incorretos.');
    const s = { email, nome:u.nome }; store.set('csf_session', s); return s;
  }
  async function signUp(nome, email, senha){
    if(useSB){
      const { data, error } = await sb.auth.signUp({ email, password:senha, options:{ data:{ nome } } });
      if(error) throw new Error(error.message);
      if(!data.session) return null; // precisa confirmar e-mail
      return { email, nome };
    }
    const users = store.get('csf_users') || {};
    if(users[email]) throw new Error('Este e-mail já está cadastrado.');
    users[email] = { nome, hash: await sha(senha) }; store.set('csf_users', users);
    const s = { email, nome }; store.set('csf_session', s); return s;
  }
  async function signOut(){
    if(useSB) await sb.auth.signOut(); else store.del('csf_session');
    user = null; renderAll(); toast('Você saiu da conta.');
  }

  /* ---------- Renderização ---------- */
  function renderNav(){
    $('navActions').innerHTML = user
      ? `<div class="user"><span>Olá, <b>${esc(user.nome.split(' ')[0])}</b></span><button class="btn ghost sm" id="bSair">Sair</button></div>`
      : `<button class="btn ghost sm" id="bEntrar">Entrar</button><button class="btn primary sm" id="bCriar">Criar conta</button>`;
    if(user) $('bSair').onclick = signOut;
    else { $('bEntrar').onclick = () => openModal('login'); $('bCriar').onclick = () => openModal('cad'); }
  }

  const LOGOS = { 'ForgeMenu': 'logo-forgemenu.png', 'ForgeDay': 'logo-forgeday.png', 'ForgeCRM': 'logo-forgecrm.png', 'ForgeRush': 'logo-forgerush.png' };
  function renderProjetos(){
    $('gridProjetos').innerHTML = lista.map((p, i) => {
      const body = `
        <span class="status">${esc(p.status)}</span>
        <div class="ic ${LOGOS[p.nome] ? 'has-logo' : ''}">${LOGOS[p.nome] ? `<img src="${LOGOS[p.nome]}" alt="${esc(p.nome)}">` : p.icone}</div>
        <h3>${esc(p.nome)}</h3>
        <div class="cat">${esc(p.categoria)}</div>
        <p>${esc(p.descricao)}</p>
        <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>`;
      if(!user){
        return `<article class="card tilt locked reveal"><div class="body">${body}</div>
          <div class="lock"><span>🔒</span><p>Entre para ver este projeto</p>
          <button class="btn primary sm" data-login>Entrar ou criar conta</button></div></article>`;
      }
      const acesso = p.url
        ? `<a class="btn primary sm" href="${esc(p.url)}" target="_blank" rel="noopener">Acessar projeto</a>`
        : `<button class="btn ghost sm" disabled>Em breve</button>`;
      const pedido = zapLink(`Olá! Sou ${user.nome} e tenho interesse no projeto ${p.nome}. Podemos conversar?`);
      return `<article class="card tilt reveal">${body}
        <div class="card-actions">${acesso}<a class="btn ghost sm" href="${pedido}" data-interesse="${esc(p.nome)}" target="_blank" rel="noopener">Tenho interesse</a></div></article>`;
    }).join('');
    document.querySelectorAll('[data-login]').forEach(b => b.onclick = () => openModal('login'));
    document.querySelectorAll('[data-interesse]').forEach(a => a.addEventListener('click', () => registrarInteresse(a.dataset.interesse)));
    initTilt(); initReveal();
  }

  function renderServicos(){
    $('gridServicos').innerHTML = C.servicos.map(s => `
      <article class="card tilt reveal"><div class="ic">${s.icone}</div><h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p></article>`).join('');
    initTilt(); initReveal();
  }
  async function renderAll(){ renderNav(); await carregarProjetos(); renderProjetos(); }

  /* ---------- Modal ---------- */
  let modo = 'login';
  function openModal(m){
    setModo(m); $('modal').hidden = false; $('fMsg').textContent = ''; $('fMsg').className = 'msg';
    $('demoAviso').hidden = useSB; setTimeout(() => $(m==='cad' ? 'fNome' : 'fEmail').focus(), 50);
  }
  function closeModal(){ $('modal').hidden = true; $('form').reset(); }
  function setModo(m){
    modo = m; const cad = m === 'cad';
    $('tabLogin').classList.toggle('on', !cad); $('tabCad').classList.toggle('on', cad);
    $('lNome').hidden = !cad; $('mTitulo').textContent = cad ? 'Crie sua conta' : 'Acesse sua conta';
    $('fBtn').textContent = cad ? 'Criar conta' : 'Entrar';
    $('fSenha').autocomplete = cad ? 'new-password' : 'current-password';
  }
  $('tabLogin').onclick = () => setModo('login');
  $('tabCad').onclick = () => setModo('cad');
  $('mFechar').onclick = closeModal;
  $('modal').addEventListener('mousedown', e => { if(e.target === $('modal')) closeModal(); });
  addEventListener('keydown', e => { if(e.key === 'Escape' && !$('modal').hidden) closeModal(); });

  $('form').addEventListener('submit', async e => {
    e.preventDefault();
    const nome = $('fNome').value.trim(), email = $('fEmail').value.trim().toLowerCase(), senha = $('fSenha').value;
    const msg = $('fMsg'); msg.className = 'msg';
    if(modo === 'cad' && nome.length < 2) return msg.textContent = 'Informe seu nome completo.';
    if(!/^\S+@\S+\.\S+$/.test(email)) return msg.textContent = 'Informe um e-mail válido.';
    if(senha.length < 6) return msg.textContent = 'A senha precisa ter ao menos 6 caracteres.';
    $('fBtn').disabled = true; msg.textContent = '';
    try{
      const u = modo === 'cad' ? await signUp(nome, email, senha) : await signIn(email, senha);
      if(!u){ msg.className = 'msg ok'; msg.textContent = 'Conta criada! Confirme o e-mail e depois entre.'; setModo('login'); }
      else { user = u; closeModal(); renderAll(); toast(`Bem-vindo, ${u.nome.split(' ')[0]}!`); location.hash = '#projetos'; }
    }catch(err){ msg.textContent = err.message; }
    $('fBtn').disabled = false;
  });

  /* ---------- Efeitos: tilt 3D, reveal, contadores, menu ---------- */
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function initTilt(){
    if(!fine || reduce) return;
    document.querySelectorAll('.tilt:not([data-t])').forEach(el => {
      el.dataset.t = 1;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(900px) rotateX(${(.5 - y) * 12}deg) rotateY(${(x - .5) * 14}deg) translateZ(8px)`;
        el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
      });
      el.addEventListener('pointerleave', () => el.style.transform = '');
    });
  }
  const io = new IntersectionObserver(en => en.forEach(x => { if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold:.12 });
  function initReveal(){ document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el)); }

  document.querySelectorAll('[data-count]').forEach(el => {
    const alvo = +el.dataset.count, t0 = performance.now();
    (function step(t){ const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3))); if(p < 1) requestAnimationFrame(step); })(t0);
  });

  const nav = $('nav'); const onScroll = () => nav.classList.toggle('solid', scrollY > 30);
  addEventListener('scroll', onScroll, { passive:true }); onScroll();
  $('burger').onclick = () => $('links').classList.toggle('open');
  $('links').addEventListener('click', e => { if(e.target.tagName === 'A') $('links').classList.remove('open'); });

  /* ---------- Início ---------- */
  renderServicos();
  getUser().then(u => { user = u; renderAll(); initReveal(); });
  if(useSB) sb.auth.onAuthStateChange(async () => { user = await getUser(); renderAll(); });
})();
