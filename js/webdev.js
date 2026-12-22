/* ==========================================================
   Jonas Builds — Web Design portfolio logic
   ========================================================== */

// Optional: Paste your free Web3Forms access key (https://web3forms.com)
// to receive quote form submissions directly in contact@jonasbuilds.me without opening an email client.
const WEB3FORMS_KEY = "d29448ea-a5eb-4787-bebf-a0d616bd68af";
const CONTACT_EMAIL = "contact@jonasbuilds.me";
const WA_NUMBER = "50496831034";

const PROJECTS = [
  {
    id: "santa-emilia", cat: "business", img: "santa-emilia",
    url: "https://montanasantaemilia.com/", live: true,
    title: "Montaña Santa Emilia",
    es: {
      mock: "montanasantaemilia.com · En vivo",
      cat: "Turismo · Sitio en Vivo",
      badge: "En vivo",
      tags: ["Sitio en Vivo", "Turismo", "SEO Local", "WhatsApp", "Responsive"],
      desc: "Sitio web oficial en producción para reserva natural y destino ecoturístico de +200 hectáreas en Danlí, Honduras. Piscina, laguna con botes, cascada, galería real, horario en vivo y WhatsApp directo.",
      features: ["Sitio activo en montanasantaemilia.com", "SEO local y datos estructurados de Google (JSON-LD)", "Experiencias, ruta interactiva y galería fotográfica real", "Indicador de horario en vivo y contacto por WhatsApp", "Diseño 100% responsive para visitantes móviles"]
    },
    en: {
      mock: "montanasantaemilia.com · Live",
      cat: "Tourism · Live Website",
      badge: "Live site",
      tags: ["Live Site", "Tourism", "Local SEO", "WhatsApp", "Responsive"],
      desc: "Official production website for a 200+ hectare eco-tourism mountain reserve in Danlí, Honduras. Mountain pool, boat lagoon, waterfall, real photography, live hours indicator, and direct WhatsApp.",
      features: ["Live production site at montanasantaemilia.com", "Local SEO & Google structured data (JSON-LD)", "Experiences, route guide & real photo gallery", "Live opening hours indicator & one-tap WhatsApp", "100% mobile-first design for travelers"]
    }
  },
  {
    id: "vibella", cat: "business", img: "vibella",
    url: "https://vibellaaesthetics.com/", live: true,
    title: "Vibella Aesthetics",
    es: {
      mock: "vibellaaesthetics.com · En vivo",
      cat: "Clínica Estética · Sitio en Vivo",
      badge: "En vivo",
      tags: ["Sitio en Vivo", "MedSpa", "Bilingüe EN/ES", "Vagaro", "Antes / Después"],
      desc: "Sitio web oficial en producción en vibellaaesthetics.com para clínica de medicina estética en Norwalk, CT. Incluye slider interactivo Antes/Después (Neurotoxinas, Cellenis Derma PRP, Lip Filler y Microneedling), reservas en Vagaro, Revision Skincare y Cherry Pay.",
      features: ["Sitio activo en producción en vibellaaesthetics.com", "Slider interactivo Antes y Después (9 casos clínicos)", "Cambio de idioma instantáneo Inglés / Español", "Integración directa con Vagaro, Revision Skincare y Cherry", "Hosting gratuito en Cloudflare sin cuotas de MySite ($20/mes ahorrados)"]
    },
    en: {
      mock: "vibellaaesthetics.com · Live",
      cat: "Medical Aesthetics · Live Website",
      badge: "Live site",
      tags: ["Live Site", "MedSpa", "Bilingual EN/ES", "Vagaro", "Before / After"],
      desc: "Official production website live at vibellaaesthetics.com for a medical aesthetics clinic in Norwalk, CT. Features an interactive Before/After slider (Neurotoxins, Cellenis Derma PRP, Lip Filler & Microneedling), Vagaro booking, Revision Skincare & Cherry financing.",
      features: ["Live production site at vibellaaesthetics.com", "Interactive Before & After slider (9 clinical cases)", "Instant English / Spanish language toggle", "Direct Vagaro booking, Revision Skincare & Cherry financing", "Hosted free on Cloudflare — eliminating $20/mo MySite fees"]
    }
  },
  {
    id: "greenline", cat: "business", customImg: "demo-landscaping/assets/landscaping-hero.jpg",
    url: "demo-landscaping/", demo: true,
    title: "Greenline Grounds",
    es: {
      mock: "Greenline Grounds · Landscaping Fairfield, CT",
      cat: "Home Services · Landscaping",
      badge: "Demo interactivo",
      tags: ["Landscaping", "Bilingüe EN/ES", "Antes / Después", "Cotizador", "Responsive"],
      desc: "Sitio web bilingüe orientado a captar clientes para empresas de landscaping y servicios locales en EE.UU. Incluye slider interactivo Antes/Después, reseñas de Google, zonas de cobertura y formulario rápido de cotización.",
      features: ["Comparador interactivo Antes y Después táctil", "Formulario de cotización rápida por tamaño y servicio", "Reseñas de Google, zonas de cobertura y llamada en 1 toque", "Personalizable en minutos desde un solo archivo config.js", "Cambio instantáneo Inglés / Español"]
    },
    en: {
      mock: "Greenline Grounds · Landscaping Fairfield, CT",
      cat: "Home Services · Landscaping",
      badge: "Interactive demo",
      tags: ["Landscaping", "Bilingual EN/ES", "Before / After", "Lead Form", "Responsive"],
      desc: "High-converting bilingual website built for US landscaping and local home service contractors. Features an interactive Before/After slider, Google reviews, service areas, and a fast estimate form.",
      features: ["Interactive touch-friendly Before & After slider", "Fast estimate request form by property size & service", "Google reviews, coverage towns & one-tap call/SMS", "Customizable in minutes via a single config.js file", "Instant English / Spanish bilingual toggle"]
    }
  },
  {
    id: "pulsebook", cat: "apps", img: "pulsebook",
    url: "demo-sistema/", demo: true,
    title: "PulseBook Pro",
    es: {
      mock: "PulseBook Pro · Reservas + CRM",
      cat: "Sistema Web · Base de Datos en Vivo",
      badge: "Demo interactivo",
      tags: ["Sistema en Vivo", "Firebase", "CRM & Citas", "Chart.js", "jsPDF"],
      desc: "Sistema completo 2-en-1: portal de reservas online para clientes (con bloqueo automático de horarios) + panel administrativo con CRM, gráfica de ingresos en tiempo real, catálogo editable y recibos en PDF.",
      features: ["Portal de reservas online sincronizado en tiempo real", "Panel Admin con KPIs, filtros y CRM automático de clientes", "Catálogo de servicios editable desde el panel", "Gráficas de ingresos con Chart.js y recibos PDF con jsPDF", "Persistencia Firebase Cloud + modo Sandbox interactivo EN/ES"]
    },
    en: {
      mock: "PulseBook Pro · Booking + CRM Live",
      cat: "Web System · Live Database",
      badge: "Interactive demo",
      tags: ["Live System", "Firebase", "CRM & Booking", "Chart.js", "jsPDF"],
      desc: "All-in-one live web system: customer online booking portal (with automatic slot locking) + admin dashboard with CRM, real-time revenue charts, editable service catalog, and downloadable PDF receipts.",
      features: ["Live online booking portal synced in real time", "Admin dashboard with KPIs, filters & automatic client CRM", "Live service catalog editor reflected instantly in portal", "Chart.js revenue analytics & jsPDF downloadable receipts", "Firebase Cloud persistence + interactive EN/ES sandbox"]
    }
  },
  {
    id: "kota", cat: "business", img: "kota",
    title: "AURA",
    es: {
      mock: "AURA · Lakeside Bistro & Lounge",
      cat: "Restaurante · Café · Lounge",
      badge: "Concepto UI",
      tags: ["UI / UX", "HTML", "CSS", "JavaScript", "WhatsApp", "Responsive"],
      desc: "Prototipo visual para un restaurante y bistro frente al lago con menú digital por categorías, coctelería de autor, galería y botón de reservas por WhatsApp.",
      features: ["Menú digital interactivo por categorías", "Botón directo de WhatsApp para reservas", "Galería de coctelería y sección 'Nosotros'", "Ubicaciones con mapa interactivo", "Diseño responsive adaptado a celular y computadora"]
    },
    en: {
      mock: "AURA · Lakeside Bistro & Lounge",
      cat: "Restaurant · Café · Lounge",
      badge: "UI Concept",
      tags: ["UI / UX", "HTML", "CSS", "JavaScript", "WhatsApp", "Responsive"],
      desc: "Visual prototype for a modern lakeside restaurant & bistro with a categorized digital menu, signature drinks gallery, and direct WhatsApp reservations.",
      features: ["Interactive digital menu by category", "Direct WhatsApp reservation button", "Cocktails gallery and 'About us' section", "Locations with interactive map", "Responsive design for mobile and desktop"]
    }
  },
  {
    id: "la-naturaleza", cat: "business", img: "la-naturaleza",
    title: "Reserva MonteVerde",
    es: {
      mock: "MonteVerde · Eco-Resort & Spa",
      cat: "Turismo · Eco-Resort",
      badge: "Concepto Web",
      tags: ["UI / UX", "HTML", "CSS", "JavaScript", "Turismo"],
      desc: "Concepto de sitio para un eco-resort boutique y centro de eventos con catálogo de cabañas, restaurante de montaña y senderos al aire libre.",
      features: ["Catálogo de cabañas y hospedaje", "Menú digital del restaurante", "Centro de convenciones y retiros", "Llamada directa y reservas rápidas", "Estructura pensada para visitantes móviles"]
    },
    en: {
      mock: "MonteVerde · Eco-Resort & Spa",
      cat: "Tourism · Eco-Resort",
      badge: "Web Concept",
      tags: ["UI / UX", "HTML", "CSS", "JavaScript", "Tourism"],
      desc: "Website concept for a boutique eco-resort featuring cabin catalogs, mountain dining, conference facilities, and outdoor trails.",
      features: ["Cabin and lodging showcase", "Restaurant digital menu", "Conferences and retreats section", "Quick call and direct contact", "Designed for mobile visitors"]
    }
  },
  {
    id: "campus", cat: "apps", img: "campus",
    title: "Nova International Academy",
    es: {
      mock: "Nova Academy · Campus Virtual",
      cat: "Educación · Plataforma Virtual",
      badge: "Prototipo Plataforma",
      tags: ["UI / UX", "HTML", "CSS", "JavaScript", "Educación"],
      desc: "Diseño de plataforma educativa para academia internacional bilingüe, con portales dedicados para alumnos, docentes y padres de familia.",
      features: ["Portales visuales para alumnos, docentes y padres", "Presentación de funcionalidades académicas", "Mockup del panel interactivo del estudiante", "Formulario de admisiones y contacto", "Paleta institucional y tipografía cuidada"]
    },
    en: {
      mock: "Nova Academy · Virtual Campus",
      cat: "Education · Virtual Campus",
      badge: "Platform Prototype",
      tags: ["UI / UX", "HTML", "CSS", "JavaScript", "Education"],
      desc: "Educational platform design for an international bilingual academy with dedicated portals for students, teachers, and parents.",
      features: ["Visual portals for students, teachers, and parents", "Academic features and benefits overview", "Interactive student dashboard mockup", "Admissions and info request form", "Institutional color palette and clean typography"]
    }
  },
  {
    id: "carwash", cat: "apps", img: "carwash",
    title: "AutoShine Pro",
    es: {
      mock: "AutoShine Pro · Sistema Demo",
      cat: "Sistema de gestión & Detailing",
      badge: "Prototipo Sistema",
      tags: ["UI / UX", "Dashboard", "Chart.js", "jsPDF", "Firebase"],
      desc: "Prototipo de panel administrativo para control de centro de car wash y detailing: servicios, registro de clientes, métricas y reportes PDF.",
      features: ["Pantalla de acceso seguro", "Registro de servicios y clientes", "Módulo de ingresos y flujo de caja", "Gráficas de rendimiento con Chart.js", "Generación de comprobantes en PDF", "Estructura para base de datos en tiempo real"]
    },
    en: {
      mock: "AutoShine Pro · System Demo",
      cat: "Management System & Detailing",
      badge: "System Prototype",
      tags: ["UI / UX", "Dashboard", "Chart.js", "jsPDF", "Firebase"],
      desc: "Admin dashboard prototype for auto detailing & car wash management: services, client log, metrics, and PDF receipts.",
      features: ["Secure login screen layout", "Service and client registry", "Income and cash flow module", "Performance charts with Chart.js", "PDF receipt generation", "Real-time database architecture"]
    }
  },
  {
    id: "gympanel", cat: "apps", img: "gympanel",
    title: "GymPanel Pro",
    es: {
      mock: "GymPanel Pro · Panel Demo",
      cat: "Panel administrativo",
      badge: "Diseño UI",
      tags: ["React", "UI Design", "Dashboard", "Glassmorphism"],
      desc: "Panel administrativo diseñado para gimnasios con módulo de cobro rápido, control visual de membresías y métricas diarias.",
      features: ["Módulo de cobro rápido por planes y descuentos", "Semáforo visual de membresías (al día / por vencer / vencido)", "Buscador ágil de clientes", "Métricas de ingresos y miembros activos", "Estilo moderno con interfaz limpia y fluida"]
    },
    en: {
      mock: "GymPanel Pro · Dashboard Demo",
      cat: "Admin Dashboard",
      badge: "UI Design",
      tags: ["React", "UI Design", "Dashboard", "Glassmorphism"],
      desc: "Admin dashboard crafted for gyms featuring quick checkout, visual membership status, and daily metrics.",
      features: ["Quick checkout with plans and discounts", "Visual membership status (active / expiring / expired)", "Fast client search", "Revenue and active member metrics", "Modern, clean, fluid interface"]
    }
  },
  {
    id: "snaplist", cat: "apps", img: "snaplist", phone: true,
    title: "SnapList",
    es: {
      mock: "SnapList · App Móvil Demo",
      cat: "App móvil · IA",
      badge: "Concepto App",
      tags: ["App Móvil", "PWA", "IA / AI", "Gemini", "UI/UX"],
      desc: "Concepto de aplicación móvil para preparación de productos de Amazon: captura, recorte de fondo con IA y generación de etiquetas QR.",
      features: ["Interfaz móvil optimizada para uso en celular", "Flujo para recorte automático de fondos con IA", "Generación de textos sugeridos con IA (Gemini)", "Formato de etiquetas SKU con código QR", "Diseño pensado como Progressive Web App (PWA)"]
    },
    en: {
      mock: "SnapList · Mobile App Demo",
      cat: "Mobile App · AI",
      badge: "App Concept",
      tags: ["Mobile App", "PWA", "AI", "Gemini", "UI/UX"],
      desc: "Mobile application concept for Amazon product preparation: photo capture, AI background cutout, and QR label generation.",
      features: ["Mobile-first layout optimized for one-hand use", "Flow for on-device AI background removal", "AI-assisted listing copy with Gemini", "SKU format with printable QR labels", "Engineered as an installable Progressive Web App (PWA)"]
    }
  },
  {
    id: "applestreets", cat: "shop", img: "applestreets",
    title: "Streets",
    es: {
      mock: "Streets · Tienda Demo",
      cat: "Tienda online",
      badge: "Concepto Tienda",
      tags: ["React", "E-commerce", "Minimal", "UI/UX"],
      desc: "Diseño minimalista para tienda de tecnología Apple con catálogo visual de productos, selector de categorías y carrito de compras lateral.",
      features: ["Catálogo de productos destacados y clasificados", "Carrito de compras desplegable (Sidebar Cart)", "Indicadores de estado (Nuevo / Seminuevo)", "Estética minimalista inspirada en diseño de alta gama", "Desarrollado con componentes React"]
    },
    en: {
      mock: "Streets · Store Demo",
      cat: "Online Store",
      badge: "Store Concept",
      tags: ["React", "E-commerce", "Minimal", "UI/UX"],
      desc: "Minimalist Apple tech store design featuring a visual product catalog, category switcher, and slide-over shopping cart.",
      features: ["Curated, categorized product catalog", "Slide-over shopping cart sidebar", "Condition tags (New / Pre-owned)", "Minimalist high-end visual aesthetic", "Built with React components"]
    }
  }
];

const T = {
  es: {
    pageTitle: "Jonas Builds — Diseño Web & Sistemas a Medida",
    pageDesc: "Diseño y desarrollo de sitios web modernos y sistemas a medida para negocios locales, clínicas, turismo y servicios profesionales.",
    navWork: "Proyectos", navServices: "Servicios", navPricing: "Soluciones", navProcess: "Proceso", navCta: "Solicitar cotización",
    heroEyebrow: "Sitios Web Reales & Sistemas a Medida",
    heroT1: "Diseño web", heroT2: "moderno y a medida", heroT3: "para tu marca.",
    heroLead: "Sitios web rápidos, modernos y orientados a generar clientes para negocios locales, clínicas, turismo y servicios profesionales. Diseñados desde cero.",
    heroBtn1: "Ver proyectos", heroBtn2: "Solicitar cotización",
    heroMockLive: "montanasantaemilia.com · En vivo",
    heroMockVibella: "vibellaaesthetics.com · En vivo",
    stat1: "Proyectos destacados", stat2: "Sitios bilingües", stat3: "Código a medida", fb1: "Carga < 1s", fb2: "100% a medida",
    pr1t: "Sitios reales en producción", pr1d: "vibellaaesthetics.com y montanasantaemilia.com publicados y activos.",
    pr2t: "100% propiedad tuya", pr2d: "Tu dominio y tu web sin ataduras a plantillas de Wix ni Squarespace.",
    pr3t: "Código limpio (< 1s)", pr3d: "Desarrollado desde cero, sin plantillas pesadas ni plugins lentos.",
    pr4t: "Bilingüe EN / ES", pr4d: "Optimizado para negocios en EE. UU., España y Latinoamérica.",
    workLabel: "Portafolio", workTitle: "Proyectos & Diseños Seleccionados",
    workDesc: "Sitios web publicados en vivo y demos interactivos. Arrastra el carrusel 3D o haz clic en cualquier proyecto para verlo en detalle.",
    stageHint: "Arrastra las tarjetas, haz clic en los lados o usa las flechas ‹ › para explorar",
    featTag: "Sitio en Vivo · Ecoturismo & Reserva Natural",
    featDesc: "Sitio web oficial publicado en montanasantaemilia.com para un destino ecoturístico de más de 200 hectáreas en Danlí, Honduras. Diseñado para mostrar su piscina de montaña, laguna con botes, Cascada Contemplación, ruta interactiva y reservas por WhatsApp.",
    featL1: "Publicado y activo en montanasantaemilia.com", featL2: "SEO local con datos estructurados para Google", featL3: "Galería real, videos y guía interactiva de visita", featL4: "Horario en vivo y contacto directo por WhatsApp",
    viewDesign: "Ver diseño completo", visitLive: "Visitar sitio ↗", openDemo: "Probar demo ↗", details: "Ver detalles", quoteThis: "Cotizar diseño similar",
    fAll: "Todos", fBusiness: "Negocios & Turismo", fApps: "Sistemas & Apps", fShop: "E-commerce",
    demoNote: "Este portafolio incluye tanto sitios web reales publicados en producción (marcados como «En vivo») como demos interactivos y conceptos UI/UX desarrollados para mostrar distintos estilos y soluciones.",
    svcLabel: "Servicios", svcTitle: "¿Qué tipo de sitio necesitas?", svcDesc: "Cada proyecto se diseña desde cero según tu marca, tu mercado y tus objetivos comerciales.",
    s1t: "Landing Pages", s1d: "Página de aterrizaje enfocada en presentar tu servicio y convertir visitas en cotizaciones reales.",
    s6t: "Servicios Locales & Home Services", s6d: "Webs pensadas para landscaping, limpieza, remodelación y contratistas con solicitudes rápidas de cotización.",
    s2t: "Clínicas, Restaurantes & Turismo", s2d: "Catálogo de servicios o menú digital, galería Antes/Después, mapa, horarios y reservas directas.",
    s3t: "Sistemas de Gestión & CRM", s3d: "Paneles administrativos con control de clientes, citas, pagos, reportes PDF y gráficas en tiempo real.",
    s4t: "Catálogos & Tiendas Online", s4d: "Catálogos visuales de productos con carrito de compras y una experiencia móvil fluida.",
    s5t: "Plataformas Educativas", s5d: "Estructuras web con portales dedicados para alumnos, docentes y padres de familia.",
    priceLabel: "Soluciones", priceTitle: "Proyectos a la medida de tu negocio", priceDesc: "Cada sitio se cotiza según tus objetivos y alcance real. Sin paquetes rígidos ni costos ocultos.",
    quoteSub: "Presupuesto personalizado", quoteLabel: "A cotizar", popular: "Más solicitado", ask: "Solicitar cotización",
    aiBadge: "Automatización IA", corpBadge: "A medida",
    p1t: "Landing Page", p1s: "Sitio de una página enfocado en presentar tus servicios y captar clientes desde el primer día.",
    p1l1: "Diseño 100% personalizado", p1l2: "Adaptada a celular y tablet", p1l3: "Formulario y contacto directo", p1l4: "Carga ultra rápida (< 1s)", p1l5: "SEO básico y puesta en marcha",
    p2t: "Sitio Web Empresarial", p2s: "Sitio completo multi-sección para empresas de servicios, clínicas, restaurantes y turismo.",
    p2l1: "Todo lo de Landing Page", p2l2: "Catálogo de servicios o menú", p2l3: "Galería, mapa, reseñas y horarios", p2l4: "Versión bilingüe EN / ES opcional", p2l5: "SEO local optimizado para Google",
    p3t: "Web + Asistente IA", p3s: "Atención 24/7 y captura automática de prospectos entrenada con la información de tu negocio.",
    p3l1: "Todo lo de Sitio Web Empresarial", p3l2: "Asistente IA entrenado con tu negocio", p3l3: "Respuestas automáticas 24/7", p3l4: "Calificación de clientes potenciales", p3l5: "Envío de solicitudes a tu correo o WhatsApp",
    p4t: "Sistema Web a Medida", p4s: "Dashboards privados, reservas online, CRM de clientes, reportes y aplicaciones PWA.",
    p4l1: "Panel privado con login y roles", p4l2: "Base de datos en la nube en tiempo real", p4l3: "Gestión de clientes, citas o inventario", p4l4: "Reportes PDF / Excel y gráficas", p4l5: "Instalable en móvil como PWA",
    tcBadge: "Claridad Total", tcTitle: "Condiciones claras desde el primer día", tcSub: "Recibes una propuesta cerrada por escrito antes de iniciar el proyecto:",
    tc1Title: "Diseño & Desarrollo", tc1Price: "Pago por proyecto", tc1Type: "Sin cargos sorpresa", tc1Desc: "Cotización clara según alcance, con avances interactivos antes de la entrega final.",
    tc2Title: "Dominio & Hosting", tc2Price: "100% a tu nombre", tc2Type: "Propiedad total", tc2Desc: "Configuramos tu dominio propio (tunegocio.com) y hosting rápido sin ataduras.",
    tc3Title: "Mantenimiento & Soporte", tc3Price: "Plan opcional", tc3Type: "Cuando lo necesites", tc3Desc: "Actualización de fotos, textos, mejoras continuas y soporte técnico sin permanencia.",
    procLabel: "Metodología", procTitle: "Cómo trabajo tu proyecto",
    st1t: "Conversación inicial", st1d: "Me cuentas sobre tu negocio, tus metas y tus referencias. Recibes una cotización clara.",
    st2t: "Propuesta visual", st2d: "Diseño un avance interactivo con tu marca, colores y contenido real.",
    st3t: "Desarrollo", st3d: "Construyo el sitio completo, lo probamos en móvil y afinamos detalles contigo.",
    st4t: "Lanzamiento", st4d: "Publicamos tu web con tu dominio propio y te acompaño tras el lanzamiento.",
    faqTitle: "Preguntas frecuentes",
    q1: "¿Cuánto tarda en estar listo mi sitio?", a1: "Una landing page suele entregarse en 3 a 5 días; un sitio empresarial multi-sección o sistema a medida toma entre 1 y 3 semanas. Antes de empezar te doy un cronograma exacto.",
    q2: "¿Se verá bien en teléfonos móviles?", a2: "Por supuesto. Cada diseño es 100% responsive y se prueba con cuidado en celular, tablet y computadora.",
    q3: "¿Puedo pedir cambios durante el proceso?", a3: "Sí. Te muestro avances interactivos durante el desarrollo para ajustar colores, textos y secciones antes de publicar.",
    q4: "¿Incluye dominio y publicación?", a4: "Te ayudo a configurar tu dominio propio (tunegocio.com) y publicar el sitio en hosting de alta velocidad para que quede 100% operativo y a tu nombre.",
    q5: "¿Cómo se realiza el pago?", a5: "Trabajamos con 50% al iniciar y 50% contra entrega y aprobación final. Acepto transferencia bancaria, Zelle y PayPal.",
    ctaLabel: "Contacto", ctaTitle: "Solicita una cotización para tu proyecto",
    ctaDesc: "Cuéntame qué hace tu negocio y qué necesitas lograr. Te responderé en menos de 24 horas con una propuesta clara y sin compromiso.",
    waBtnLabel: "WhatsApp directo",
    waMsg: "Hola Jonas, vi tu portafolio y quiero solicitar una cotización para un sitio web",
    fNameLabel: "Nombre", fNamePh: "Tu nombre",
    fEmailLabel: "Correo electrónico", fEmailPh: "tu@negocio.com",
    fBizLabel: "Negocio / Rubro", fBizPh: "Ej. Landscaping, Clínica, Restaurante...",
    fServiceLabel: "Tipo de proyecto",
    opt1: "Landing Page", opt2: "Sitio Web Empresarial", opt3: "Web + Asistente IA", opt4: "Sistema Web a Medida",
    fMsgLabel: "Cuéntame sobre tu proyecto", fMsgPh: "¿Qué hace tu negocio y qué objetivo tienes con el sitio?",
    fSubmit: "Enviar solicitud de cotización",
    fSending: "Enviando...",
    fSent: "Solicitud enviada. Te responderé en menos de 24 horas.",
    fMailtoNote: "Se abrió tu aplicación de correo para enviar la solicitud a contact@jonasbuilds.me.",
    fError: "No se pudo enviar automáticamente. Escríbeme directo a contact@jonasbuilds.me o por WhatsApp.",
    fHome: "Inicio", mFeatures: "Detalles del diseño", mClose: "Cerrar", mQuote: "Cotizar este estilo",
    tabDesign: "Diseño", tabInfo: "Detalles", scrollHint: "Desliza para ver la página completa",
    likeThis: "¿Te gustaría un diseño con este estilo?"
  },
  en: {
    pageTitle: "Jonas Builds — Custom Web Design & Web Systems",
    pageDesc: "Custom, fast, conversion-focused websites and web systems for local service businesses, clinics, hospitality, and growing brands.",
    navWork: "Projects", navServices: "Services", navPricing: "Solutions", navProcess: "Process", navCta: "Request a quote",
    heroEyebrow: "Live Websites & Custom Web Systems",
    heroT1: "Modern, custom", heroT2: "web design", heroT3: "for your brand.",
    heroLead: "Fast, custom websites engineered to generate leads for local service businesses, clinics, hospitality, and growing brands. Built from scratch.",
    heroBtn1: "View projects", heroBtn2: "Request a quote",
    heroMockLive: "montanasantaemilia.com · Live",
    heroMockVibella: "vibellaaesthetics.com · Live",
    stat1: "Featured projects", stat2: "Bilingual websites", stat3: "Custom coded", fb1: "Loads < 1s", fb2: "100% custom",
    pr1t: "Live client websites", pr1d: "vibellaaesthetics.com and montanasantaemilia.com live in production.",
    pr2t: "100% yours, no lock-in", pr2d: "Full ownership of your domain and site — free from Wix or Squarespace lock-in.",
    pr3t: "Clean code (< 1s)", pr3d: "Hand-coded from scratch with zero bloated templates or slow plugins.",
    pr4t: "Bilingual EN / ES", pr4d: "Built for businesses across the US, Spain, and Latin America.",
    workLabel: "Portfolio", workTitle: "Selected Projects & Designs",
    workDesc: "Live production websites and interactive demos. Drag the 3D showcase or click any project to inspect it in full detail.",
    stageHint: "Drag cards, click side previews, or use ‹ › arrows to browse",
    featTag: "Live Website · Eco-Tourism & Nature Reserve",
    featDesc: "Official production website live at montanasantaemilia.com for a 200+ hectare eco-tourism reserve in Danlí, Honduras. Built to showcase its mountain pool, boat lagoon, waterfall, route guide, and direct WhatsApp inquiries.",
    featL1: "Live in production at montanasantaemilia.com", featL2: "Local SEO with Google structured data", featL3: "Real photo gallery, video & visitor guide", featL4: "Live hours badge & one-tap WhatsApp contact",
    viewDesign: "View full design", visitLive: "Visit live site ↗", openDemo: "Try live demo ↗", details: "View details", quoteThis: "Request similar design",
    fAll: "All", fBusiness: "Business & Tourism", fApps: "Systems & Apps", fShop: "E-commerce",
    demoNote: "This portfolio includes both live production client websites (marked as 'Live site') as well as interactive demos and UI/UX concepts showcasing different industries and visual styles.",
    svcLabel: "Services", svcTitle: "What kind of website do you need?", svcDesc: "Every project is built from scratch to match your brand, market, and business goals.",
    s1t: "Landing Pages", s1d: "A focused, high-converting single-page site designed to present your offer and capture real leads.",
    s6t: "Local & Home Services", s6d: "Lead-focused websites for landscaping, cleaning, remodeling, and local contractors with fast quote requests.",
    s2t: "Clinics, Restaurants & Tourism", s2d: "Service catalogs or digital menus, Before/After galleries, maps, hours, and direct booking.",
    s3t: "Management Systems & CRM", s3d: "Custom admin dashboards with client tracking, bookings, payments, PDF reports, and live analytics.",
    s4t: "Catalogs & Online Stores", s4d: "Visual product catalogs with a shopping cart and seamless mobile browsing experience.",
    s5t: "Educational Platforms", s5d: "Organized web portals designed for students, teachers, and parents.",
    priceLabel: "Solutions", priceTitle: "Solutions tailored to your business", priceDesc: "Every project is quoted based on your real goals and scope. No rigid bundles or hidden fees.",
    quoteSub: "Tailored proposal", quoteLabel: "Custom Quote", popular: "Most requested", ask: "Request a quote",
    aiBadge: "AI Automation", corpBadge: "Custom",
    p1t: "Landing Page", p1s: "Single-page website focused on showcasing your services and capturing leads from day one.",
    p1l1: "100% custom visual design", p1l2: "Mobile & tablet responsive", p1l3: "Lead form & direct contact", p1l4: "Ultra-fast load speed (< 1s)", p1l5: "Basic SEO & launch setup",
    p2t: "Business Website", p2s: "Multi-section website for home services, clinics, restaurants, and local businesses.",
    p2l1: "Everything in Landing Page", p2l2: "Service catalog or digital menu", p2l3: "Gallery, map, reviews & hours", p2l4: "Optional EN / ES bilingual toggle", p2l5: "Local Google SEO optimization",
    p3t: "Web + AI Assistant", p3s: "24/7 automated support and lead qualification trained specifically on your business.",
    p3l1: "Everything in Business Website", p3l2: "AI assistant trained on your business", p3l3: "24/7 instant automated replies", p3l4: "Automatic lead qualification", p3l5: "Lead delivery to email or WhatsApp",
    p4t: "Custom Web System", p4s: "Private admin dashboards, online booking portals, client CRM, reports, and PWA apps.",
    p4l1: "Secure admin panel with user roles", p4l2: "Real-time cloud database", p4l3: "Client, booking & inventory tracking", p4l4: "PDF / Excel reports & charts", p4l5: "Installable mobile web app (PWA)",
    tcBadge: "Total Clarity", tcTitle: "Clear terms from day one", tcSub: "You receive a written, fixed-scope proposal before any work begins:",
    tc1Title: "Design & Development", tc1Price: "Fixed project quote", tc1Type: "No hidden fees", tc1Desc: "Clear pricing based on scope, with interactive previews before final delivery.",
    tc2Title: "Domain & Hosting", tc2Price: "100% in your name", tc2Type: "Full ownership", tc2Desc: "We set up your custom domain (yourbusiness.com) and fast cloud hosting with no lock-in.",
    tc3Title: "Maintenance & Support", tc3Price: "Optional plan", tc3Type: "Whenever you need it", tc3Desc: "Photo updates, copy changes, ongoing improvements, and technical support on demand.",
    procLabel: "Methodology", procTitle: "How I build your project",
    st1t: "Initial conversation", st1d: "We discuss your business, goals, and visual references. You receive a clear quote.",
    st2t: "Visual preview", st2d: "I create an interactive design preview using your brand colors and real content.",
    st3t: "Development", st3d: "I build the full site, test it on mobile, and refine every detail with your feedback.",
    st4t: "Launch", st4d: "We publish your website on your custom domain with post-launch support included.",
    faqTitle: "Frequently asked questions",
    q1: "How long does a website take?", a1: "A landing page typically takes 3 to 5 days; a multi-section business website or custom web system takes 1 to 3 weeks. You get a clear timeline upfront.",
    q2: "Will it look great on mobile?", a2: "Absolutely. Every design is 100% responsive and tested thoroughly on phones, tablets, and desktop displays.",
    q3: "Can I request changes during development?", a3: "Yes. I share interactive previews throughout the build so we can refine colors, copy, and layout before launch.",
    q4: "Do you handle domain and publishing?", a4: "Yes. I help connect your custom domain (yourbusiness.com) and publish on fast cloud hosting, 100% under your ownership.",
    q5: "How are payments handled?", a5: "Projects are split 50% upfront and 50% upon final approval. I accept bank transfer, Zelle, and PayPal.",
    ctaLabel: "Contact", ctaTitle: "Request a quote for your project",
    ctaDesc: "Tell me about your business and what you want to achieve. I will reply within 24 hours with a clear, no-obligation proposal.",
    waBtnLabel: "Message on WhatsApp",
    waMsg: "Hi Jonas, I saw your portfolio and would like to request a quote for a website",
    fNameLabel: "Name", fNamePh: "Your name",
    fEmailLabel: "Email address", fEmailPh: "you@business.com",
    fBizLabel: "Business / Industry", fBizPh: "e.g. Landscaping, MedSpa, Restaurant...",
    fServiceLabel: "Project type",
    opt1: "Landing Page", opt2: "Business Website", opt3: "Web + AI Assistant", opt4: "Custom Web System",
    fMsgLabel: "Tell me about your project", fMsgPh: "What does your business do and what are you looking to build?",
    fSubmit: "Send quote request",
    fSending: "Sending...",
    fSent: "Request sent. I will get back to you within 24 hours.",
    fMailtoNote: "Your email app opened to send your request to contact@jonasbuilds.me.",
    fError: "Could not send automatically. Please email contact@jonasbuilds.me or reach out on WhatsApp.",
    fHome: "Home", mFeatures: "Design highlights", mClose: "Close", mQuote: "Quote this style",
    tabDesign: "Design", tabInfo: "Details", scrollHint: "Scroll down to see the full page",
    likeThis: "Would you like a design in this style?"
  }
};

let lang = localStorage.getItem("jb-lang") || ((navigator.language || "").startsWith("es") ? "es" : "en");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const t = k => T[lang][k] || k;

function renderGrid() {
  const grid = $("#grid");
  const active = $("#filters .active")?.dataset.filter || "all";
  grid.innerHTML = PROJECTS.map(p => {
    const L = p[lang];
    const src = p.customImg || (p.phone ? `assets/web/${p.img}.webp` : `assets/web/${p.img}-full.webp`);
    const statusCls = p.live ? "live" : p.demo ? "demo" : "";
    const secondBtn = p.live
      ? `<a href="${esc(p.url)}" target="_blank" rel="noopener" class="btn btn-live">${t("visitLive")}</a>`
      : p.demo
        ? `<a href="${esc(p.url)}" target="_blank" rel="noopener" class="btn btn-gold-outline">${t("openDemo")}</a>`
        : `<a href="#contact" class="btn btn-ghost-dark">${t("navCta")}</a>`;
    return `
    <article class="card reveal in ${active !== "all" && p.cat !== active ? "hide" : ""}" data-cat="${p.cat}">
      <div class="frame" data-open="${p.id}" style="cursor:zoom-in" title="${t("viewDesign")}">
        <div class="mock-bar"><i></i><i></i><i></i><span>${esc(L.mock)}</span></div>
        <div class="screen ${p.phone ? "is-phone" : ""}"><img src="${src}" alt="${esc(p.title)}" loading="lazy"></div>
      </div>
      <div class="card-body">
        <div class="card-top">
          <span class="card-cat">${esc(L.cat)}</span>
          <span class="card-status ${statusCls}">${p.live ? '<i class="live-dot"></i>' : ''}${esc(L.badge)}</span>
        </div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(L.desc)}</p>
        <div class="tags">${L.tags.map(x => `<span>${esc(x)}</span>`).join("")}</div>
        <div class="card-actions">
          <button class="btn btn-dark" data-open="${p.id}"><span>${t("viewDesign")}</span> 🔍</button>
          ${secondBtn}
        </div>
      </div>
    </article>`;
  }).join("");
  setScrollDurations();
}

function setScrollDurations() {
  $$(".screen img").forEach(img => {
    const apply = () => {
      const ratio = img.naturalHeight / img.naturalWidth;
      const dur = Math.min(14, Math.max(2.5, ratio * 1.6));
      img.style.setProperty("--dur", dur + "s");
    };
    img.complete ? apply() : img.addEventListener("load", apply, { once: true });
  });
}

$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#filters button").forEach(x => x.classList.toggle("active", x === b));
  const f = b.dataset.filter;
  $$("#grid .card").forEach(c => c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f));
});

const modal = $("#modal");

function switchModalTab(tabName) {
  const isDesign = tabName === "design";
  $("#segDesignBtn")?.classList.toggle("active", isDesign);
  $("#segInfoBtn")?.classList.toggle("active", !isDesign);
  $("#paneDesign")?.classList.toggle("active", isDesign);
  $("#paneInfo")?.classList.toggle("active", !isDesign);
}
$("#segDesignBtn")?.addEventListener("click", () => switchModalTab("design"));
$("#segInfoBtn")?.addEventListener("click", () => switchModalTab("info"));

function openModal(id) {
  const p = PROJECTS.find(x => x.id === id); if (!p) return;
  const L = p[lang];
  const mTopCat = $("#mTopCat"); if (mTopCat) mTopCat.textContent = L.cat;
  const mTopTitle = $("#mTopTitle"); if (mTopTitle) mTopTitle.textContent = p.title;
  const mUrl = $("#mUrl"); if (mUrl) mUrl.textContent = L.mock;

  const sc = $("#mScroll");
  sc?.classList.toggle("is-phone", !!p.phone);
  const img = $("#mImg");
  if (img) {
    img.src = p.customImg || (p.phone ? `assets/web/${p.img}.webp` : `assets/web/${p.img}-full.webp`);
    img.alt = p.title;
  }
  switchModalTab("design");
  const vp = $("#designViewport");
  if (vp) vp.scrollTop = 0;

  const mCat = $("#mCat"); if (mCat) mCat.textContent = L.cat;
  const mTitle = $("#mTitle"); if (mTitle) mTitle.textContent = p.title;
  const mDesc = $("#mDesc"); if (mDesc) mDesc.textContent = L.desc;
  const mFeatures = $("#mFeatures");
  if (mFeatures) mFeatures.innerHTML = L.features.map(f => `<li>${esc(f)}</li>`).join("");
  const mTags = $("#mTags");
  if (mTags) mTags.innerHTML = L.tags.map(x => `<span>${esc(x)}</span>`).join("");
  const mBtns = $("#mBtns");
  if (mBtns) {
    const extBtn = p.url
      ? `<a href="${esc(p.url)}" target="_blank" rel="noopener" class="btn ${p.live ? "btn-live" : "btn-gold"}">${p.live ? t("visitLive") : t("openDemo")}</a>`
      : "";
    mBtns.innerHTML = `${extBtn}<a href="#contact" class="btn ${p.url ? "btn-dark" : "btn-gold"}" data-close>${t("mQuote")}</a><button class="btn btn-ghost-dark" data-close>${t("mClose")}</button>`;
  }

  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", `#preview-${p.id}`);
}
function closeModal() {
  modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (location.hash.startsWith("#preview-")) {
    history.replaceState(null, "", "#work");
  }
}
document.addEventListener("click", e => {
  const planBtn = e.target.closest("[data-plan]");
  if (planBtn) {
    const sel = $("#qfService");
    if (sel) sel.value = planBtn.dataset.plan;
  }
  const o = e.target.closest("[data-open]");
  if (o && !e.target.closest("a:not([data-open])")) { e.preventDefault(); openModal(o.dataset.open); return; }
  if (e.target.closest("[data-close]")) closeModal();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

function updateContactLinks(l) {
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(T[l].waMsg)}`;
  const waBtn = $("#contactWaBtn");
  const waFloat = $("#waFloat");
  if (waBtn) waBtn.href = waHref;
  if (waFloat) {
    waFloat.href = waHref;
    waFloat.setAttribute("aria-label", T[l].waBtnLabel);
  }
}

function setLang(l) {
  lang = l; localStorage.setItem("jb-lang", l);
  document.documentElement.lang = l;
  document.title = T[l].pageTitle;
  const metaDesc = $('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", T[l].pageDesc);
  $$(".lang button").forEach(b => b.classList.toggle("active", b.dataset.lang === l));
  $$("[data-i18n]").forEach(el => {
    const v = T[l][el.dataset.i18n];
    if (!v) return;
    if (el.dataset.i18n === "tc1Price" || el.dataset.i18n === "tc2Price" || el.dataset.i18n === "tc3Price") {
      const small = el.querySelector("small");
      if (small) {
        const typeKey = small.dataset.i18n;
        el.childNodes[0].nodeValue = v + " ";
        if (typeKey && T[l][typeKey]) small.textContent = T[l][typeKey];
        return;
      }
    }
    el.textContent = v;
  });
  $$("[data-i18n-ph]").forEach(el => {
    const v = T[l][el.dataset.i18nPh];
    if (v) el.setAttribute("placeholder", v);
  });
  updateContactLinks(l);
  renderGrid();
  if (typeof renderStage3D === "function" && window.__stageReady) renderStage3D();
}
$$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

// Quote form handler (Web3Forms when configured, mailto fallback otherwise)
const quoteForm = $("#quoteForm");
if (quoteForm) {
  quoteForm.addEventListener("submit", async e => {
    e.preventDefault();
    const status = $("#qfStatus");
    const submitBtn = $("#qfSubmit");
    const name = $("#qfName").value.trim();
    const email = $("#qfEmail").value.trim();
    const business = $("#qfBiz").value.trim();
    const service = $("#qfService").value;
    const message = $("#qfMsg").value.trim();

    if (WEB3FORMS_KEY) {
      submitBtn.disabled = true;
      submitBtn.textContent = t("fSending");
      status.textContent = "";
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `New Quote Request (${service}) — ${name}`,
            from_name: name,
            email,
            business,
            service,
            message
          })
        });
        const data = await res.json();
        if (data.success) {
          status.textContent = t("fSent");
          status.className = "qf-status ok";
          quoteForm.reset();
        } else {
          throw new Error("Form error");
        }
      } catch {
        status.textContent = t("fError");
        status.className = "qf-status err";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = t("fSubmit");
      }
      return;
    }

    const subject = encodeURIComponent(`Quote Request: ${service} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nBusiness: ${business || "-"}\nProject Type: ${service}\n\nDetails:\n${message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    status.textContent = t("fMailtoNote");
    status.className = "qf-status ok";
  });
}

const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });
$("#burger").addEventListener("click", () => { $("#burger").classList.toggle("open"); $("#navLinks").classList.toggle("open"); });
$$("#navLinks a").forEach(a => a.addEventListener("click", () => { $("#burger").classList.remove("open"); $("#navLinks").classList.remove("open"); }));

const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

setLang(lang);
$$(".reveal:not(.in)").forEach(el => io.observe(el));

if (location.hash.startsWith("#preview-")) {
  const pid = location.hash.replace("#preview-", "");
  setTimeout(() => openModal(pid), 400);
}

// ===== Kinetic Interactive Effects (3D tilt, cursor spotlight, magnetic buttons) =====
if (matchMedia("(pointer: fine)").matches) {
  // 1. Cursor spotlight + subtle 3D tilt on project & service cards
  document.addEventListener("mousemove", e => {
    const card = e.target.closest(".card, .svc");
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    card.style.setProperty("--mx", x + "px");
    card.style.setProperty("--my", y + "px");
    if (card.classList.contains("card")) {
      const rx = ((y / r.height) - 0.5) * -5;
      const ry = ((x / r.width) - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
    }
  });
  document.addEventListener("mouseout", e => {
    const card = e.target.closest(".card");
    if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
  });

  // 2. Magnetic pull on primary CTA buttons
  $$(".btn-gold, .btn-live").forEach(btn => {
    btn.classList.add("magnetic");
    btn.addEventListener("mousemove", e => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.22;
      const dy = (e.clientY - r.top - r.height / 2) * 0.22;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
  });
}

// ===== Interactive 3D Draggable Showcase Carousel (Tidal / Collect style) =====
const STAGE_IDS = ["vibella", "santa-emilia", "pulsebook", "greenline", "kota", "carwash"];
const stageItems = STAGE_IDS.map(id => PROJECTS.find(p => p.id === id)).filter(Boolean);
const stageTrack = $("#stageTrack");
const stageVp = $("#stageViewport");
let stageIdx = 0;
let stageDragX = 0;
let stageAuto = true;
let stageTimer = null;

function buildStageCards() {
  if (!stageTrack || !stageItems.length) return;
  stageTrack.innerHTML = stageItems.map((p, i) => {
    const L = p[lang];
    const src = p.customImg || `assets/web/${p.img}.webp`;
    return `
    <div class="stage-card" data-sidx="${i}">
      <div class="mock-bar"><i></i><i></i><i></i><span>${esc(L.mock)}</span></div>
      <img class="stage-card-img" src="${src}" alt="${esc(p.title)}" draggable="false">
    </div>`;
  }).join("");
}

function layoutStage(dragPx = 0) {
  if (!stageTrack) return;
  const n = stageItems.length;
  const shift = dragPx / 280;
  $$(".stage-card", stageTrack).forEach((card, i) => {
    let off = i - stageIdx;
    if (off > n / 2) off -= n;
    if (off < -n / 2) off += n;
    const d = off + shift;
    const abs = Math.abs(d);
    const tx = d * 56;
    const tz = -abs * 185;
    const ry = Math.max(-34, Math.min(34, -d * 24));
    const sc = Math.max(0.68, 1 - abs * 0.16);
    const op = abs > 2.3 ? 0 : Math.max(0.22, 1 - abs * 0.36);
    card.style.transform = `translate(-50%, -50%) translateX(${tx}%) translateZ(${tz}px) rotateY(${ry}deg) scale(${sc})`;
    card.style.opacity = op;
    card.style.zIndex = String(20 - Math.round(abs * 4));
    card.style.filter = abs < 0.35 ? "none" : `brightness(${Math.max(0.45, 1 - abs * 0.25)})`;
    card.classList.toggle("is-active", i === stageIdx);
  });
}

let stageTextTimer = null;
function updateStageCopy(animate = true) {
  const p = stageItems[stageIdx];
  const L = p[lang];
  const meta = $(".stage3d-meta");
  const acts = $("#stageActions");
  const apply = () => {
    const badge = $("#stageBadge");
    if (badge) {
      badge.className = "pill" + (p.live ? " is-live" : "");
      badge.innerHTML = (p.live ? '<i class="live-dot"></i>' : '') + esc(L.badge);
    }
    const idxEl = $("#stageIdx");
    if (idxEl) idxEl.textContent = `${String(stageIdx + 1).padStart(2, "0")} / ${String(stageItems.length).padStart(2, "0")}`;
    const titleEl = $("#stageTitle");
    if (titleEl) titleEl.textContent = p.title;
    const descEl = $("#stageDesc");
    if (descEl) descEl.textContent = L.desc;
    if (acts) {
      const extBtn = p.url
        ? `<a href="${esc(p.url)}" target="_blank" rel="noopener" class="btn ${p.live ? "btn-live" : "btn-gold"}">${p.live ? t("visitLive") : t("openDemo")}</a>`
        : "";
      acts.innerHTML = `${extBtn}<button class="btn btn-ghost-light" data-open="${p.id}">${t("viewDesign")} ↗</button>`;
    }
    meta?.classList.remove("switching");
    acts?.classList.remove("switching");
  };
  if (!animate || !meta) { apply(); return; }
  clearTimeout(stageTextTimer);
  meta.classList.add("switching");
  acts?.classList.add("switching");
  stageTextTimer = setTimeout(apply, 190);
}

function renderStage3D(animateText = false) {
  if (!stageTrack || !stageItems.length) return;
  if (!stageTrack.children.length) buildStageCards();
  else {
    $$(".stage-card .mock-bar span", stageTrack).forEach((sp, i) => {
      if (stageItems[i]) sp.textContent = stageItems[i][lang].mock;
    });
  }
  updateStageCopy(animateText);
  layoutStage(0);
}

function goStage(next) {
  const n = stageItems.length;
  stageIdx = (next + n) % n;
  renderStage3D(true);
}

function startStageAuto() {
  clearInterval(stageTimer);
  if (stageAuto) stageTimer = setInterval(() => goStage(stageIdx + 1), 4800);
}

if (stageVp && stageItems.length) {
  window.__stageReady = true;
  renderStage3D();
  startStageAuto();

  $("#stagePrev")?.addEventListener("click", () => { goStage(stageIdx - 1); startStageAuto(); });
  $("#stageNext")?.addEventListener("click", () => { goStage(stageIdx + 1); startStageAuto(); });
  const playBtn = $("#stagePlay");
  playBtn?.addEventListener("click", () => {
    stageAuto = !stageAuto;
    playBtn.textContent = stageAuto ? "❚❚" : "▶";
    startStageAuto();
  });

  // Pointer drag / touch swipe
  let down = false, startX = 0, moved = false;
  stageVp.addEventListener("pointerdown", e => {
    down = true; moved = false; startX = e.clientX; stageDragX = 0;
    stageVp.classList.add("dragging");
    clearInterval(stageTimer);
  });
  addEventListener("pointermove", e => {
    if (!down) return;
    stageDragX = e.clientX - startX;
    if (Math.abs(stageDragX) > 6) moved = true;
    layoutStage(stageDragX);
  });
  addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    stageVp.classList.remove("dragging");
    if (stageDragX < -55) goStage(stageIdx + 1);
    else if (stageDragX > 55) goStage(stageIdx - 1);
    else layoutStage(0);
    stageDragX = 0;
    startStageAuto();
  });

  stageTrack.addEventListener("click", e => {
    if (moved) return;
    const card = e.target.closest(".stage-card");
    if (!card) return;
    const idx = Number(card.dataset.sidx);
    if (idx === stageIdx) openModal(stageItems[idx].id);
    else { goStage(idx); startStageAuto(); }
  });

  stageVp.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { goStage(stageIdx - 1); startStageAuto(); }
    if (e.key === "ArrowRight") { goStage(stageIdx + 1); startStageAuto(); }
  });
}

// ===== SOLSTICE RING — GSAP 8-Panel 3D Hero Carousel =====
(function initSolsticeRing() {
  const ring = $("#solsticeRing");
  if (!ring || typeof gsap === "undefined") return;
  const panels = $$(".sr-panel", ring);
  if (panels.length !== 8) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const state = { s: 0, zf: 0 };
  let targetS = 0;
  let W = ring.clientWidth || 560;
  let H = ring.clientHeight || 480;
  let U = Math.min(W, 1.35 * H);

  function renderRing() {
    const { s, zf } = state;
    const isMob = W < 500;
    const hBase = Math.max(isMob ? 0.56 * U : 0.46 * U, isMob ? 0.58 * H : 0.48 * H);
    const wBase = (isMob ? 0.50 : 0.36) * U;
    const spread = (isMob ? 0.54 : 0.49) * U;
    for (let i = 0; i < 8; i++) {
      const a = ((i - s) * 2 * Math.PI) / 8;
      const n = Math.cos(a);
      const sinA = Math.sin(a);
      const f = i === 3 ? zf : 0;
      const w = wBase + (W - wBase) * f;
      const h = hBase + (H - hBase) * f;
      const tx = spread * sinA;
      const ty = 0.072 * U * (n - 1) * (1 - f);
      const tz = 0.49 * U * (n - 1);
      const ry = 0.86 * sinA;
      const op = Math.min(1, Math.max(0, (n + 0.1) * 3));
      const br = 0.52 + 0.48 * Math.max(0, n);
      const el = panels[i];
      el.style.width = w.toFixed(2) + "px";
      el.style.height = h.toFixed(2) + "px";
      el.style.marginLeft = (-w / 2).toFixed(2) + "px";
      el.style.marginTop = (-h / 2).toFixed(2) + "px";
      el.style.transform = `perspective(${(1.17 * U).toFixed(1)}px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(4)}rad)`;
      el.style.zIndex = String(Math.round(1000 + 900 * n));
      el.style.opacity = op.toFixed(3);
      el.style.filter = `brightness(${br.toFixed(3)})`;
      el.style.borderRadius = (12 * (1 - f)).toFixed(1) + "px";
    }
  }

  function updateSize() {
    W = ring.clientWidth || 560;
    H = ring.clientHeight || 480;
    U = Math.min(W, 1.35 * H);
    renderRing();
  }

  // Smooth continuous 14s looping rotation with gentle Vibella showcase expansion (no dead static pauses)
  const tl = gsap.timeline({ repeat: -1, paused: reduced, onUpdate: renderRing });
  tl.to(state, { s: 3, duration: 4.2, ease: "sine.inOut" }, 0)
    .to(state, { zf: 1, duration: 1.0, ease: "power3.inOut" }, 4.25)
    .to(state, { zf: 0, duration: 1.0, ease: "power3.inOut" }, 5.65)
    .to(state, { s: 8, duration: 7.2, ease: "none" }, 6.7);

  let manualTween = null;
  let resumeTimer = null;
  function pauseAuto() {
    if (!tl.paused()) tl.pause();
    clearTimeout(resumeTimer);
  }
  function scheduleResume() {
    if (reduced) return;
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      if (manualTween) { manualTween.kill(); manualTween = null; }
      state.s = ((state.s % 8) + 8) % 8;
      state.zf = 0;
      const prog = state.s / 8;
      tl.progress(prog).play();
    }, 3200);
  }
  function goToTarget(delta) {
    pauseAuto();
    targetS = (manualTween ? targetS : state.s) + delta;
    if (reduced) {
      state.s = targetS;
      state.zf = 0;
      renderRing();
      return;
    }
    if (manualTween) manualTween.kill();
    manualTween = gsap.to(state, {
      s: targetS,
      zf: 0,
      duration: 0.32,
      ease: "power3.inOut",
      onUpdate: renderRing,
      onComplete: () => { manualTween = null; }
    });
    scheduleResume();
  }

  // Pointer drag manipulation + tap/click to open full project preview
  let dragging = false, moved = false, startX = 0, startY = 0, lastX = 0, lastY = 0;
  const onPointerDown = e => {
    dragging = true;
    moved = false;
    startX = lastX = e.clientX;
    startY = lastY = e.clientY;
    targetS = state.s;
    ring.classList.add("dragging");
    pauseAuto();
  };
  const onPointerMove = e => {
    if (!dragging) return;
    if (Math.abs(e.clientX - startX) > 6 || Math.abs(e.clientY - startY) > 6) moved = true;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    if (moved) goToTarget((dy - dx) / 300);
  };
  const onPointerUp = e => {
    if (!dragging) return;
    dragging = false;
    ring.classList.remove("dragging");
    if (!moved) {
      const panel = e.target.closest(".sr-panel");
      if (panel?.dataset.pid) openModal(panel.dataset.pid);
    }
    scheduleResume();
  };

  // Wheel manipulation (scoped only when focused inside ring so page scroll stays normal)
  const onWheel = e => {
    if (document.activeElement !== ring) return;
    e.preventDefault();
    goToTarget(e.deltaY / 370);
  };

  // Keyboard controls scoped to focused ring
  const onKeyDown = e => {
    if (e.key === "ArrowRight") { e.preventDefault(); goToTarget(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); goToTarget(-1); }
    else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (tl.paused()) {
        if (manualTween) { manualTween.kill(); manualTween = null; }
        state.s = ((state.s % 8) + 8) % 8;
        tl.play();
      } else {
        tl.pause();
      }
    }
  };

  ring.addEventListener("pointerdown", onPointerDown);
  ring.addEventListener("pointermove", onPointerMove);
  ring.addEventListener("pointerup", onPointerUp);
  ring.addEventListener("pointercancel", onPointerUp);
  ring.addEventListener("wheel", onWheel, { passive: false });
  ring.addEventListener("keydown", onKeyDown);

  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateSize) : null;
  ro?.observe(ring);
  addEventListener("resize", updateSize);
  updateSize();

  window.addEventListener("pagehide", () => {
    tl.kill();
    manualTween?.kill();
    ro?.disconnect();
    removeEventListener("resize", updateSize);
  });
})();
