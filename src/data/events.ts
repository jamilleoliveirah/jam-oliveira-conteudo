import webinarLanding from "@/assets/events/webinar-mes-libras.png.asset.json";
import linkPlanning from "@/assets/events/link-planejamento.png.asset.json";
import linkSchedule from "@/assets/events/link-cronograma.png.asset.json";
import type { Lang } from "@/i18n/lang";

export type Localized = Record<Lang, string>;
export type EventImage = { url: string; alt: Localized };
export type EventVideo = { url: string; title: Localized };

export type EventProjectText = {
  name: string;
  label: string;
  description: string;
  responsibilities: string[];
  resultsTitle: string;
  results: { value: string; text: string }[];
  mediaTitle: string;
  mediaCategories: string[];
};

export type EventProject = {
  id: string;
  text: Record<Lang, EventProjectText>;
  images: EventImage[];
  videos: EventVideo[];
  links: { url: string; label: Localized }[];
};

export const eventProjects: EventProject[] = [
  {
    id: "link-festival",
    text: {
      pt: {
        name: "Link Festival 2024, 2025 e 2026",
        label: "2024 • 2025 • 2026",
        description:
          "Atuei por três anos na produção do Link Festival, o maior festival de acessibilidade digital da América Latina. Em duas edições, liderei o squad de comunicação, sendo responsável pelo planejamento e pela estratégia de conteúdo do evento.",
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
        mediaCategories: [
          "Imagens das edições do evento.",
          "Vídeos de cobertura e registros dos bastidores.",
          "Peças de comunicação e divulgação.",
          "Links para páginas ou materiais relacionados ao projeto.",
        ],
      },
      en: {
        name: "Link Festival 2024, 2025 and 2026",
        label: "2024 • 2025 • 2026",
        description:
          "I worked for three years producing Link Festival, the largest digital accessibility festival in Latin America. In two editions, I led the communication squad, being responsible for the event's planning and content strategy.",
        responsibilities: [
          "Communication planning and content strategy before, during, and after the event.",
          "Leadership of the communication squad and management of the editorial calendar.",
          "Distribution of demands between content and design.",
          "Creation of content and scripts for different formats and channels.",
          "Development of scripts for masters of ceremony, panels, and interviews.",
          "Alignment of topics with moderators, speakers, and guests.",
          "Planning and communication coverage on event days.",
        ],
        resultsTitle: "Results of the 2026 edition",
        results: [
          { value: "47.3%", text: "47.3% of registrations came from organic channels." },
          { value: "+58K", text: "+58K accumulated reach on Instagram." },
          { value: "+19K", text: "+19K impressions and 6K interactions on LinkedIn." },
        ],
        mediaTitle: "Link Festival records",
        mediaCategories: [
          "Images from the event editions.",
          "Coverage videos and behind-the-scenes records.",
          "Communication and promotion pieces.",
          "Links to pages or materials related to the project.",
        ],
      },
    },
    images: [
      {
        url: linkPlanning.url,
        alt: {
          pt: "Link Festival — acompanhamento do plano de comunicação",
          en: "Link Festival — communication plan tracking",
        },
      },
      {
        url: linkSchedule.url,
        alt: {
          pt: "Link Festival — cronograma de comunicação de outubro de 2026",
          en: "Link Festival — October 2026 communication schedule",
        },
      },
    ],
    videos: [
      {
        url: "https://www.instagram.com/handtalkbr/reel/DbtZg6UpdVr/",
        title: { pt: "Link Festival — registro 1", en: "Link Festival — record 1" },
      },
      {
        url: "https://www.instagram.com/handtalkbr/reel/DdUDfTlgLB1/",
        title: { pt: "Link Festival — registro 2", en: "Link Festival — record 2" },
      },
      {
        url: "https://www.instagram.com/handtalkbr/reel/DdbsUpsiG5Q/",
        title: { pt: "Link Festival — registro 3", en: "Link Festival — record 3" },
      },
    ],
    links: [],
  },
  {
    id: "webinar-hand-talk-inclua",
    text: {
      pt: {
        name: "Webinar Hand Talk + Inclua | Intérprete de Libras nas empresas",
        label: "Hand Talk + Inclua",
        description:
          "Liderei o planejamento e a execução de uma ação de geração de demanda da campanha de Mês da Libras, conectando estratégia de conteúdo, comunicação multicanal e produção de um webinar em parceria com a Inclua.",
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
          {
            value: "15,4 mil",
            text: "15,4 mil contas alcançadas no Instagram, com taxa média de engajamento de 9,82%.",
          },
          {
            value: "17,4 mil",
            text: "17,4 mil impressões no LinkedIn, com taxa média de engajamento de 8,39%.",
          },
        ],
        mediaTitle: "Hand Talk + Inclua",
        mediaCategories: [
          "Imagem principal da landing page do webinar.",
          "Vídeo completo ou trecho do webinar incorporado por link.",
          "Peças de divulgação da campanha.",
          "Registros dos participantes e materiais complementares.",
        ],
      },
      en: {
        name: "Webinar Hand Talk + Inclua | Sign Language Interpreters in companies",
        label: "Hand Talk + Inclua",
        description:
          "I led the planning and execution of a demand-generation action for the Libras Month campaign, connecting content strategy, multichannel communication, and the production of a webinar in partnership with Inclua.",
        responsibilities: [
          "Strategic planning of the action, defining the approach, topics, and communication direction.",
          "Development of the content strategy and promotion across digital channels.",
          "Management of the editorial calendar and distribution of demands between content and design.",
          "Creation of content and copy for social media, email marketing, and promotional materials.",
          "Development of scripts and alignment of topics with specialists and hosts.",
          "Interface with partners and spokespersons to ensure communication consistency.",
          "Coordination of communication deliverables before, during, and after the webinar.",
        ],
        resultsTitle: "Campaign results",
        results: [
          { value: "122", text: "122 leads generated by the webinar." },
          {
            value: "15.4K",
            text: "15.4K accounts reached on Instagram, with an average engagement rate of 9.82%.",
          },
          {
            value: "17.4K",
            text: "17.4K impressions on LinkedIn, with an average engagement rate of 8.39%.",
          },
        ],
        mediaTitle: "Hand Talk + Inclua",
        mediaCategories: [
          "Main image of the webinar landing page.",
          "Full webinar video or clip embedded by link.",
          "Campaign promotional pieces.",
          "Records of participants and complementary materials.",
        ],
      },
    },
    images: [
      {
        url: webinarLanding.url,
        alt: {
          pt: "Landing page do webinar Hand Talk + Inclua — Intérprete de Libras nas empresas",
          en: "Webinar landing page Hand Talk + Inclua — Sign Language interpreters in companies",
        },
      },
    ],
    videos: [
      {
        url: "https://www.instagram.com/p/DYFH4XhCAYf/",
        title: { pt: "Webinar Hand Talk + Inclua — publicação 1", en: "Webinar Hand Talk + Inclua — post 1" },
      },
      {
        url: "https://www.instagram.com/p/DW9GXOjCQBG/",
        title: { pt: "Webinar Hand Talk + Inclua — publicação 2", en: "Webinar Hand Talk + Inclua — post 2" },
      },
    ],
    links: [],
  },
];
