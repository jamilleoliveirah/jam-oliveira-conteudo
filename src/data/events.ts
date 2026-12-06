export type EventImage = { url: string; alt: string };
export type EventVideo = { url: string; title: string };
export type EventProject = {
  id: string;
  name: string;
  description: string;
  responsibilities: string[];
  resultsTitle: string;
  results: { value: string; text: string }[];
  mediaTitle: string;
  mediaCategories: string[];
  images: EventImage[];
  videos: EventVideo[];
  links: { url: string; label: string }[];
};

export const eventProjects: EventProject[] = [
  {
    id: "link-festival",
    name: "Link Festival 2024, 2025 e 2026",
    description: "Atuei por três anos na produção do Link Festival, o maior festival de acessibilidade digital da América Latina. Em duas edições, liderei o squad de comunicação, sendo responsável pelo planejamento e pela estratégia de conteúdo do evento.",
    responsibilities: [
      "Planejamento da comunicação e estratégia de conteúdo pré, durante e pós-evento.",
      "Liderança do squad de comunicação e gestão do calendário editorial.",
      "Distribuição de demandas entre conteúdo e design.",
      "Criação de conteúdos e roteiros para diferentes formatos e canais.",
      "Desenvolvimento de roteiros para mestres de cerimônia, painéis e entrevistas.",
      "Alinhamento de pautas com mediadores, palestrantes e convidados.",
      "Planejamento e cobertura de comunicação nos dias do evento.",
    ],
    resultsTitle: "Resultados da edição de 2026",
    results: [
      { value: "47,3%", text: "47,3% das inscrições vieram de canais orgânicos." },
      { value: "+58 mil", text: "+58 mil de alcance acumulado no Instagram." },
      { value: "+19 mil", text: "+19 mil impressões e 6 mil interações no LinkedIn." },
    ],
    mediaTitle: "Registros do Link Festival",
    mediaCategories: ["Imagens das edições do evento.", "Vídeos de cobertura e registros dos bastidores.", "Peças de comunicação e divulgação.", "Links para páginas ou materiais relacionados ao projeto."],
    images: [],
    videos: [],
    links: [],
  },
  {
    id: "webinar-hand-talk-inclua",
    name: "Webinar Hand Talk + Inclua | Intérprete de Libras nas empresas",
    description: "Liderei o planejamento e a execução de uma ação de geração de demanda da campanha de Mês da Libras, conectando estratégia de conteúdo, comunicação multicanal e produção de um webinar em parceria com a Inclua.",
    responsibilities: [
      "Planejamento estratégico da ação, com definição de abordagem, pautas e direcionamento de comunicação.",
      "Desenvolvimento da estratégia de conteúdo e divulgação nos canais digitais.",
      "Gestão do calendário editorial e distribuição de demandas entre conteúdo e design.",
      "Criação de conteúdos e copies para redes sociais, e-mail marketing e materiais de divulgação.",
      "Desenvolvimento de roteiros e alinhamento de pautas com especialistas e apresentadores.",
      "Interface com parceiros e porta-vozes para garantir a consistência da comunicação.",
      "Coordenação das entregas de comunicação antes, durante e após o webinar.",
    ],
    resultsTitle: "Resultados da campanha",
    results: [
      { value: "122", text: "122 leads gerados pelo webinar." },
      { value: "15,4 mil", text: "15,4 mil contas alcançadas no Instagram, com taxa média de engajamento de 9,82%." },
      { value: "17,4 mil", text: "17,4 mil impressões no LinkedIn, com taxa média de engajamento de 8,39%." },
    ],
    mediaTitle: "Hand Talk + Inclua",
    mediaCategories: ["Imagem principal da landing page do webinar.", "Vídeo completo ou trecho do webinar incorporado por link.", "Peças de divulgação da campanha.", "Registros dos participantes e materiais complementares."],
    images: [],
    videos: [],
    links: [],
  },
];