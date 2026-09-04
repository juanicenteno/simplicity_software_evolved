export interface ProjectItem {
  id: string;
  url: string;
  title: string;
  subtitle: string;
  category: 'AI & Automation' | 'High-Performance Web' | 'Enterprise & SaaS';
  tagline: string;
  description: string;
  image: string;
  liveDemoUrl?: string;
  keyFeatures: string[];
  techStack: string[];
  stats: { label: string; value: string }[];
  highlight: string;
  accentColor: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'ai-brand-brief',
    url: 'https://briefassist.site',
    title: 'AI Experience & Brand Assistant',
    subtitle: 'Generador de Identidad & Briefs con IA',
    category: 'AI & Automation',
    tagline: 'De una idea inicial a un brief con paleta de colores, tipografías y mockups descargables en segundos.',
    description: 'Aplicación full-stack que asiste en el proceso de branding para proyectos nuevos. Conecta modelos de lenguaje con generación de imágenes y exportación a PDF para compartir con clientes o equipos.',
    image: '/images/projects/ux.png',
    keyFeatures: [
      'Modelos Groq configurados para responder en JSON estricto sin inventar datos',
      'Propuesta automática de paletas de color, tipografías y perfiles de usuario',
      'Generación de mockups y logos con Pollinations AI',
      'Descarga directa en PDF vectorial listo para imprimir o enviar',
      'Backend en Express con base de datos MySQL'
    ],
    techStack: ['React', 'Node.js', 'Groq / LLMs', 'MySQL', 'Puppeteer', 'Tailwind CSS'],
    stats: [
      { label: 'Tiempo de armado', value: '< 15 seg' },
      { label: 'Generación', value: 'Automatizada' },
      { label: 'Formato', value: 'PDF + JSON' }
    ],
    highlight: 'Permite entregar un primer brief estructurado en minutos en lugar de dedicarle medio día de trabajo manual.',
    accentColor: 'from-purple-500 to-indigo-600'
  },
  {
    id: 'ayres-experience',
    url: 'https://ayresdorados.com',
    title: 'Ayres Dorados',
    subtitle: 'Web institucional multi-idioma para complejo turístico',
    category: 'High-Performance Web',
    tagline: 'Carga instantánea en celulares, navegación en español e inglés y sistema de reservas integrado.',
    description: 'Sitio desarrollado para un complejo de cabañas en San Rafael, Mendoza. Construido con Astro 5 y Next.js 15, cuenta con cambio de idioma automático, galerías de fotos optimizadas y emisión de comprobantes para huéspedes.',
    image: '/images/projects/ayres_dorados.png',
    liveDemoUrl: '/sistemas',
    keyFeatures: [
      'Multi-idioma nativo (español e inglés) con rutas limpias para SEO local e internacional',
      'Emisión de vouchers de reserva en PDF descargables desde el navegador',
      'Puntaje 99 en Google Lighthouse y menos de 0.4 segundos de carga inicial',
      'Galería interactiva liviana sin sobrecargar la memoria del teléfono',
      'Formulario de contacto directo conectado a email y WhatsApp'
    ],
    techStack: ['Astro 5', 'Next.js 15', 'React 19', 'next-intl', 'Tailwind CSS', 'PDF Engine'],
    stats: [
      { label: 'Puntaje Lighthouse', value: '99/100' },
      { label: 'Idiomas', value: 'ES / EN' },
      { label: 'Tiempo de carga', value: '0.38s' }
    ],
    highlight: 'Diseñada para que el turista encuentre fotos claras, tarifas y contacto sin demoras ni rebotes.',
    accentColor: 'from-amber-500 to-emerald-600'
  },
  {
    id: 'restaurant-platform',
    url: 'https://www.ayresdorados.com/',
    title: 'Restaurant Operations',
    subtitle: 'Base modular para sistemas de gastronomía y gestión',
    category: 'Enterprise & SaaS',
    tagline: 'Estructura sólida para pedidos en mesa, control de comandas y administración de stock.',
    description: 'Monorepo configurado con Turborepo para empresas que necesitan centralizar varias aplicaciones (panel de cocina, mozos y administración) compartiendo el mismo código y base de datos sin duplicar trabajo.',
    image: '/images/projects/restaurant.webp',
    keyFeatures: [
      'Monorepo con Turborepo para compilar frontend y backend en un solo lugar',
      'TypeScript estricto en toda la aplicación para evitar errores en tiempo de ejecución',
      'Contenedor Docker para levantar el sistema en cualquier servidor con un solo comando',
      'Librería interna de componentes reutilizables entre aplicaciones',
      'Estructura preparada para manejar pedidos concurrentes y mesas simultáneas'
    ],
    techStack: ['Turborepo', 'TypeScript', 'Next.js', 'Express/Node', 'Docker', 'PostgreSQL/MySQL'],
    stats: [
      { label: 'Estructura', value: 'Turborepo' },
      { label: 'Tipado', value: 'TypeScript' },
      { label: 'Despliegue', value: 'Docker' }
    ],
    highlight: 'Código ordenado y desacoplado, listo para agregar funciones sin romper lo que ya funciona.',
    accentColor: 'from-cyan-500 to-blue-600'
  }
];

export const servicesData = [
  {
    title: 'Desarrollo Web de Alto Rendimiento',
    subtitle: 'Velocidad que convierte visitantes en clientes',
    description: 'Sitios institucionales, landing pages y plataformas interactivas creadas con Astro y Next.js. Sin plantillas genéricas, optimizadas para tiempos de carga milimétricos, SEO de primer nivel e internacionalización.',
    points: [
      'Velocidad de carga instantánea (Core Web Vitals)',
      'Soporte multi-idioma nativo para clientes globales',
      'Diseño a medida enfocado en UX y conversión'
    ],
    badge: 'Performance First'
  },
  {
    title: 'Automatización & Soluciones con IA',
    subtitle: 'Ahorrá cientos de horas operativas',
    description: 'Integro Inteligencia Artificial y Large Language Models en los procesos de tu negocio: generadores inteligentes de propuestas, procesamiento documental, asistentes de flujos internos y pipelines automáticos.',
    points: [
      'Integración de APIs de IA (Groq, OpenAI, Claude)',
      'Generación programática de PDFs, reportes e imágenes',
      'Automatización de flujos de trabajo repetitivos'
    ],
    badge: 'AI Powered'
  },
  {
    title: 'Software a Medida & SaaS',
    subtitle: 'Sistemas que crecen con tu empresa',
    description: 'Desarrollo de aplicaciones web complejas, paneles de administración, sistemas de turnos/pedidos o plataformas internas estructuradas con arquitecturas modulares, base de datos y contenedores Docker.',
    points: [
      'Estructura limpia con TypeScript y Monorepos',
      'Bases de datos optimizadas y APIs seguras',
      'Despliegues en contenedores Docker y nubes escalables'
    ],
    badge: 'Enterprise Architecture'
  }
];
