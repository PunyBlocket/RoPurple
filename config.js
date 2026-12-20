/* ==========================================================
   RoPurple — CONFIGURAÇÃO DO SITE
   Edite apenas este arquivo para mudar textos, links, música
   e cores. Não precisa mexer no index.html nem no script.js.

   Ícones disponíveis (use o nome entre aspas):
   sparkles, zap, gift, shield-check, download, info, copy, check,
   mail, globe, play, music, monitor, link, external-link,
   github, discord, youtube, tiktok, instagram, x, twitch,
   roblox, spotify, telegram, whatsapp
   ========================================================== */

window.SITE_CONFIG = {

  /* ---------- Identidade ---------- */
  name: "RoPurple Profile Enhancer",   // nome completo (título da página)
  shortName: "RoPurple",               // nome curto (topo do site)
  tabTitle: "RoPurple",                // texto que aparece na aba do navegador
  trademark: true,                     // true = mostra o símbolo ™ ao lado do nome
  tagline: "Formas recomendadas de melhorar sua experiência no Roblox.",
  description:
    "Uma extensão para navegador que deixa o seu perfil e a sua experiência no Roblox mais completos, de um jeito leve e simples de usar.",
  version: "3.14",

  /* ---------- Download ----------
     Coloque o arquivo .zip dentro da pasta /downloads
     e escreva o nome certinho aqui embaixo. */
  download: {
    file: "downloads/RoPurple.zip",
    label: "Baixar extensão",
    info: "Não precisa extrair · Envie seu feedback!"
  },

  /* ---------- Links no topo do site ----------
     Cada link só aparece se "enabled" for true E tiver uma "url".
     Os ícones aparecem ao lado esquerdo de Recursos / Instalar / Dúvidas.
     Se nenhum estiver ativo, nada aparece no site. */
  links: [
    { icon: "github",    label: "GitHub",    url: "https://github.com/PunyBlocket/RoPurple2", enabled: false },
    { icon: "discord",   label: "Discord",   url: "", enabled: false },
    { icon: "youtube",   label: "YouTube",   url: "", enabled: false },
    { icon: "tiktok",    label: "TikTok",    url: "", enabled: false },
    { icon: "instagram", label: "Instagram", url: "", enabled: false },
    { icon: "x",         label: "X",         url: "", enabled: false },
    { icon: "mail",      label: "E-mail",    url: "", enabled: false }   // exemplo: "mailto:seuemail@exemplo.com"
  ],

  /* ---------- Música de fundo ----------
     1) Coloque o arquivo de áudio em /assets (ex.: assets/musica.mp3)
     2) Escreva o nome em "file" e mude "enabled" para true.
     O site tenta tocar assim que abrir. Se o navegador bloquear, a música
     começa silenciada e o botão no canto inferior esquerdo libera o som. */
  music: {
    enabled: true,
    file: "assets/musica.mp3",
    volume: 0.3,     // de 0 (mudo) a 1 (máximo)
    loop: true
  },

  /* ---------- Fundo animado ----------
     animated: false desliga o movimento
     speed:    velocidade (1 = normal, 0.5 = mais lento)
     intensity: força das cores (1 = normal, 0.7 = mais discreto)
     cells:    quantidade de manchas (1 a 6) */
  background: {
    animated: true,
    speed: 1,
    intensity: 1,
    cells: 6
  },

  /* ---------- Cores do tema (baseadas na logo) ---------- */
  theme: {
    accent: "#a86cfc",       // roxo principal
    accentStrong: "#7830e4", // roxo mais escuro (gradientes)
    accentSoft: "#c09cfc",   // roxo claro (detalhes)
    background: "#0c0716",   // fundo da página
    surface: "#161026"       // fundo dos cartões
  },

  /* ---------- Recursos (cartões da seção "Por que usar") ---------- */
  features: [
    {
      icon: "sparkles",
      title: "Perfil melhorado",
      text: "Deixe seu perfil do Roblox mais completo e com uma aparência mais agradável."
    },
    {
      icon: "zap",
      title: "Leve e rápido",
      text: "Funciona direto no navegador, sem deixar o seu computador mais lento."
    },
    {
      icon: "gift",
      title: "100% gratuito",
      text: "Sem cadastro, sem assinatura e sem custo nenhum para usar."
    },
    {
      icon: "shield-check",
      title: "Simples e transparente",
      text: "Você instala por conta própria, direto no seu navegador, em poucos passos."
    }
  ],

  /* ---------- Instalação ---------- */
  stepsTitle: "Como instalar",
  stepsSubtitle: "Leva cerca de 1 minuto. O passo a passo muda sozinho de acordo com o seu navegador.",

  /* Textos do passo a passo. Palavras entre chaves são trocadas automaticamente:
     {browser} = nome do navegador, {url} = endereço de extensões, {dev} = onde fica
     o modo do desenvolvedor, {mod} = Ctrl (Windows/Linux) ou ⌘ (Mac). */
  steps: [
    {
      title: "Abra a página de extensões",
      text: "Clique no endereço abaixo para copiá-lo. Depois cole na barra de endereços do {browser} ({mod} + L, depois {mod} + V) e aperte Enter.",
      address: true
    },
    {
      title: "Ligue o modo do desenvolvedor",
      text: "{dev}"
    },
    {
      title: "Arraste o arquivo .zip",
      text: "Arraste o arquivo .zip baixado, sem extrair, para dentro da página de extensões do {browser} e solte."
    },
    {
      title: "Confirme a instalação",
      text: "Clique em “Adicionar extensão” quando o {browser} perguntar. Pronto, é só usar."
    }
  ],

  stepsTip:
    "Se o navegador avisar sobre extensões no modo desenvolvedor, é normal. Clique em “Manter” e não desative a extensão.",

  /* Mensagens para quem usa um navegador sem suporte */
  unsupported: {
    firefox: "Você está no Firefox. Por enquanto a extensão só funciona em navegadores baseados no Chromium. Abra este site em um deles para instalar.",
    safari: "Você está no Safari. Por enquanto a extensão só funciona em navegadores baseados no Chromium. Abra este site em um deles para instalar.",
    mobile: "A instalação por arquivo .zip só funciona em navegadores de computador. Abra este site no seu computador para instalar.",
    unknown: "Não conseguimos identificar o seu navegador. Escolha um dos navegadores abaixo para ver o passo a passo."
  },

  /* ---------- Navegadores baseados em Chromium ----------
     url = endereço da página de extensões
     dev = onde fica a chave do modo do desenvolvedor */
  browsers: {
    chrome: {
      name: "Google Chrome",
      icon: "googlechrome",
      url: "chrome://extensions",
      dev: "No canto superior direito da página, ligue a chave “Modo do desenvolvedor”. Ela fica azul quando está ligada."
    },
    edge: {
      name: "Microsoft Edge",
      icon: "globe",
      url: "edge://extensions",
      dev: "No menu à esquerda da página, na parte de baixo, ligue a chave “Modo do desenvolvedor”."
    },
    brave: {
      name: "Brave",
      icon: "brave",
      url: "brave://extensions",
      dev: "No canto superior direito da página, ligue a chave “Modo do desenvolvedor”."
    },
    opera: {
      name: "Opera",
      icon: "opera",
      url: "opera://extensions",
      dev: "No canto superior direito da página, ligue a chave “Modo do desenvolvedor”."
    },
    operagx: {
      name: "Opera GX",
      icon: "operagx",
      url: "opera://extensions",
      dev: "No canto superior direito da página, ligue a chave “Modo do desenvolvedor”."
    },
    vivaldi: {
      name: "Vivaldi",
      icon: "vivaldi",
      url: "vivaldi://extensions",
      dev: "No canto superior direito da página, ligue a chave “Modo do desenvolvedor”."
    }
  },

  /* ---------- Perguntas frequentes ---------- */
  faqTitle: "Dúvidas frequentes",
  faq: [
    {
      q: "Por que não está na Chrome Web Store?",
      a: "Publicar na loja exige uma taxa de cadastro de desenvolvedor, e o projeto ainda é independente. Por isso a instalação é manual, mas leva só um minuto."
    },
    {
      q: "Funciona em quais navegadores?",
      a: "Funciona no Google Chrome e em navegadores baseados no Chromium: Microsoft Edge, Brave, Opera, Opera GX e Vivaldi. Por enquanto não funciona no Firefox nem no Safari."
    },
    {
      q: "Funciona no celular?",
      a: "Não. A instalação por arquivo .zip só funciona em navegadores de computador."
    },
    {
      q: "Como atualizo para uma versão nova?",
      a: "Baixe a versão mais recente aqui no site e instale seguindo o mesmo passo a passo."
    }
  ],

  /* ---------- Rodapé ---------- */
  footer: {
    text: "© {year} RoPurple™. Todos os direitos reservados.",
    disclaimer:
      "Projeto independente, não afiliado, associado nem endossado pela Roblox Corporation. Roblox é marca de seus respectivos donos."
  }
};
