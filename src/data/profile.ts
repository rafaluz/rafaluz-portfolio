// Dados pessoais e de carreira. Edite aqui para atualizar o site.

export const profile = {
  name: "Rafael Luz Araújo",
  shortName: "Rafael Luz",
  location: "Picos, PI · Brasil",
  email: "rafaluzaraujo@ifpi.edu.br",
  github: "https://github.com/rafaluz",
  linkedin: "https://www.linkedin.com/in/rafael-luz-araujo",
  lattes: "https://lattes.cnpq.br/4792928893399983",
  orcid: "https://orcid.org/0009-0007-3821-4767",
  scholar: "https://scholar.google.com.br/citations?user=V3UhUSsAAAAJ",
  cv: "/cv/rafael-luz-curriculo.pdf",
};

export type Persona = {
  id: string;
  label: string; // nome curto mostrado na roda
  role: string; // título grande da hero
  headline: string;
  description: string;
  color: string; // cor de destaque do perfil
  techs: string[];
  /** Foto recortada (fundo transparente) em /public. Deixe null para usar o placeholder. */
  photo: string | null;
  stats: { value: string; label: string }[];
};

export const personas: Persona[] = [
  {
    id: "professor",
    label: "Professor",
    role: "Professor & Pesquisador",
    headline: "Ensino, pesquisa e tecnologia aplicada.",
    description:
      "Professor de Informática no IFPI desde 2019, mestre em Engenharia Elétrica (UFPI) e doutorando em Ciência da Computação (UFMA). Coordeno projetos de pesquisa e extensão e oriento alunos em IA, dados e desenvolvimento web.",
    color: "#f59e0b",
    techs: ["Pesquisa aplicada", "Orientação", "Desenvolvimento Web", "Inteligência Artificial", "Visão Computacional"],
    photo: "/perfis/professor-recorte.webp",
    stats: [
      { value: "2019", label: "docente no IFPI" },
      { value: "28", label: "publicações" },
      { value: "PhD", label: "em andamento" },
    ],
  },
  {
    id: "backend",
    label: "Back-end",
    role: "Desenvolvedor Back-end",
    headline: "APIs sólidas, dados bem modelados e deploy sem drama.",
    description:
      "Sistemas web e APIs REST com Python, Django, FastAPI e Node.js, bancos relacionais e infraestrutura Linux com Docker e Nginx. Do modelo de dados ao servidor em produção.",
    color: "#10b981",
    techs: ["Python", "Django", "Django REST", "FastAPI", "Node.js", "PostgreSQL", "MySQL", "NoSQL", "Docker", "Nginx", "AWS", "Linux"],
    photo: "/perfis/backend-recorte.webp",
    stats: [
      { value: "9+", label: "anos de experiência" },
      { value: "APIs", label: "REST com Django e FastAPI" },
      { value: "Deploy", label: "Docker, VPS e AWS" },
    ],
  },
  {
    id: "frontend",
    label: "Front-end",
    role: "Desenvolvedor Front-end",
    headline: "Interfaces claras, responsivas e que convertem.",
    description:
      "Interfaces com React e Tailwind CSS, da prototipação no Figma ao componente em produção. Landing pages, painéis administrativos e dashboards de dados.",
    color: "#38bdf8",
    techs: ["React", "JavaScript", "Tailwind CSS", "Bootstrap", "HTML & CSS", "Figma"],
    photo: "/perfis/frontend-recorte.webp",
    stats: [
      { value: "React", label: "& Tailwind CSS" },
      { value: "Figma", label: "→ código" },
      { value: "100%", label: "responsivo" },
    ],
  },
  {
    id: "dados",
    label: "Dados",
    role: "Cientista de Dados",
    headline: "Dados transformados em decisão.",
    description:
      "Integração de fontes, ETL, SQL e painéis interativos. Machine learning aplicado a segurança pública, mercado financeiro e saúde, além de IA generativa com LLMs, RAG e agentes.",
    color: "#a78bfa",
    techs: ["Pandas", "NumPy", "Scikit-learn", "SQL", "Metabase", "Streamlit", "Matplotlib", "LangChain", "RAG", "n8n"],
    photo: "/perfis/dados-recorte.webp",
    stats: [
      { value: "SSP-PI", label: "painéis públicos" },
      { value: "ETL", label: "& pipelines" },
      { value: "LLMs", label: "RAG e agentes" },
    ],
  },
  {
    id: "visao",
    label: "Visão Comp.",
    role: "Pesquisador\nem Visão Computacional",
    headline: "Deep learning que enxerga o que importa.",
    description:
      "Segmentação, detecção e classificação de imagens médicas com redes convolucionais e aprendizado por transferência. Publicações na Multimedia Systems, IEEE ISBI e SIBGRAPI.",
    color: "#fb7185",
    techs: ["OpenCV", "TensorFlow", "Keras", "Scikit-Image", "Pillow", "CNNs", "U-Net", "Transfer Learning", "Fine-tuning"],
    photo: "/perfis/visao-recorte.webp",
    stats: [
      { value: "144", label: "citações no Scholar" },
      { value: "5", label: "artigos em periódicos" },
      { value: "17", label: "trabalhos em anais" },
    ],
  },
];

export const stack = [
  {
    id: "front",
    icon: "🎨",
    title: "Front-End",
    color: "#38bdf8",
    items: ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Figma"],
  },
  {
    id: "back",
    icon: "⚙️",
    title: "Back-End & Databases",
    color: "#10b981",
    items: ["Python", "Django", "Django REST", "FastAPI", "Node.js", "APIs REST", "PostgreSQL", "MySQL", "SQLite", "NoSQL"],
  },
  {
    id: "data",
    icon: "📊",
    title: "Ciência de Dados & IA",
    color: "#a78bfa",
    items: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Keras", "OpenCV", "Scikit-Image", "Matplotlib", "Seaborn", "Streamlit", "Metabase", "LangChain", "RAG"],
  },
  {
    id: "tools",
    icon: "🧰",
    title: "Outras ferramentas",
    color: "#f59e0b",
    items: ["Git", "GitHub", "Docker", "Linux", "Bash", "Nginx", "VPS", "AWS", "n8n", "WordPress"],
  },
];

export const experience = [
  {
    org: "Instituto Federal do Piauí (IFPI)",
    role: "Professor de Informática",
    period: "Dez/2019 – atual",
    note: "Afastado para doutorado",
    points: [
      "Docência em desenvolvimento web, bancos de dados, programação, análise de dados e inteligência artificial.",
      "Coordenação de projetos de pesquisa e extensão, orientação de alunos e desenvolvimento de sistemas e APIs.",
    ],
  },
  {
    org: "Catalisa ICT · SEBRAE / FAPEPI / UFPI",
    role: "Bolsista de Pesquisa em Inteligência Artificial",
    period: "Out/2025 – Jun/2026",
    points: [
      "Modelos de deep learning para detectar macrófagos, identificar células infectadas e quantificar amastigotas no LeishVision, plataforma de diagnóstico da leishmaniose visceral canina.",
      "Anotação e validação das imagens microscópicas com a especialista da área, além de suporte ao desenvolvimento e à integração do sistema web.",
      "Gestão técnica do projeto, acompanhamento das equipes, relatórios, artigos científicos e apresentações em eventos de inovação.",
    ],
  },
  {
    org: "FADEX / UFPI – SSP-PI",
    role: "Pesquisador bolsista (IA e Dados)",
    period: "Set/2024 – Abr/2025",
    points: [
      "Plataforma de visualização de dados de segurança pública com React, Node.js, Metabase e PostgreSQL.",
      "Integração de fontes de dados, consultas SQL e pipelines para atualização de painéis.",
    ],
  },
  {
    org: "Universidade Federal do Piauí (UFPI)",
    role: "Técnico de TI",
    period: "Fev/2017 – Dez/2019",
    points: [
      "Sistemas acadêmicos e administrativos com Django, PostgreSQL e Bootstrap.",
      "Administração de servidores Linux, redes, virtualização e automação com shell scripts.",
    ],
  },
  {
    org: "Tribunal de Justiça do Estado do Piauí (TJPI)",
    role: "Estagiário em Informática",
    period: "2015 – 2016",
    points: [],
  },
  {
    org: "Universidade Aberta do Brasil (UAB)",
    role: "Técnico em Informática",
    period: "2013 – 2015",
    points: [],
  },
];

export const education = [
  { degree: "Doutorado em Ciência da Computação", org: "UFMA / UFPI", period: "2024 – 2028 (em andamento)" },
  {
    degree: "Mestrado em Engenharia Elétrica",
    org: "UFPI",
    period: "2019 – 2021",
    note: "Segmentação e Classificação de Imagens Dermatoscópicas Baseadas em Deep Learning",
  },
  { degree: "Especialização em Banco de Dados", org: "ISEPRO", period: "2016 – 2017", note: "EntregueAqui: Delivery de Alimentos" },
  {
    degree: "Tecnologia em Análise e Desenvolvimento de Sistemas",
    org: "IFPI",
    period: "2013 – 2016",
    note: "FlashGame: sistema web gamificado para revisão de conteúdos com flashcards",
  },
  { degree: "Técnico em Informática para Internet", org: "IFPI", period: "2011 – 2012" },
  { degree: "Técnico em Informática", org: "IFPI", period: "2008 – 2011" },
];

export type PubType = "periodico" | "anais" | "capitulo";

export type Publication = {
  year: number;
  title: string;
  venue: string;
  type: PubType;
  url?: string;
  firstAuthor?: boolean;
  /** aparece na lista inicial ("Destaques") */
  highlight?: boolean;
  note?: string;
  /** citações no Google Scholar */
  citations?: number;
};

/** Métricas do Google Scholar. Deixe null o que não quiser exibir. */
export const scholarMetrics: { citations: number | null; hIndex: number | null; i10: number | null } = {
  citations: 144,
  hIndex: 3,
  i10: 2,
};

export const pubTypes: { id: PubType; label: string; short: string }[] = [
  { id: "periodico", label: "Artigos em periódicos", short: "Periódicos" },
  { id: "anais", label: "Trabalhos em anais", short: "Anais de eventos" },
  { id: "capitulo", label: "Capítulos de livro", short: "Capítulos de livro" },
];

// Fonte: Currículo Lattes (02/12/2025) + Google Scholar (citações em 18/12/2026).
export const publications: Publication[] = [
  // ---------- Periódicos ----------
  { year: 2025, type: "periodico", title: "Detecção de Amastigotas de Leishmaniose Visceral em Imagens Microscópicas Utilizando Redes Neurais Convolucionais", venue: "Revista de Sistemas e Computação (RSC) · v.15" },
  { year: 2025, type: "periodico", highlight: true, title: "Non-Invasive and Low-Cost Approach for Estimating Sheep Weight Using Computer Vision", venue: "Engineering Reports · v.7, e70329", citations: 5 },
  { year: 2021, type: "periodico", highlight: true, firstAuthor: true, title: "Automatic Segmentation of Melanoma Skin Cancer Using Transfer Learning and Fine-tuning", venue: "Multimedia Systems", url: "https://doi.org/10.1007/s00530-021-00840-3", citations: 91 },
  { year: 2020, type: "periodico", title: "Automatic Method for Glaucoma Classification Using Texture Analysis, XGBoost and Grid Search", venue: "Revista de Sistemas e Computação (RSC) · v.10", citations: 2 },
  { year: 2020, type: "periodico", firstAuthor: true, title: "Comparative Study for Melanoma Segmentation in Skin Lesion Images", venue: "Revista de Sistemas e Computação (RSC) · v.10", citations: 1 },

  // ---------- Anais ----------
  { year: 2026, type: "anais", highlight: true, title: "Macrophage Classification in Bone Marrow Aspirate Smears from Canine Visceral Leishmaniasis", venue: "SIBGRAPI 2026" },
  { year: 2026, type: "anais", title: "Image-Based Weight Estimation of Sheep Using Multitask Convolutional Neural Networks", venue: "ENIAC" },
  { year: 2025, type: "anais", highlight: true, firstAuthor: true, title: "A Weight Monitoring Platform for Small Ruminants Using U-Net and EfficientNetB1", venue: "ENIAC 2025", url: "https://doi.org/10.5753/eniac.2025.12277" },
  { year: 2025, type: "anais", highlight: true, title: "U-Net + Transformer Encoder and LoRA Adaptation for Rural Sheep Segmentation", venue: "SIBGRAPI 2025", url: "https://sol.sbc.org.br/index.php/sibgrapi/article/view/39138" },
  { year: 2025, type: "anais", highlight: true, firstAuthor: true, title: "Detecção Automática de Macrófagos em Esfregaço de Medula Óssea Canina com Deep Learning", venue: "SBCAS 2025", url: "https://doi.org/10.5753/sbcas.2025.7650", citations: 1 },
  { year: 2025, type: "anais", title: "Sistema Web para Diagnóstico Automatizado por Imagem com Suporte a Diferentes Modelos de Classificação Microscópica", venue: "SBCAS 2025", url: "https://doi.org/10.5753/sbcas.2025.7908", citations: 1 },
  { year: 2025, type: "anais", title: "Machine Learning no Diagnóstico Parasitológico Direto de Leishmaniose Visceral: Uma Revisão", venue: "SBCAS 2025" },
  { year: 2025, type: "anais", firstAuthor: true, title: "Aplicação de Machine Learning no Diagnóstico da Peste dos Pequenos Ruminantes: Uma Abordagem Comparativa entre Classificação e Clusterização", venue: "ENUCOMPI 2025" },
  { year: 2024, type: "anais", highlight: true, firstAuthor: true, title: "Quantifying the Effects of Segmentation in Image Classification for Melanoma Recognition", venue: "ENIAC 2024", url: "https://sol.sbc.org.br/index.php/eniac/article/view/33811" },
  { year: 2024, type: "anais", firstAuthor: true, title: "Otimização de Modelos de Regressão para Predição de Peso em Pequenos Ruminantes Utilizando Medidas Corporais", venue: "ERCEMAPI 2024", url: "https://sol.sbc.org.br/index.php/ercemapi/article/view/30189" },
  { year: 2021, type: "anais", highlight: true, firstAuthor: true, title: "Automatic Segmentation of Melanoma Skin Cancer Using Deep Learning", venue: "IEEE HEALTHCOM 2020", citations: 39 },
  { year: 2020, type: "anais", highlight: true, firstAuthor: true, title: "Fusion of Color Bands Using Genetic Algorithm to Segment Melanoma", venue: "IEEE ISBI Workshops 2020", url: "https://ieeexplore.ieee.org/document/9153438", citations: 3 },
  { year: 2019, type: "anais", firstAuthor: true, title: "Estudo Comparativo para Segmentação de Melanoma em Imagens de Lesões de Pele", venue: "ERCAS 2019", citations: 1 },
  { year: 2019, type: "anais", title: "Método Automático para Classificação de Glaucoma Usando Análise de Textura, XGBoost e Grid Search", venue: "ERCAS 2019" },
  { year: 2019, type: "anais", title: "Recuperação de Imagens Baseada em Conteúdo Utilizando Tomografias do Tórax", venue: "SINFO 2019" },
  { year: 2017, type: "anais", firstAuthor: true, title: "A Relação das Ações das Pessoas nos Sistemas Educacionais Gamificados com a Teoria de Aprendizagem Behaviorista", venue: "Escola Regional de Informática do Piauí 2017" },
  { year: 2017, type: "anais", firstAuthor: true, title: "FlashGame: Sistema Web Gamificado para Revisão de Conteúdos com Flashcards", venue: "Escola Regional de Informática do Piauí 2017" },

  // ---------- Capítulos ----------
  { year: 2019, type: "capitulo", firstAuthor: true, title: "Análise de Dados com Python: Tratando Dados com Pandas, NumPy e IPython", venue: "Anais Eletrônicos SINFO 2019 · Minicursos" },
  { year: 2019, type: "capitulo", firstAuthor: true, title: "Processamento Digital de Imagens com Python e Scikit-image", venue: "Minicursos ERCAS & ENUCOMPI 2019 · SBC" },
  { year: 2019, type: "capitulo", title: "Deep Learning From Scratch Without Framework", venue: "Anais Eletrônicos SINFO 2019 · Minicursos" },
  { year: 2019, type: "capitulo", title: "Introdução a Machine Learning em Python", venue: "Anais Eletrônicos SINFO 2019 · Minicursos" },
  { year: 2019, type: "capitulo", title: "Automatizando Tarefas Web com o Framework Selenium e Python", venue: "Anais Eletrônicos SINFO 2019 · Minicursos" },
  { year: 2019, type: "capitulo", title: "Construindo Modelo de Site com Fundamentos em Bootstrap", venue: "Anais Eletrônicos SINFO 2019 · Minicursos" },
];
