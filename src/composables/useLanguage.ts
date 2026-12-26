import { ref, watchEffect } from 'vue';

export type Lang = 'es' | 'en';

const STORAGE_KEY = 'portfolio-lang';

const currentLang = ref<Lang>(localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'es');

const translations: Record<string, Record<Lang, string>> = {
  // ===================== NAV =====================
  'nav.label': { es: 'Navegación principal', en: 'Main navigation' },
  'nav.home': { es: 'inicio', en: 'home' },
  'nav.about': { es: 'Sobre mí', en: 'About me' },
  'nav.projects': { es: 'proyectos', en: 'projects' },
  'nav.education': { es: 'educación', en: 'education' },
  'nav.contact': { es: 'contacto', en: 'contact' },

  'toggle.lang': { es: 'Switch to English', en: 'Cambiar a español' },
  'toggle.themeLight': { es: 'Cambiar a modo claro', en: 'Switch to light mode' },
  'toggle.themeDark': { es: 'Cambiar a modo oscuro', en: 'Switch to dark mode' },

  // ===================== HERO / HOME =====================
  'hero.title': { es: 'Desarrollador Backend', en: 'Backend Developer' },
  'hero.top': { es: 'Inicio', en: 'Top' },
  'hero.role': { es: 'Desarrollador Backend', en: 'Backend Developer' },
  'hero.role2': { es: 'Automatización y Datos', en: 'Automation & Data' },
  'hero.tagline1': { es: '.NET', en: '.NET' },
  'hero.tagline2': { es: 'Node.js', en: 'Node.js' },
  'hero.tagline3': { es: 'Python', en: 'Python' },
  'hero.area.apis': { es: 'APIs REST', en: 'REST APIs' },
  'hero.area.automation': { es: 'Automatización', en: 'Automation' },
  'hero.area.data': { es: 'Datos', en: 'Data' },
  'hero.area.security': { es: 'Desarrollo seguro', en: 'Secure development' },
  'hero.cta.projects': { es: 'Ver proyectos', en: 'View projects' },
  'hero.cta.contact': { es: 'Contactar', en: 'Contact me' },
  'hero.scroll': { es: 'Ir a Sobre mí', en: 'Go to About me' },
  'hero.term.status': { es: 'Disponible', en: 'Available' },
  'hero.term.location': { es: 'Perú · Remoto', en: 'Peru · Remote' },

  // ===================== ABOUT =====================
  'about.title': { es: 'About.me', en: 'About.me' },
  'about.subtitle': {
    es: 'Backend Developer especializado en ingeniería de datos, automatización. Construyo APIs escalables (.NET, Node.js, PostgreSQL), orquesto procesos con Python. Despliegue en nube (AWS, Azure) priorizando seguridad, calidad de código.',
    en: 'Backend Developer specialized in data engineering and automation. I build scalable APIs (.NET, Node.js, PostgreSQL) and orchestrate processes with Python. Cloud deployment (AWS, Azure) with a focus on security and code quality.',
  },
  'about.currentFocus1': {
    es: 'APIs REST con .NET y Node.js sobre PostgreSQL',
    en: 'REST APIs with .NET and Node.js on PostgreSQL',
  },
  'about.currentFocus2': {
    es: 'Automatización de procesos con n8n y Python',
    en: 'Process automation with n8n and Python',
  },
  'about.currentFocus3': {
    es: 'Preparando la certificación AWS Developer Associate',
    en: 'Preparing for the AWS Developer Associate certification',
  },
  'about.expTitle': { es: 'Experiencia profesional', en: 'Professional Experience' },
  'about.ctaTitle': {
    es: '¿Necesitas un backend sólido o automatizar un proceso?',
    en: 'Need a solid backend or a process automated?',
  },
  'about.ctaContact': { es: 'Contáctame', en: 'Contact Me' },
  'about.ctaProjects': { es: 'Ver proyectos', en: 'View Projects' },

  // About - Career Timeline
  'about.timeline.2018': { es: 'Empecé a programar por mi cuenta', en: 'Started coding on my own' },
  'about.timeline.2021': {
    es: 'Ingresé a Ingeniería de TI y Sistemas en la Universidad ESAN',
    en: 'Started IT and Systems Engineering at ESAN University',
  },
  'about.timeline.2024': {
    es: 'Prácticas en Corporación Evly: backend en .NET y PostgreSQL para la Municipalidad de Comas',
    en: 'Internship at Corporación Evly: .NET and PostgreSQL backend for the Municipality of Comas',
  },
  'about.timeline.2025': {
    es: 'Prácticas en Arquitectura TI (Aenza) y AWS Academy Cloud Developing',
    en: 'IT Architecture internship (Aenza) and AWS Academy Cloud Developing',
  },
  'about.timeline.2026': {
    es: 'Construyo Centavot: API en Node.js y PostgreSQL, en piloto con bodegas de Lima',
    en: 'Building Centavot: Node.js and PostgreSQL API, piloting with stores in Lima',
  },

  // About - Experiences
  'about.exp1.title': { es: 'Desarrollador Web - Prácticas', en: 'Web Developer - Internship' },
  'about.exp1.company': { es: 'Corporación Evly', en: 'Corporación Evly' },
  'about.exp1.period': {
    es: 'Ago 2024 – Ago 2025 · 1 año · Remoto',
    en: 'Aug 2024 – Aug 2025 · 1 year · Remote',
  },
  'about.exp1.desc': {
    es: 'Desarrollé APIs REST en .NET Core sobre PostgreSQL para sistemas internos y para la Municipalidad de Comas, y las conecté con interfaces en Angular a partir de los diseños UX/UI. Desplegué los servicios en Microsoft Azure con Docker y trabajé con Git y GitHub.',
    en: 'Built REST APIs in .NET Core on PostgreSQL for internal systems and for the Municipality of Comas, and connected them to Angular interfaces built from the UX/UI designs. Deployed the services to Microsoft Azure with Docker and worked with Git and GitHub.',
  },
  'about.exp2.title': {
    es: 'Practicante de Arquitectura de TI',
    en: 'IT Architecture Intern',
  },
  'about.exp2.company': { es: 'Aenza', en: 'Aenza' },
  'about.exp2.period': {
    es: 'Feb 2025 – Abr 2025 · 3 meses · Lima',
    en: 'Feb 2025 – Apr 2025 · 3 months · Lima',
  },
  'about.exp2.desc': {
    es: 'Levanté y documenté el inventario de sistemas de la organización para la gobernanza de TI. Apoyé la aplicación de la metodología TIME (tolerar, invertir, migrar o eliminar cada sistema) y validé y analicé los datos que sustentan esas decisiones técnicas.',
    en: 'Built and documented the inventory of the organization’s systems for IT governance. Supported the TIME methodology (tolerate, invest, migrate or eliminate each system) and validated and analyzed the data behind those technical decisions.',
  },
  'about.exp3.title': { es: 'Operador Informático - Voluntariado', en: 'IT Operator - Volunteer' },
  'about.exp3.company': { es: 'Pronabec', en: 'Pronabec' },
  'about.exp3.period': { es: 'May 2024 – Jun 2024 · Lima', en: 'May 2024 – Jun 2024 · Lima' },
  'about.exp3.desc': {
    es: 'Soporte técnico durante el Examen Nacional de Preselección del concurso Beca de Excelencia Académica para Hijos de Docentes, convocatoria 2024.',
    en: "Technical support during the National Pre-selection Exam for the Academic Excellence Scholarship for Teachers' Children, 2024 call.",
  },

  // ===================== PROJECTS =====================
  'projects.title': { es: 'Proyectos.portafolio', en: 'Projects.portfolio' },
  'projects.subtitle': {
    es: 'Lo que he construido, del backend a producción.',
    en: 'What I have built, from the backend to production.',
  },
  'projects.filterPlaceholder': { es: 'Filtrar por tecnología', en: 'Filter by technology' },
  'projects.viewDetails': { es: 'Abrir proyecto', en: 'Open project' },
  'projects.liveDemo': { es: 'Demo en vivo', en: 'Live Demo' },
  'projects.loadMore': { es: 'Cargar más proyectos', en: 'Load More Projects' },
  'projects.cat.all': { es: 'Todos', en: 'All' },
  'projects.categoryFilter': { es: 'Filtrar por categoría', en: 'Filter by category' },
  'projects.status.completed': { es: 'Completado', en: 'Completed' },
  'projects.status.in-progress': { es: 'En desarrollo', en: 'In progress' },
  'projects.status.practice': { es: 'Práctica', en: 'Practice' },
  'projects.empty': {
    es: 'No hay proyectos con ese filtro.',
    en: 'No projects match that filter.',
  },
  'projects.clearFilters': { es: 'Limpiar filtros', en: 'Clear filters' },
  'projects.cat.web': { es: 'Web', en: 'Web' },
  'projects.cat.mobile': { es: 'Móvil', en: 'Mobile' },
  'projects.cat.apis': { es: 'APIs', en: 'APIs' },
  'projects.cat.data': { es: 'Datos', en: 'Data' },
  'projects.cat.tools': { es: 'Herramientas', en: 'Tools' },
  'projects.etl.desc': {
    es: 'ETL en Python para la información presupuestal de las empresas del Estado (FONAFE) de 2019 a 2025. Limpia los libros de Excel (presupuesto, estados financieros, flujo de caja e inversiones), normaliza las fechas y los exporta a CSV. Diseñé el modelo de datos (15 entidades) y los diccionarios de empresas y rubros para la siguiente etapa: la carga a base de datos.',
    en: 'Python ETL for the budget data of Peruvian state-owned companies (FONAFE), 2019 to 2025. Cleans the Excel workbooks (budget, financial statements, cash flow and investments), normalizes the dates and exports them to CSV. I designed the data model (15 entities) and the company and line-item dictionaries for the next stage: loading into a database.',
  },
  'projects.scraping.desc': {
    es: 'Práctica de web scraping con Python: descarga páginas con requests y extrae su contenido con BeautifulSoup. Es la base para automatizar la extracción de datos de sitios web.',
    en: 'Web scraping practice in Python: fetches pages with requests and extracts their content with BeautifulSoup. The groundwork for automating data extraction from websites.',
  },
  'projects.centavot.desc': {
    es: 'App web y Android para bodegueros y emprendedores peruanos en RUS/RER: registra ventas y gastos, separa el dinero del negocio y avisa antes de pasar el tope tributario. Funciona sin conexión. Proyecto Startup, Universidad ESAN; en piloto con bodegas de Lima.',
    en: 'Web and Android app for Peruvian shop owners and small businesses under the RUS/RER tax regimes: records sales and expenses, separates business money from personal money and warns before the tax cap is reached. Works offline. Startup Project, ESAN University; piloting with stores in Lima.',
  },

  // ===================== EDUCATION =====================
  'education.title': { es: 'Education.academic', en: 'Education.academic' },
  'education.subtitle': {
    es: 'Ingeniería de TI, nube y bases de datos: la base de lo que construyo.',
    en: 'IT engineering, cloud and databases: the foundation of what I build.',
  },
  'education.certifications': { es: 'Certificaciones', en: 'Certifications' },
  'education.achievements': { es: 'Logros destacados:', en: 'Key achievements:' },
  'education.verifyCert': { es: 'Verificar certificado', en: 'Verify Certificate' },
  'education.edu1.degree': {
    es: 'Ingeniería de Tecnologías de Información y Sistemas',
    en: 'Information Technology and Systems Engineering',
  },
  'education.edu1.institution': { es: 'Universidad ESAN', en: 'ESAN University' },
  'education.edu1.period': { es: 'Mar 2021 - Presente', en: 'Mar 2021 - Present' },
  'education.edu1.status': { es: '8.º ciclo · En curso', en: '8th semester · In progress' },
  'education.edu1.desc': {
    es: 'Formación en desarrollo de software, arquitectura de sistemas, bases de datos y gestión de proyectos tecnológicos. En la carrera me enfoqué en backend, datos y aseguramiento de calidad.',
    en: 'Training in software development, systems architecture, databases and technology project management. During the degree I focused on backend, data and quality assurance.',
  },
  'education.edu1.a1': {
    es: 'Becario Pronabec por Excelencia Académica',
    en: 'Pronabec Academic Excellence scholarship holder',
  },
  'education.edu1.a2': {
    es: '2.º puesto en la Hackathon PRODUCE CIRCULAR (2025)',
    en: '2nd place at the PRODUCE CIRCULAR Hackathon (2025)',
  },
  'education.edu1.a3': {
    es: '2.º puesto en Proyectos Móviles NTTDATA',
    en: '2nd place at NTTDATA Mobile Projects',
  },
  'education.edu1.a4': {
    es: 'Proyecto Startup: Centavot, en piloto con bodegas de Lima',
    en: 'Startup Project: Centavot, piloting with stores in Lima',
  },
  'education.edu1.a5': {
    es: 'Delegado académico en Ethical Hacking, Redes, Sistemas Operativos y Desarrollo Móvil',
    en: 'Class representative in Ethical Hacking, Networks, Operating Systems and Mobile Development',
  },
  'education.edu2.degree': { es: 'AWS Cloud Developing', en: 'AWS Cloud Developing' },
  'education.edu2.institution': { es: 'AWS Academy', en: 'AWS Academy' },
  'education.edu2.period': { es: 'Sep 2025 - Nov 2025', en: 'Sep 2025 - Nov 2025' },
  'education.edu2.desc': {
    es: 'Formación en servicios cloud, redes, cómputo y despliegue en AWS. Finalizado.',
    en: 'Training in AWS cloud services, networking, compute and deployment. Completed.',
  },
  'education.edu2.a1': {
    es: 'Práctica con los servicios principales de AWS (EC2, S3, Lambda, RDS)',
    en: 'Hands-on practice with core AWS services (EC2, S3, Lambda, RDS)',
  },
  'education.edu2.a2': {
    es: 'Laboratorios de redes, cómputo y despliegue de aplicaciones',
    en: 'Labs on networking, compute and application deployment',
  },
  'education.cert.dataAnalysis': {
    es: 'Análisis de datos con Excel',
    en: 'Data Analysis with Excel',
  },
  'education.cert.sqlServer': { es: 'Actualización SQL Server 2022', en: 'SQL Server 2022 Update' },
  'education.cert.dotnet': { es: 'Curso de .NET', en: '.NET course' },

  // ===================== 404 =====================
  'notFound.title': { es: 'Página no encontrada', en: 'Page not found' },
  'notFound.text': {
    es: 'La ruta que buscas no existe o cambió de lugar.',
    en: 'The path you are looking for does not exist or has moved.',
  },
  'notFound.cta': { es: 'Volver al inicio', en: 'Back to home' },

  // ===================== CONTACT =====================
  'contact.title': { es: 'Contact.exe', en: 'Contact.exe' },
  'contact.subtitle': {
    es: '¿Una API que construir, un proceso que automatizar o datos que ordenar? Hablemos.',
    en: 'An API to build, a process to automate or data to sort out? Let’s talk.',
  },
  'contact.send': { es: 'Enviar mensaje', en: 'Send Message' },
  'contact.name': { es: 'Nombre', en: 'Name' },
  'contact.email': { es: 'Email', en: 'Email' },
  'contact.subject': { es: 'Asunto', en: 'Subject' },
  'contact.message': { es: 'Mensaje', en: 'Message' },
  'contact.namePlaceholder': { es: 'Tu nombre', en: 'Your name' },
  'contact.emailPlaceholder': { es: 'tu.email@ejemplo.com', en: 'your.email@example.com' },
  'contact.subjectPlaceholder': { es: 'Selecciona un asunto', en: 'Select a subject' },
  'contact.messagePlaceholder': {
    es: 'Cuéntame sobre tu proyecto...',
    en: 'Tell me about your project...',
  },
  'contact.available': { es: 'DISPONIBLE', en: 'AVAILABLE' },
  'contact.location': { es: 'Perú · Remoto', en: 'Peru · Remote' },
  'contact.specialties': {
    es: 'Backend · Automatización · Datos',
    en: 'Backend · Automation · Data',
  },
  'contact.mascotAlt': {
    es: 'Pingüino y cuervo hacker con lentes verdes, mascotas de DevMenfroyt',
    en: 'Hacker penguin and crow with green glasses, DevMenfroyt mascots',
  },
  'contact.linksLabel': { es: 'Enlaces de contacto', en: 'Contact links' },
  'contact.downloadCv': { es: 'Descargar CV', en: 'Download CV' },
  'contact.emailLink': { es: 'Correo', en: 'Email' },
  'contact.readyProjects': { es: 'Nuevos proyectos', en: 'New projects' },
  'about.openToWork': { es: 'DISPONIBLE', en: 'OPEN TO WORK' },
  'about.coffee.password': { es: 'contraseña', en: 'password' },
  'about.coffee.grinding': { es: 'moliendo', en: 'grinding' },
  'about.coffee.ready': { es: 'cafecito listo. temp', en: 'coffee ready. temp' },
  'about.coffee.temp': { es: 'riquito', en: 'just right' },
  'contact.openOpportunities': { es: 'Abierto a oportunidades', en: 'Open to Opportunities' },

  'contact.nameRequired': { es: 'El nombre es requerido', en: 'Name is required' },
  'contact.emailRequired': { es: 'El email es requerido', en: 'Email is required' },
  'contact.emailInvalid': { es: 'El email debe ser válido', en: 'Email must be valid' },
  'contact.subjectRequired': { es: 'Debes seleccionar un asunto', en: 'You must select a subject' },
  'contact.messageRequired': { es: 'El mensaje es requerido', en: 'Message is required' },
  'contact.respectful': {
    es: 'Por favor, mantén un lenguaje respetuoso y profesional',
    en: 'Please keep a respectful and professional language',
  },
  'contact.sending': { es: 'Enviando mensaje...', en: 'Sending message...' },
  'contact.success': { es: '¡Mensaje enviado exitosamente!', en: 'Message sent successfully!' },
  'contact.successCaption': { es: 'Te responderé pronto.', en: 'I will reply soon.' },
  'contact.error': { es: 'Error al enviar el mensaje', en: 'Error sending message' },
  'contact.errorCaption': {
    es: 'Por favor, intenta de nuevo más tarde.',
    en: 'Please try again later.',
  },
  'contact.errorRateLimit': {
    es: 'Enviaste varios mensajes seguidos. Intenta de nuevo en unos minutos.',
    en: 'You sent several messages in a row. Please try again in a few minutes.',
  },
  'contact.opt.collaboration': { es: 'Colaboración en proyecto', en: 'Project Collaboration' },
  'contact.opt.job': { es: 'Oportunidad laboral', en: 'Job Opportunity' },
  'contact.opt.freelance': { es: 'Trabajo freelance', en: 'Freelance Work' },
  'contact.opt.other': { es: 'Otro', en: 'Other' },
};

export function useLanguage() {
  const t = (key: string, params?: Record<string, string | number>): string => {
    let result = translations[key]?.[currentLang.value] ?? key;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        result = result.replace(`{${k}}`, String(v));
      });
    }
    return result;
  };

  const toggleLang = () => {
    currentLang.value = currentLang.value === 'es' ? 'en' : 'es';
    localStorage.setItem(STORAGE_KEY, currentLang.value);
  };

  // Quasar resets <html lang> to its own language pack at startup
  watchEffect(() => {
    document.documentElement.lang = currentLang.value;
  });

  return { currentLang, t, toggleLang };
}
