/** Todo o conteúdo editável do site fica neste arquivo. */

const PHONE = "5592982800510";
const UPLOADS = "https://brasilebelloadvocacia.com/wp-content/uploads/2024/01";

export function whatsapp(message: string) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

export const site = {
  phone: "(92) 98280-0510",
  email: "controladoria.brasilebello@gmail.com",
  address: {
    street: "R. Tito Bittencourt, 45, sala 102A",
    building: "Centro Empresarial Shalom",
    city: "São Francisco, Manaus/AM, 69079-040",
  },
  /** Perfil do escritório no Google (rota, horário e avaliações). */
  maps: "https://www.google.com/maps?cid=8481162852517991735&hl=pt-BR",
  mapEmbed: "https://maps.google.com/maps?cid=8481162852517991735&hl=pt-BR&z=16&output=embed",
  instagram: "https://www.instagram.com/brasilebelloadvocacia/",
  facebook: "https://www.facebook.com/profile.php?id=100080435892947",
  defaultMessage: "Olá! Vim pelo site e gostaria de falar com um advogado.",
};

/** Fotos servidas pelo site atual do escritório. */
export const images = {
  logo: `${UPLOADS}/logo-brasilbello.webp`,
  aldemir: `${UPLOADS}/foto-aldemir.webp`,
  eder: `${UPLOADS}/foto-eder.webp`,
  recepcao: `${UPLOADS}/escritorio1.webp`,
  reuniao: `${UPLOADS}/escritorio2.webp`,
  espera: `${UPLOADS}/escritorio3.webp`,
};

export const nav = [
  { href: "#atuacao", label: "Atuação" },
  { href: "#compromisso", label: "Como trabalhamos" },
  { href: "#socios", label: "Sócios" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#escritorio", label: "Escritório" },
  { href: "#duvidas", label: "Dúvidas" },
];

export type Audience = {
  id: "empresas" | "saude" | "trabalhadores";
  label: string;
  intro: string;
  services: { title: string; text: string }[];
};

export const audiences: Audience[] = [
  {
    id: "empresas",
    label: "Empresas",
    intro:
      "Defesa quando a ação chega e prevenção para que a próxima não chegue.",
    services: [
      { title: "Defesa em ações trabalhistas", text: "Da contestação ao recurso, com avaliação de risco do processo." },
      { title: "Prevenção de passivos", text: "Auditoria trabalhista para achar o problema antes do fiscal ou do juiz." },
      { title: "Contratos e políticas internas", text: "Contratos de trabalho, regulamentos e regras claras para a equipe." },
      { title: "Negociação sindical", text: "Apoio jurídico em acordos e convenções coletivas." },
      { title: "Treinamento em compliance", text: "Orientação para gestores e RH aplicarem a lei no dia a dia." },
    ],
  },
  {
    id: "saude",
    label: "Profissionais da saúde",
    intro:
      "Quem cuida de pacientes também precisa de alguém cuidando da sua defesa.",
    services: [
      { title: "Defesa médica", text: "Representação de médicos em questionamentos sobre a sua atuação." },
      { title: "Defesa hospitalar", text: "Suporte jurídico a hospitais em demandas judiciais e administrativas." },
      { title: "Clínicas e consultórios", text: "Contratos, equipe e rotina trabalhista de quem atende todos os dias." },
    ],
  },
  {
    id: "trabalhadores",
    label: "Trabalhadores",
    intro:
      "Orientação direta para entender o que é seu por direito e como buscar.",
    services: [
      { title: "Acidente e doença do trabalho", text: "Reparação e benefícios para quem se machucou ou adoeceu trabalhando." },
      { title: "Horas extras e jornada", text: "Conferência da jornada real e do que deixou de ser pago." },
      { title: "Vínculo de emprego", text: "Reconhecimento da relação de trabalho sem carteira assinada." },
      { title: "Rescisão indireta", text: "Saída com direitos quando a falta grave é do empregador." },
      { title: "Insalubridade e periculosidade", text: "Adicionais devidos a quem trabalha exposto a risco." },
      { title: "Assédio moral e sexual", text: "Acolhimento sigiloso e responsabilização de quem praticou." },
    ],
  },
];

export const commitments = [
  { title: "Análise antes da ação", text: "Estudamos documentos e provas primeiro. Você recebe uma avaliação honesta e pede só o que tem fundamento." },
  { title: "Conversa direta com o advogado", text: "O WhatsApp é o do advogado e da equipe que cuida do caso, sem central de atendimento no meio." },
  { title: "Cada etapa explicada", text: "Você sabe o que aconteceu, o que vem depois e o que precisa fazer, em português claro." },
];

export const partners = [
  {
    name: "Aldemir Brasil",
    fullName: "Dr. Aldemir Pereira Brasil Neto",
    oab: "OAB/AM 5.642",
    path: [
      { when: "Formação", what: "Direito pela UNIP" },
      { when: "Início", what: "Higino Sordi Sousa Toledano, em direito empresarial, cível e trabalhista" },
      { when: "Foco", what: "Causas trabalhistas e empresariais" },
    ],
  },
  {
    name: "Eder Bello",
    fullName: "Dr. Eder Antonio Bello Costa",
    oab: "OAB/AM 6.921",
    path: [
      { when: "2006", what: "Direito pela UNIP e início no Monteiro & Advogados Associados" },
      { when: "2011", what: "Higino Sordi Sousa Toledano, em processos de alta complexidade" },
      { when: "Foco", what: "Defesa de empresas, inquéritos e ações civis públicas" },
    ],
  },
];

const GOOGLE_PHOTO = "https://lh3.googleusercontent.com";

export type Review = {
  author: string;
  photo: string;
  /** Resumo em terceira pessoa, mostrado enquanto não houver `text`. */
  summary: string;
  /** Comentário original do cliente. Se preenchido, aparece entre aspas. */
  text?: string;
};

/**
 * Nota e total do perfil no Google em 22/12/2026. Atualizar antes de publicar.
 * Todas as avaliações listadas têm 5 estrelas.
 */
export const reviews: {
  rating: string;
  count: number;
  featured: { author: string; photo: string; text: string };
  items: Review[];
} = {
  rating: "5,0",
  count: 90,
  featured: {
    author: "Cris Melo",
    photo: `${GOOGLE_PHOTO}/a-/ALV-UjWlqtEuUuOOrswQ-ho_qCoE2_NKWnD4wJFnxbFZzZOoMg=w40-h40-c-rp-mo-br100`,
    text: "Profissionais de confiança, prestativos e competentes.",
  },
  items: [
    {
      author: "Alexandre Araújo",
      photo: `${GOOGLE_PHOTO}/a/ACg8ocLUZxoMMV1awSeRMi8swIQ9pdZoJP-RbypoChwq5fbu=w40-h40-c-rp-mo-br100`,
      summary: "Destaca a seriedade do escritório e a atenção dos profissionais, e recomenda.",
    },
    {
      author: "Maria Lethycya Mendonça",
      photo: `${GOOGLE_PHOTO}/a-/ALV-UjUl6kH90o_tQrmCR71i4dOkweYfePdes0huAWtfNCsIcG3B=w40-h40-c-rp-mo-br100`,
      summary: "Elogia a atenção de toda a equipe no atendimento e recomenda.",
    },
    {
      author: "Iury Marques",
      photo: `${GOOGLE_PHOTO}/a-/ALV-UjWf5wvr0xl8MypbO61JX0iD-RJhgVDBaZHzj5qTsMlzMjw=w40-h40-c-rp-mo-br100`,
      summary: "Agradece a paciência e a ajuda que recebeu durante o processo, e recomenda.",
    },
    {
      author: "Williams Santos",
      photo: `${GOOGLE_PHOTO}/a/ACg8ocIi0dgXi7eULe21lYwwTLfpBiooSelhkMhiNZcWlNzL=w40-h40-c-rp-mo-br100`,
      summary: "É cliente do escritório, elogia o atendimento e a competência dos advogados.",
    },
    {
      author: "Dercio Ferraz",
      photo: `${GOOGLE_PHOTO}/a-/ALV-UjXcpPFa_fxxvfYwFO3lrBg-3J3khLXmNoToqw0GP_WyHQ=w40-h40-c-rp-mo-br100`,
      summary: "Elogia advogados e funcionários e a eficácia do atendimento.",
    },
    {
      author: "Jairo Moraes",
      photo: `${GOOGLE_PHOTO}/a-/ALV-UjV9Y_iNAl32MQJg8EdXJYbwA_cCPeCQx6_8aAxpAT6SLq0=w40-h40-c-rp-mo-br100`,
      summary: "Deixa um agradecimento ao Dr. Neto.",
    },
    {
      author: "Alessandro Leal",
      photo: `${GOOGLE_PHOTO}/a-/ALV-UjWohhFByuWHkmRihWmUY4E4BOM-J9v2Lo1TFT52rxeAPFU=w40-h40-c-rp-mo-br100`,
      summary: "Avalia o escritório como excelente.",
    },
  ],
};

export const faq = [
  { q: "Minha empresa recebeu uma ação trabalhista. O que faço primeiro?", a: "Anote a data da audiência e os prazos que constam na notificação e separe contrato, folhas de ponto, recibos e termo de rescisão do funcionário. Faltar à audiência ou perder o prazo pode levar o juiz a aceitar os fatos alegados, então fale com um advogado o quanto antes." },
  { q: "Qual é o prazo para entrar com uma ação trabalhista?", a: "Até 2 anos depois do fim do contrato de trabalho. Em regra, dá para cobrar os direitos dos últimos 5 anos, contados da data em que a ação é proposta." },
  { q: "Quais documentos o trabalhador precisa apresentar?", a: "Carteira de trabalho física ou digital, termo de rescisão, os três últimos contracheques, documento de identidade, CPF e comprovante de residência. Se faltar algum, fale com a gente mesmo assim." },
  { q: "Quem entra na Justiça fica com o nome sujo?", a: "Não. Entrar com uma ação é um direito de qualquer pessoa e não gera restrição no seu nome." },
  { q: "Quanto tempo demora um processo?", a: "Não existe prazo fixo. Depende das provas, de haver perícia, dos recursos e da possibilidade de acordo. Na análise inicial, explicamos o que esperar do seu caso." },
  { q: "Vocês atendem fora de Manaus?", a: "Sim. Os processos são digitais e muitas audiências acontecem por vídeo. Quando a presença física é necessária, contamos com advogados em outros estados." },
];
