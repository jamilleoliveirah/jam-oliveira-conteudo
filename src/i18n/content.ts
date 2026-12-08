import { useLang } from "./lang";

const pt = {
  common: {
    enlargedAlt: "Imagem ampliada",
  },
  nav: {
    brand: "Portfólio",
    menuLabel: "Meus Trabalhos",
    items: {
      projects: "Projetos & Campanhas",
      blog: "Blog | SEO",
      editorials: "Editoriais",
      email: "E-mail Marketing",
      events: "Eventos",
      video: "Roteirização de Projeto Audiovisual",
      ebooks: "E-books & Materiais Ricos",
      social: "Redes Sociais",
    },
  },
  hero: {
    role: "Estrategista de Conteúdo | Redatora & Social Media",
    photoAlt: "Jamile Oliveira - Estrategista de Conteúdo",
    bio: [
      "Sou formada em Relações Públicas e construí minha trajetória unindo duas paixões: a escrita e o marketing digital. Há mais de 9 anos, atuo em diferentes frentes da comunicação, com uma visão estratégica e integrada sobre conteúdo, marcas e audiências.",
      "Minha atuação reúne estratégia de conteúdo, copywriting, planejamento e liderança de campanhas e projetos de comunicação. Desenvolvo estratégias editoriais e conteúdos para diferentes plataformas e formatos, conectando criatividade e análise de resultados aos objetivos do negócio.",
      "Sou uma profissional de conteúdo que gosta de transformar ideias em estratégias, histórias e experiências capazes de gerar conexão e impacto.",
    ],
  },
  projects: {
    title: "Projetos & Campanhas",
    name: "HT Academy",
    imageAlt: "HT Academy - Liderando Iniciativas de Acessibilidade Digital",
    description:
      "Liderança do projeto de Criação da HT Academy, plataforma de cursos da Hand Talk. O MVP tinha como objetivo lançar o curso Liderando Iniciativas de Acessibilidade Digital, onde pude:",
    bullets: [
      "Definir todo o planejamento tático e operacional, além da estratégia de comunicação do lançamento.",
      "Desenhar a temática e grade curricular de módulos do curso.",
      "Alinhar parceiros, apoio e fornecedores e times envolvidos.",
      "Acompanhar de perto a dinâmica entre necessidades X viabilidade técnica.",
      "Direcionar e revisar o processo de edição das aulas gravadas.",
      "Montagem final do curso.",
      "Execução do plano de comunicação pré, lançamento e pós.",
    ],
    resultsTitle: "Resultados",
    results: [
      { value: "+3mil", label: "Usuários ativos no domínio do curso, com um mês de lançamento" },
      { value: "+40mil", label: "Impressões alcançadas em Instagram, LinkedIn e YouTube" },
      { value: "+1.379", label: "Alunos e constância no crescimento de alunos ao longo do ano" },
      { value: "+50", label: "Menções ao curso nas redes sociais, principalmente no LinkedIn" },
      { value: "+R$247k", label: "Retorno de mídia espontânea em assessoria de imprensa" },
    ],
  },
  gaad: {
    name: "GAAD",
    videoTitle: "Campanha GAAD - Hand Talk",
    imageAlts: [
      "Campanha GAAD - O que é, o que é",
      "Campanha GAAD - Casas Bahia + Hand Talk",
      "Campanha GAAD - 3 dicas para tornar a comunicação mais acessível",
      "Campanha GAAD - 1 bilhão de pessoas vivem com alguma deficiência",
    ],
    paragraphs: [
      "O Dia Global de Conscientização sobre Acessibilidade (GAAD), é uma das principais datas da Hand Talk. Pela primeira vez, a data foi transformada em uma campanha integrada, transformando o dia em uma Semana GAAD, com foco em educação, engajamento e posicionamento de marca.",
      "A ação trouxe conteúdos informativos e pílulas rápidas em reels para as redes sociais, conectando o público a dicas práticas de acessibilidade digital. No pilar B2B, a campanha ganhou força com o case da Casas Bahia, que evidenciou o impacto da acessibilidade nos negócios e reforçou o valor da Hand Talk como parceira estratégica.",
    ],
    deliverablesTitle: "Principais entregas:",
    deliverables: [
      "Liderança da campanha.",
      "Planejamento.",
      "Definição da estratégia de comunicação e narrativa.",
      "Roteirização e direcionamento do case Casas Bahia.",
      "Alinhamento entre times de conteúdo, design e audiovisual.",
    ],
    resultsTitle: "Resultados:",
    results: [
      { value: "+3mil", label: "Visitantes na LP de conversão" },
      { value: "+20mil", label: "Impressões alcançadas em Instagram, LinkedIn e YouTube" },
      { value: "+R$36k", label: "Retorno de mídia espontânea em assessoria de imprensa" },
    ],
  },
  campaigns: {
    conceptLabel: "Conceito criativo",
    previousGroup: "Grupo anterior de vídeos",
    nextGroup: "Próximo grupo de vídeos",
    goToGroup: "Ir para o grupo",
    videoLabel: "Publicação",
    september: {
      name: "Setembro Surdo 2025",
      description: "Campanha de valorização da comunidade surda, com foco em identidade, cultura, resistência, direitos e protagonismo. A proposta foi dar visibilidade às vivências e perspectivas de pessoas surdas, reforçando sua presença e participação na sociedade e se afastando de narrativas capacitistas ou assistencialistas.",
      concept: "Mais que um mês, um sinal de resistência.",
      themes: ["Identidade", "Cultura", "Resistência", "Protagonismo", "Direitos"],
    },
    libras: {
      name: "Mês da Libras 2026 | Por trás da tecnologia",
      description: "Como parte da campanha Mês da Libras 2026, guiada pelo mote “Libras transforma”, a série Por trás da tecnologia apresentou os especialistas e linguistas da Hand Talk que estão por trás das soluções da marca. A proposta foi humanizar a tecnologia, aproximando o público das pessoas, dos conhecimentos e do trabalho envolvidos no desenvolvimento dessas soluções.",
      concept: "Por trás da tecnologia",
      themes: [],
    },
  },
  blog: {
    title: "Blog | SEO",
    subtitle: "Artigos otimizados para mecanismos de busca",
    posts: {
      hugoMaya: {
        title: "Hugo e Maya: como surgiram os personagens da Hand Talk?",
        category: "Acessibilidade",
      },
      handTalkApp: {
        title: "Como usar o Hand Talk App: tradutor de Línguas de Sinais",
        category: "Acessibilidade",
      },
      whatsappBusiness: {
        title: "Por que usar o WhatsApp Business na minha empresa?",
        category: "Telecomunicações",
      },
      customerCentric: {
        title: "Customer Centric: a cultura do cliente no centro da estratégia",
        category: "Telecomunicações",
      },
      fiveGVoip: {
        title: "5G e telefonia VoIP",
        category: "Telecomunicações",
      },
      schoolSecurity: {
        title:
          "Segurança no ambiente educacional: sua instituição está pronta para um retorno seguro às aulas?",
        category: "Segurança",
      },
      digitalSecurity: {
        title: "A transformação digital na Security",
        category: "Segurança",
      },
      securityProfessional: {
        title: "Quais os limites de atuação de um profissional de segurança privada?",
        category: "Segurança",
      },
      regulatedSecurity: {
        title: "Consequências de não investir em empresas de segurança regularizadas",
        category: "Segurança",
      },
      securityCareer: {
        title: "Como conquistar uma vaga de vigilante em 2023",
        category: "Segurança",
      },
      checkupExams: {
        title: "Exames laboratoriais necessários para um check-up completo",
        category: "Saúde",
      },
      alcoholExams: {
        title: "Exames laboratoriais: como o álcool interfere nos resultados?",
        category: "Saúde",
      },
      lawallLab: {
        title: "Laboratório em Juiz de Fora: conte com a estrutura do Lawall",
        category: "Saúde",
      },
      perishableProducts: {
        title: "Produtos perecíveis em restaurantes: riscos e cuidados",
        category: "Gastronomia",
      },
      deliveryPackaging: {
        title: "Melhores práticas de embalagens para delivery",
        category: "Gastronomia",
      },
      winterGourmet: {
        title: "Inverno Gourmet: estratégias para encantar clientes mesmo no frio",
        category: "Gastronomia",
      },
      aiTelephony: {
        title: "Impactos da inteligência artificial na telefonia empresarial",
        category: "Telecomunicações",
      },
    },
  },
  editorials: {
    title: "Editoriais",
    subtitle:
      "Conteúdos institucionais, materiais de branding, noticiais, colunas e outros formatos para veículos de Imprensa",
    items: {
      securityReferencia: {
        title: "Security: referência em segurança e serviços terceirizados",
        description: "Especial Publicitário para o G1 de Presidente Prudente",
      },
      checklist: {
        title: "Checklist: as responsabilidades de uma empresa terceirizada",
        description: "Especial Publicitário Security - G1",
      },
      predios: {
        title: "Serviços para prédios comerciais: conheça os mais importantes",
        description: "Especial Publicitário Security - G1",
      },
      geracaoZ: {
        title: "Geração Z: o poder de mudança desses profissionais à frente das lideranças",
        description: "Coluna Carreiras e Gerações - Tribuna de Minas",
      },
    },
  },
  email: {
    title: "E-mail Marketing",
    subtitle: "Campanhas estratégicas de e-mail e fluxos de comunicação e foco em conversão",
    campaignAltPrefix: "E-mail Marketing - Campanha",
  },
  video: {
    title: "Roteirização de Projeto Audiovisual",
    subtitle:
      "Desenvolvimento de roteiros criativos para vídeos institucionais, educacionais e publicitários",
  },
  ebooks: {
    title: "E-books & Materiais Ricos",
    subtitle: "Conteúdos exclusivos e materiais educativos em diversos formatos",
    tapToView: "Toque para visualizar o PDF",
    viewPdf: "Visualizar PDF",
  },
  social: {
    title: "Redes Sociais",
    subtitle:
      "Planejamento, Criação e Gestão estratégica de conteúdo para Instagram, LinkedIn, Facebook, TikTok, etc.",
    labels: {
      dermacenter: "Dermacenter",
      geracaoLarch: "Geração Larch",
      lindomarDelgado: "Lindomar Delgado",
      unicsum: "Unicsum",
      luizViana: "Luiz Viana",
      cartorio: "Cartório de Registro Civil",
    },
  },
  events: {
    title: "Eventos",
    responsibilitiesTitle: "Principais responsabilidades",
    comingSoon: "Acervo em breve",
    viewOnInstagram: "Ver no Instagram",
    enlarge: "Ampliar",
    previousPost: "Publicação anterior",
    nextPost: "Próxima publicação",
    previousImage: "Imagem anterior",
    nextImage: "Próxima imagem",
  },
  footer: {
    ctaTitle: "Vamos conversar sobre o seu projeto?",
    ctaText:
      "Conheça mais sobre meu trabalho no LinkedIn e entre em contato. Estou sempre aberta a novos desafios e parcerias estratégicas.",
    linkedinButton: "Ver perfil no LinkedIn",
    copyright: "© 2024 Jamile Oliveira. Todos os direitos reservados.",
  },
};

const en: typeof pt = {
  common: {
    enlargedAlt: "Enlarged image",
  },
  nav: {
    brand: "Portfolio",
    menuLabel: "My Work",
    items: {
      projects: "Projects & Campaigns",
      blog: "Blog | SEO",
      editorials: "Editorials",
      email: "Email Marketing",
      events: "Events",
      video: "Audiovisual Project Scriptwriting",
      ebooks: "E-books & Lead magnet",
      social: "Social Media",
    },
  },
  hero: {
    role: "Content Strategist | Copywriter & Social Media",
    photoAlt: "Jamile Oliveira - Content Strategist",
    bio: [
      "I hold a degree in Public Relations and built my career by combining two passions: writing and digital marketing. For over 9 years, I have worked across different areas of communication, with a strategic and integrated view of content, brands, and audiences.",
      "My work brings together content strategy, copywriting, planning, and leadership of campaigns and communication projects. I develop editorial strategies and content for different platforms and formats, connecting creativity and results analysis to business goals.",
      "I am a content professional who loves turning ideas into strategies, stories, and experiences capable of creating connection and impact.",
    ],
  },
  projects: {
    title: "Projects & Campaigns",
    name: "HT Academy",
    imageAlt: "HT Academy - Leading Digital Accessibility Initiatives",
    description:
      "I led the creation of HT Academy, Hand Talk's course platform. The MVP aimed to launch the course Leading Digital Accessibility Initiatives, where I:",
    bullets: [
      "Defined the entire tactical and operational planning, plus the launch communication strategy.",
      "Designed the course theme and module curriculum.",
      "Aligned partners, support, vendors, and the teams involved.",
      "Closely followed the dynamics between needs and technical feasibility.",
      "Directed and reviewed the editing process of the recorded lessons.",
      "Final assembly of the course.",
      "Executed the communication plan for pre-launch, launch, and post-launch.",
    ],
    resultsTitle: "Results",
    results: [
      { value: "+3K", label: "Active users on the course domain one month after launch" },
      { value: "+40K", label: "Impressions reached on Instagram, LinkedIn, and YouTube" },
      { value: "+1,379", label: "Students and consistent student growth throughout the year" },
      { value: "+50", label: "Mentions of the course on social media, mainly on LinkedIn" },
      { value: "+R$247K", label: "Earned media return from press relations" },
    ],
  },
  gaad: {
    name: "GAAD",
    videoTitle: "GAAD Campaign - Hand Talk",
    imageAlts: [
      "GAAD Campaign - What it is, what it is",
      "GAAD Campaign - Casas Bahia + Hand Talk",
      "GAAD Campaign - 3 tips to make communication more accessible",
      "GAAD Campaign - 1 billion people live with some form of disability",
    ],
    paragraphs: [
      "Global Accessibility Awareness Day (GAAD) is one of Hand Talk's key dates. For the first time, the date was turned into an integrated campaign, transforming the day into GAAD Week, focused on education, engagement, and brand positioning.",
      "The action brought informative content and quick pill reels for social media, connecting the audience with practical digital accessibility tips. On the B2B pillar, the campaign gained strength with the Casas Bahia case, which showed the impact of accessibility on business and reinforced Hand Talk's value as a strategic partner.",
    ],
    deliverablesTitle: "Key deliverables:",
    deliverables: [
      "Campaign leadership.",
      "Planning.",
      "Definition of the communication strategy and narrative.",
      "Scriptwriting and direction of the Casas Bahia case.",
      "Alignment between content, design, and audiovisual teams.",
    ],
    resultsTitle: "Results:",
    results: [
      { value: "+3K", label: "Visitors on the conversion landing page" },
      { value: "+20K", label: "Impressions reached on Instagram, LinkedIn, and YouTube" },
      { value: "+R$36K", label: "Earned media return from press relations" },
    ],
  },
  campaigns: {
    conceptLabel: "Creative concept",
    previousGroup: "Previous video group",
    nextGroup: "Next video group",
    goToGroup: "Go to group",
    videoLabel: "Post",
    september: {
      name: "Deaf Awareness Month 2025",
      description: "A campaign celebrating the Deaf community through identity, culture, resistance, rights, and agency. It amplified Deaf people's lived experiences and perspectives, affirming their place and participation in society while challenging ableist and charity-based narratives.",
      concept: "More than a month. A sign of resistance.",
      themes: ["Identity", "Culture", "Resistance", "Agency", "Rights"],
    },
    libras: {
      name: "Brazilian Sign Language Month 2026 | Behind the Technology",
      description: "Part of the 2026 Brazilian Sign Language (Libras) Month campaign, built around the theme “Libras transforms”, Behind the Technology introduced the Hand Talk specialists and linguists who help create the brand's solutions. The series put a human face on technology, bringing audiences closer to the people, expertise, and work behind it.",
      concept: "Behind the Technology",
      themes: [],
    },
  },
  blog: {
    title: "Blog | SEO",
    subtitle: "Articles optimized for search engines",
    posts: {
      hugoMaya: {
        title: "Hugo and Maya: how were Hand Talk's characters created?",
        category: "Accessibility",
      },
      handTalkApp: {
        title: "How to use the Hand Talk App: a Sign Language translator",
        category: "Accessibility",
      },
      whatsappBusiness: {
        title: "Why use WhatsApp Business in my company?",
        category: "Telecommunications",
      },
      customerCentric: {
        title: "Customer Centric: a customer culture at the center of strategy",
        category: "Telecommunications",
      },
      fiveGVoip: {
        title: "5G and VoIP telephony",
        category: "Telecommunications",
      },
      schoolSecurity: {
        title:
          "Security in the educational environment: is your institution ready for a safe return to classes?",
        category: "Security",
      },
      digitalSecurity: {
        title: "Digital transformation in Security",
        category: "Security",
      },
      securityProfessional: {
        title: "What are the limits of a private security professional's work?",
        category: "Security",
      },
      regulatedSecurity: {
        title: "Consequences of not investing in licensed security companies",
        category: "Security",
      },
      securityCareer: {
        title: "How to land a security guard job in 2023",
        category: "Security",
      },
      checkupExams: {
        title: "Lab tests needed for a complete check-up",
        category: "Health",
      },
      alcoholExams: {
        title: "Lab tests: how does alcohol affect the results?",
        category: "Health",
      },
      lawallLab: {
        title: "Lab in Juiz de Fora: count on Lawall's structure",
        category: "Health",
      },
      perishableProducts: {
        title: "Perishable products in restaurants: risks and precautions",
        category: "Gastronomy",
      },
      deliveryPackaging: {
        title: "Best packaging practices for delivery",
        category: "Gastronomy",
      },
      winterGourmet: {
        title: "Gourmet Winter: strategies to delight customers even in the cold",
        category: "Gastronomy",
      },
      aiTelephony: {
        title: "The impact of artificial intelligence on business telephony",
        category: "Telecommunications",
      },
    },
  },
  editorials: {
    title: "Editorials",
    subtitle:
      "Institutional content, branding materials, news pieces, columns, and other formats for press outlets",
    items: {
      securityReferencia: {
        title: "Security: a reference in security and outsourced services",
        description: "Sponsored special for G1 Presidente Prudente",
      },
      checklist: {
        title: "Checklist: the responsibilities of an outsourced company",
        description: "Security sponsored special - G1",
      },
      predios: {
        title: "Services for commercial buildings: get to know the most important ones",
        description: "Security sponsored special - G1",
      },
      geracaoZ: {
        title: "Gen Z: the power of these professionals leading change",
        description: "Careers and Generations column - Tribuna de Minas",
      },
    },
  },
  email: {
    title: "Email Marketing",
    subtitle: "Strategic email campaigns and communication flows focused on conversion",
    campaignAltPrefix: "Email Marketing - Campaign",
  },
  video: {
    title: "Audiovisual Project Scriptwriting",
    subtitle:
      "Creative script development for corporate, educational, and advertising videos",
  },
  ebooks: {
    title: "E-books & Lead magnet",
    subtitle: "Exclusive content and educational materials in various formats",
    tapToView: "Tap to view the PDF",
    viewPdf: "View PDF",
  },
  social: {
    title: "Social Media",
    subtitle:
      "Strategic planning, creation, and management of content for Instagram, LinkedIn, Facebook, TikTok, etc.",
    labels: {
      dermacenter: "Dermacenter",
      geracaoLarch: "Geração Larch",
      lindomarDelgado: "Lindomar Delgado",
      unicsum: "Unicsum",
      luizViana: "Luiz Viana",
      cartorio: "Civil Registry Office",
    },
  },
  events: {
    title: "Events",
    responsibilitiesTitle: "Key responsibilities",
    comingSoon: "Archive coming soon",
    viewOnInstagram: "View on Instagram",
    enlarge: "Enlarge",
    previousPost: "Previous post",
    nextPost: "Next post",
    previousImage: "Previous image",
    nextImage: "Next image",
  },
  footer: {
    ctaTitle: "Let's talk about your project?",
    ctaText:
      "Discover more about my work on LinkedIn and get in touch. I am always open to new challenges and strategic partnerships.",
    linkedinButton: "View LinkedIn profile",
    copyright: "© 2024 Jamile Oliveira. All rights reserved.",
  },
};

export const content = { pt, en };

export function useContent() {
  const { lang } = useLang();
  return content[lang];
}
