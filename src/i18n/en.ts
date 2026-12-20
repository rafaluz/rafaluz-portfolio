// Versão em inglês dos dados do site. O que não aparecer aqui fica igual ao português.

type PersonaEn = { label: string; role: string; headline: string; description: string; techs?: string[]; stats: string[] };

export const personasEn: Record<string, PersonaEn> = {
  professor: {
    label: "Professor",
    role: "Professor & Researcher",
    headline: "Teaching, research and applied technology.",
    description:
      "Computer Science professor at IFPI since 2019, MSc in Electrical Engineering (UFPI) and PhD candidate in Computer Science (UFMA). I lead research and outreach projects and supervise students in AI, data and web development.",
    techs: ["Applied research", "Student supervision", "Web Development", "Artificial Intelligence", "Computer Vision"],
    stats: ["teaching at IFPI", "publications", "in progress"],
  },
  backend: {
    label: "Back-end",
    role: "Back-end Developer",
    headline: "Solid APIs, well-modeled data and painless deploys.",
    description:
      "Web systems and REST APIs with Python, Django, FastAPI and Node.js, relational databases and Linux infrastructure with Docker and Nginx. From the data model to the production server.",
    stats: ["years of experience", "REST with Django and FastAPI", "Docker, VPS and AWS"],
  },
  frontend: {
    label: "Front-end",
    role: "Front-end Developer",
    headline: "Clear, responsive interfaces that convert.",
    description:
      "Interfaces with React and Tailwind CSS, from the Figma prototype to the production component. Landing pages, admin panels and data dashboards.",
    stats: ["& Tailwind CSS", "→ code", "responsive"],
  },
  dados: {
    label: "Data",
    role: "Data Scientist",
    headline: "Data turned into decisions.",
    description:
      "Data source integration, ETL, SQL and interactive dashboards. Machine learning applied to public safety, financial markets and healthcare, plus generative AI with LLMs, RAG and agents.",
    stats: ["public dashboards", "& pipelines", "RAG and agents"],
  },
  visao: {
    label: "Comp. Vision",
    role: "Computer Vision\nResearcher",
    headline: "Deep learning that sees what matters.",
    description:
      "Segmentation, detection and classification of medical images with convolutional networks and transfer learning. Published in Multimedia Systems, IEEE ISBI and SIBGRAPI.",
    stats: ["citations on Scholar", "journal articles", "conference papers"],
  },
};

export const stackTitlesEn: Record<string, string> = {
  front: "Front-End",
  back: "Back-End & Databases",
  data: "Data Science & AI",
  tools: "Other tools",
};

export const experienceEn: { role: string; period: string; note?: string; points: string[] }[] = [
  {
    role: "Computer Science Professor",
    period: "Dec 2019 – present",
    note: "On leave for PhD",
    points: [
      "Teaching web development, databases, programming, data analysis and artificial intelligence.",
      "Leading research and outreach projects, supervising students and building systems and APIs.",
    ],
  },
  {
    role: "AI Research Fellow",
    period: "Oct 2025 – Jun 2026",
    points: [
      "Deep learning models to detect macrophages, identify infected cells and quantify amastigotes in LeishVision, a diagnostic platform for canine visceral leishmaniasis.",
      "Annotated and validated microscopy images with the domain expert, and supported the development and integration of the web system.",
      "Technical project management, team follow-up, reports, scientific papers and presentations at innovation events.",
    ],
  },
  {
    role: "Research Fellow (AI and Data)",
    period: "Sep 2024 – Apr 2025",
    points: [
      "Public safety data visualization platform with React, Node.js, Metabase and PostgreSQL.",
      "Data source integration, SQL queries and pipelines to keep dashboards up to date.",
    ],
  },
  {
    role: "IT Technician",
    period: "Feb 2017 – Dec 2019",
    points: [
      "Academic and administrative systems with Django, PostgreSQL and Bootstrap.",
      "Linux server administration, networking, virtualization and shell script automation.",
    ],
  },
  { role: "IT Intern", period: "2015 – 2016", points: [] },
  { role: "IT Technician", period: "2013 – 2015", points: [] },
];

export const educationEn: { degree: string; period?: string; note?: string }[] = [
  { degree: "PhD in Computer Science", period: "2024 – 2028 (in progress)" },
  { degree: "MSc in Electrical Engineering", note: "Deep Learning-Based Segmentation and Classification of Dermoscopic Images" },
  { degree: "Postgraduate Specialization in Databases", note: "EntregueAqui: food delivery" },
  { degree: "Associate Degree in Systems Analysis and Development", note: "FlashGame: gamified web system for content review with flashcards" },
  { degree: "Technical Degree in Web Development" },
  { degree: "Technical Degree in Computer Science" },
];

export const pubTypesEn: Record<string, { label: string; short: string }> = {
  periodico: { label: "Journal articles", short: "Journals" },
  anais: { label: "Conference papers", short: "Conference proceedings" },
  capitulo: { label: "Book chapters", short: "Book chapters" },
};

export const categoriesEn: Record<string, string> = {
  todos: "All",
  web: "Web Systems",
  mobile: "Mobile Apps",
  "dados-visao": "Data & Computer Vision",
};

type ProjectEn = {
  title?: string;
  subtitle: string;
  description: string;
  role?: string;
  result?: string;
  flow?: string[][];
  labels?: string[];
  note?: string;
  extra?: string[];
  techs?: Record<string, string>;
};

const FICT = "Screenshots with fictitious data.";
const UFPI_ROLE = "I took part in developing this system at UFPI.";

export const projectsEn: Record<string, ProjectEn> = {
  "vocare-sites": {
    subtitle: "Website builder and quote management platform",
    description:
      "Web development and automation company. Corporate website, template catalog and admin panel to receive, track and approve client quotes. Includes VPS, Docker, Nginx, domain and SSL certificate management.",
    labels: ["Website", "Templates", "Dashboard", "Quotes", "New quote", "Details", "Login"],
  },
  evolutio: {
    subtitle: "Exam study plans with mentors and AI",
    description:
      "Platform for public exam mentoring. The mentor imports the exam syllabus, assesses the student and generates a study plan with AI suggestions. The student follows the weekly plan, times study sessions and tracks their own performance in reports.",
    flow: [
      ["Syllabus", "Content import"],
      ["Assessment", "Student level per topic"],
      ["AI plan", "Suggestion reviewed by the mentor"],
      ["Student routine", "Weekly plan and timer"],
      ["Follow-up", "Reports and plan adjustments"],
    ],
    labels: ["Mentor dashboard", "AI plan", "AI suggestion", "Follow-up", "Student dashboard", "Weekly plan", "Timer", "Report", "Login"],
  },
  "ssp-pi": {
    title: "SSP-PI Data",
    subtitle: "Public safety data visualization platform",
    description:
      "Data came from different agencies with no standardization, which made it hard to spot trends and support public policy.",
    role: "I took part in developing the website and dashboards, integrating and cleaning data from several sources, writing SQL queries and update routines.",
    result: "Public portal with dashboards open to every citizen.",
    flow: [
      ["Institutional sources", "Databases from different agencies"],
      ["Integration and cleaning", "Standardization and SQL"],
      ["PostgreSQL", "Single database for analysis"],
      ["Metabase", "Automatically updated dashboards"],
      ["Open portal", "Direct access for citizens"],
    ],
    labels: ["Home", "Landing page", "Dashboard 1", "Dashboard 2", "Dashboard 3", "Figma prototype"],
  },
  teto: {
    subtitle: "Android expense tracker with weekly spending caps",
    description:
      "Each spending category gets a weekly cap, and whatever is left at the end of the week goes into a piggy bank. The app also tracks savings boxes with deposits and withdrawals, cards and banks, and shows the history week by week.",
    result: "About 185 automated tests covering the app's rules.",
    flow: [
      ["Monthly setup", "Categories and weekly cap"],
      ["Entries", "Day-to-day expenses"],
      ["End of week", "Leftover goes to the piggy bank"],
      ["History", "Weeks, savings boxes and JSON backup"],
    ],
    labels: ["Home", "History", "Piggy bank", "Investments", "Weekly report"],
    note: "Screens generated with fictitious data.",
    techs: { "Armazenamento local": "Local storage", "Testes automatizados": "Automated tests" },
  },
  pathovision: {
    subtitle: "AI diagnosis on microscopy images",
    description:
      "Diagnosing visceral leishmaniasis by microscopy depends on manually reading slides. The platform receives the image, picks the model and delivers the detected cells to the specialist.",
    role: "I work on the macrophage detection models and take part in developing the API.",
    result: "82.2% precision for the integrated canine leishmaniasis detection model (team paper at SBCAS 2025).",
    flow: [
      ["Slide", "Microscope image"],
      ["API", "Receives the image and picks the model"],
      ["Detection", "Finds the cells of interest"],
      ["Web interface", "Result for the specialist"],
    ],
    labels: ["Zoomed detections", "Image analysis", "Slide images", "Slides", "Automatic capture", "Home", "Laboratories"],
    extra: ["System paper"],
  },
  examinia: {
    subtitle: "Grade exams with your phone, from answer sheet to result",
    description:
      "Figma prototype of a two-part product. In the app, the teacher scans the exam's QR code and photographs the answer sheet, which is graded on the spot. In the web system, the school manages subjects, classes, exams and a question bank.",
    role: "I prototyped the screens in Figma. Development is underway with FastAPI and React; the prototypes are shown here.",
    flow: [
      ["QR code", "Identifies the exam"],
      ["Answer sheet photo", "Reads the marks"],
      ["Grading", "Scores on the spot"],
      ["Web system", "Exams, classes and questions"],
    ],
    labels: ["Web: dashboard", "App: home", "App: QR code", "App: answer sheet", "App: grading", "Web: exams", "Web: new exam", "Web: question bank"],
    note: "Interface prototype in Figma.",
  },
  "reserva-salas": {
    title: "Room Booking",
    subtitle: "Campus room map and bookings",
    description: "Room bookings for classes and events, with an occupancy map per building, each room's schedule, request approval and reports.",
    role: UFPI_ROLE,
    labels: ["Room map", "Bookings", "Room schedule", "New booking", "Report"],
    note: FICT,
  },
  predpeso: {
    subtitle: "Weight monitoring for small ruminants",
    description:
      "Weighing sheep and goats one by one requires equipment and animal handling. The platform estimates weight from depth images captured above the animal.",
    role: "First author of the platform paper, which combines a web system, an API and AI models.",
    result: "Mean error of 2.65 kg in weight estimation, with R² of 0.81.",
    flow: [
      ["Camera above the animal", "Kinect v2 + Raspberry Pi"],
      ["Authenticated API", "Image upload"],
      ["U-Net", "Separates the animal from the background"],
      ["EfficientNetB1 + GBoost", "Estimate the weight"],
      ["Web system", "History and tracking"],
    ],
    labels: ["Segmentation and weight", "Dashboard", "Farms", "Animals", "Registration"],
    extra: ["Read the paper"],
  },
  "advogado-criminalista": {
    title: "Criminal Law Firm",
    subtitle: "Landing page for a law firm",
    description:
      "Website for a criminal defense lawyer focused on credibility and conversion: hero with a WhatsApp call to action, practice areas, social proof in numbers and an FAQ section.",
    labels: ["Full page"],
  },
  "medico-neurologista": {
    title: "Neurology",
    subtitle: "Website for a neurologist",
    description:
      "Website for a neurology practice with a sober identity, appointment booking, treatment approaches and an FAQ section. Designed to convey trust and make the patient's first contact easy.",
    labels: ["Full page"],
  },
  "vocare-trader": {
    subtitle: "Sales page for a day trading mentorship",
    description:
      "Lead capture page for a live trading group: method, training, results and FAQ, with a direct WhatsApp call to action and the trader's numbers front and center.",
    labels: ["Full page"],
  },
  "figma-aulas": {
    title: "Figma Prototypes",
    subtitle: "Mambee Bootcamp and the InfoWeb 2021 class website",
    description:
      "Two websites prototyped in Figma and then built with IFPI students: the Mambee Bootcamp website, which is live, and the InfoWeb 2021 class page.",
    role: "Projects built with students at IFPI.",
    labels: ["Mambee Bootcamp", "InfoWeb 2021 class website"],
    extra: ["Mambee Bootcamp website"],
  },
  melanoma: {
    title: "Melanoma Segmentation",
    subtitle: "Master's research on dermoscopic images",
    description:
      "Isolating the lesion in the image is a key step for automatic melanoma diagnosis. Research with transfer learning and fine-tuning on three public datasets.",
    role: "I led the research during my master's as first author and published the experiment code.",
    result: "Mean Dice of 0.923 on the PH2 dataset with U-Net.",
    flow: [
      ["Three public datasets", "PH2, ISIC 2018 and DermIS"],
      ["Transfer learning", "Pre-training and fine-tuning"],
      ["U-Net and LinkNet", "Lesion segmentation"],
      ["Dataset combination", "Generalization test"],
    ],
    labels: ["Results", "Methodology"],
    extra: ["Read the paper"],
  },
  "mercado-financeiro": {
    title: "ML in Financial Markets",
    subtitle: "Data analysis and market movement forecasting",
    description:
      "Research project at IFPI under my coordination, using machine learning to identify patterns, forecast market movements and support decision-making for a stock portfolio.",
    labels: ["Normalized prices"],
  },
  arcane: {
    subtitle: "Corporate AI assistant trained on company data",
    description:
      "The company uploads its own knowledge (website pages, texts and documents) and employees chat with an assistant that answers based on that material, showing the sources used in each answer.",
    flow: [
      ["Company knowledge", "Website, texts and PDFs"],
      ["Embeddings + FAISS", "Content indexed for search"],
      ["Employee question", "Chat with the assistant"],
      ["OpenAI", "Answer with visible sources"],
    ],
    labels: ["Chat", "Answer sources", "AI training", "Permissions", "Login"],
  },
  "automacao-whatsapp-n8n": {
    title: "AI Agent on WhatsApp",
    subtitle: "Automation with n8n, Z-API and an LLM",
    description:
      "Automated customer service flow: a webhook receives WhatsApp messages (Z-API), an AI agent with memory replies using a Groq model and the contact's data is saved to Google Sheets.",
    labels: ["n8n flow"],
  },
  "cardapio-online": {
    title: "Online Menu",
    subtitle: "Digital menus opened via QR code",
    description: "The restaurant builds its menus in a dashboard and generates a QR code for the tables. Customers open the menu on their phone without installing anything.",
    role: "Built with students at IFPI.",
    labels: ["Website", "My menus", "Menu", "QR code", "New menu"],
    note: FICT,
  },
  sinae: {
    subtitle: "UFPI student assistance system",
    description:
      "Management of student assistance benefits: student records, service history with a timeline, socioeconomic questionnaires, application review and applicant ranking.",
    role: UFPI_ROLE,
    labels: ["Students", "Application review", "Timeline", "Questionnaire", "Ranking", "Appointments"],
    note: FICT,
  },
  "easy-oral-health": {
    subtitle: "UFPI dental care system",
    description: "Appointment scheduling, patient records with a dental chart, dentist schedules and service reports for the dental clinic.",
    role: UFPI_ROLE,
    labels: ["Schedule", "Dental chart", "Patient", "Report", "Patients", "Hours"],
    note: FICT,
  },
  cpppf: {
    title: "Paulo Freire Pre-ENEM",
    subtitle: "Selection and enrollment for UFPI's community prep course",
    description:
      "Applicant registration, evaluation and selection by the team, results announcement and class enrollment for the Paulo Freire Community Pre-ENEM Course.",
    role: UFPI_ROLE,
    labels: ["Dashboard", "Selection", "Evaluation", "Result", "Open classes"],
    note: FICT,
  },
  assinter: {
    subtitle: "UFPI International Office calls",
    description: "Publishing international mobility and cooperation calls and tracking student applications.",
    role: UFPI_ROLE,
    labels: ["Open calls", "Calls", "New call", "Application", "Home"],
    note: FICT,
  },
  semex: {
    subtitle: "Website and registration for UFPI's Outreach and Culture Seminar",
    description: "Event website and management system: participant registration, admin dashboard and check-in on the day of the event.",
    role: UFPI_ROLE,
    labels: ["Website", "Full website", "Dashboard", "Participants", "Check-in"],
    note: FICT,
  },
  ccn: {
    subtitle: "Sales, agents and cash per branch",
    description: "Tracks sales made by agents across several branches, with a general cash register, withdrawals and a dashboard per agent.",
    labels: ["Agent dashboard", "General cash", "Sales", "New sale", "Branches"],
    note: FICT,
  },
};

/** "2024–atual" → "2024–present" */
export function yearEn(year: string) {
  return year.replace("atual", "present");
}
