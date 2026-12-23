/* =====================================================================
   CONFIGURAÇÃO DO SITE
   Autor: Lucas da Conceição
   Tudo que muda (nome, contatos, projetos) fica neste arquivo.
   ===================================================================== */
window.SITE = {
  empresa: 'CSForge',
  slogan: 'Tecnologia sob medida para o seu negócio',
  email: 'lucas13das@gmail.com',
  whatsapp: '5514982198970',
  logo: 'logo-mark.png',
  foto: 'foto.jpg',
  fundador: 'Lucas da Conceição',
  cargo: 'Desenvolvedor Full Stack e Fundador',
  sobre: 'Sou estudante de Desenvolvimento de Sistemas e construo aplicações web e mobile completas, do banco de dados à interface. A empresa nasceu para transformar boas ideias em produtos digitais reais, com acabamento profissional e foco no resultado do cliente.',

  /* Supabase (login e cadastro de verdade).
     Deixe vazio para rodar em MODO DEMONSTRAÇÃO (dados só no navegador). */
  supabaseUrl: '',
  supabaseKey: '',

  /* Catálogo de projetos. Para adicionar um novo, copie um bloco.
     Com Supabase configurado, o catálogo é lido do banco (tabela projetos) e este bloco só serve de reserva.
     Sem Supabase, url = link do sistema no ar (vazio = mostra "Em breve"). */
  projetos: [
    {
      nome: 'CISIA',
      categoria: 'Plataforma educacional',
      status: 'Em desenvolvimento',
      icone: '🎓',
      descricao: 'Plataforma colaborativa de perguntas e respostas para estudantes, com assistente de IA, gamificação, ranking, chat entre perfis e moderação.',
      tags: ['Supabase', 'Realtime', 'IA', 'Gamificação'],
      url: ''
    },
    {
      nome: 'AgendaFácil',
      categoria: 'Agendamento online',
      status: 'Disponível para venda',
      icone: '📅',
      descricao: 'Sistema de agendamento white-label para barbearias, clínicas e estúdios, com página pública do cliente e confirmação por WhatsApp.',
      tags: ['Supabase', 'White-label', 'WhatsApp'],
      url: ''
    },
    {
      nome: 'Portfólio Lucas da Conceição',
      categoria: 'Portfólio interativo',
      status: 'Concluído',
      icone: '🚀',
      descricao: 'Portfólio pessoal com partículas 3D que mudam de forma e reagem ao mouse, esfera de tecnologias, terminal interativo, paleta de comandos (Ctrl+K) e PWA instalável.',
      tags: ['Three.js', 'WebGL', 'PWA', 'JavaScript'],
      url: ''
    },
    {
      nome: 'ForgeMenu',
      categoria: 'Cardápio digital',
      status: 'Disponível para venda',
      icone: '🍔',
      descricao: 'Cardápio digital com QR Code, Pix e painel de pedidos em tempo real com alerta sonoro, relatórios e QR por mesa. Funciona em modo demonstração ou com Supabase.',
      tags: ['Supabase', 'Realtime', 'Pix', 'PWA'],
      url: 'https://forgemenu.vercel.app/'
    },
    {
      nome: 'ForgeDay',
      categoria: 'Rotina e produtividade',
      status: 'Disponível para venda',
      icone: '✅',
      descricao: 'App de rotina com agenda, tarefas, hábitos com sequência e foco Pomodoro. Instalável no celular (PWA) e funciona offline.',
      tags: ['PWA', 'Offline', 'JavaScript'],
      url: 'https://forgeday-ruby.vercel.app/'
    },
    {
      nome: 'ForgeCRM',
      categoria: 'Funil de vendas e clientes',
      status: 'Disponível para venda',
      icone: '🧲',
      descricao: 'Mini CRM com funil de vendas em kanban, cadastro de clientes, histórico de interações, follow-ups e painel de resultados.',
      tags: ['PWA', 'Kanban', 'Offline', 'JavaScript'],
      url: ''
    },
    {
      nome: 'ForgeRush',
      categoria: 'Jogo web 3D',
      status: 'Disponível para venda',
      icone: '🎮',
      descricao: 'Jogo arcade 3D neon em Three.js: corredor infinito com obstáculos, power-ups, ranking e controles por teclado ou toque. Instalável (PWA) e funciona offline.',
      tags: ['Three.js', 'WebGL', 'PWA', 'JavaScript'],
      url: ''
    }
  ],

  servicos: [
    { icone: '🧩', titulo: 'Sistemas sob medida', texto: 'Desenvolvemos o sistema exato que o seu negócio precisa, do planejamento à entrega.' },
    { icone: '🌐', titulo: 'Sites e portais', texto: 'Sites profissionais, rápidos e responsivos, prontos para converter visitas em clientes.' },
    { icone: '📱', titulo: 'Aplicativos', texto: 'Apps para Android e iOS com a identidade da sua marca.' },
    { icone: '🤖', titulo: 'Automação e IA', texto: 'Atendimento, agendamentos e rotinas automatizados para você ganhar tempo.' }
  ]
};
