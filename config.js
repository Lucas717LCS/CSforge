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
  supabaseUrl: 'https://artejxudvvhidasvuaqg.supabase.co',
  supabaseKey: 'sb_publishable__1ckb_t5raJvNs2lZtjCow_haHQvBIa',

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
    }
  ],

  servicos: [
    { icone: '🧩', titulo: 'Sistemas sob medida', texto: 'Desenvolvemos o sistema exato que o seu negócio precisa, do planejamento à entrega.' },
    { icone: '🌐', titulo: 'Sites e portais', texto: 'Sites profissionais, rápidos e responsivos, prontos para converter visitas em clientes.' },
    { icone: '📱', titulo: 'Aplicativos', texto: 'Apps para Android e iOS com a identidade da sua marca.' },
    { icone: '🤖', titulo: 'Automação e IA', texto: 'Atendimento, agendamentos e rotinas automatizados para você ganhar tempo.' }
  ]
};
