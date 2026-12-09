// ===== Nav & Progress Bar =====
const nav = document.getElementById('nav');
const progress = document.getElementById('progress');
addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 40);
  if (progress) {
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
  }
}, { passive: true });
document.getElementById('burger').addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// ===== Reveal on scroll =====
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 0.08 + 's'; io.observe(el); });

// ===== Before / After (hover + drag + touch) =====
const ba = document.getElementById('ba');
if (ba) {
  let dragging = false;
  const setPos = clientX => {
    const r = ba.getBoundingClientRect();
    const p = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
    ba.style.setProperty('--pos', p + '%');
    ba.classList.add('touched');
  };
  ba.addEventListener('mousemove', e => { ba.classList.remove('animating'); setPos(e.clientX); });
  ba.addEventListener('mouseleave', () => { ba.classList.add('animating'); ba.style.setProperty('--pos', '50%'); });
  ba.addEventListener('touchstart', e => { dragging = true; ba.classList.remove('animating'); setPos(e.touches[0].clientX); }, { passive: true });
  ba.addEventListener('touchmove', e => { if (dragging) setPos(e.touches[0].clientX); }, { passive: true });
  ba.addEventListener('touchend', () => { dragging = false; });

  // Intro animation: sweep once when it scrolls into view
  const intro = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    intro.disconnect();
    ba.classList.add('animating');
    const seq = ['85%', '15%', '50%'];
    seq.forEach((v, i) => setTimeout(() => { if (!ba.classList.contains('touched')) ba.style.setProperty('--pos', v); }, 500 + i * 750));
  }, { threshold: 0.6 });
  intro.observe(ba);
}

// ===== Before / After Case Switcher (treatment tabs + arrows) =====
const IMG = 'assets/img/';
const TOX_ES_DESC = 'Aplicación precisa de neurotoxina que relaja los músculos para una piel lisa y descansada — conservando tu expresión natural.';
const TOX_EN_DESC = 'Precision neurotoxin placement relaxes overactive muscles for a smooth, rested appearance — while preserving your natural expression.';
const CELL_EN = {
  title: 'Cellenis Derma PRP',
  desc: 'A natural treatment made from your own plasma that restores volume, softens fine lines and brings back a healthy, radiant glow.',
  p1: 'Made from your own plasma', p2: 'Softer lines & renewed volume', p3: 'Natural, long-lasting radiance'
};
const CELL_ES = {
  title: 'Cellenis Derma PRP',
  desc: 'Un tratamiento natural hecho con tu propio plasma que restaura volumen, suaviza líneas finas y devuelve un brillo saludable y radiante.',
  p1: 'Hecho con tu propio plasma', p2: 'Líneas suavizadas y volumen renovado', p3: 'Luminosidad natural y duradera'
};
const CASES = {
  tox: [
    { before: IMG + 'ba_botox_before.jpg', after: IMG + 'ba_botox_after.jpg', ratio: '404 / 195',
      en: { tag: 'Forehead & expression lines', title: 'Forehead Neurotoxin', desc: TOX_EN_DESC, p1: 'Visibly smoother forehead lines', p2: 'Natural, refreshed expression', p3: 'Full results in 2 weeks' },
      es: { tag: 'Frente y líneas de expresión', title: 'Neurotoxina en Frente', desc: TOX_ES_DESC, p1: 'Líneas de la frente visiblemente más suaves', p2: 'Expresión natural y descansada', p3: 'Resultados completos en 2 semanas' } },
    { before: IMG + 'ba_glabella_before.jpg', after: IMG + 'ba_glabella_after.jpg', ratio: '480 / 312',
      en: { tag: 'Frown lines (11s)', title: 'Glabella Neurotoxin', desc: TOX_EN_DESC, p1: 'Softened 11 lines between the brows', p2: 'A relaxed, approachable look', p3: 'Full results in 2 weeks' },
      es: { tag: 'Entrecejo (líneas 11)', title: 'Neurotoxina en Entrecejo', desc: TOX_ES_DESC, p1: 'Líneas 11 del entrecejo suavizadas', p2: 'Mirada relajada y natural', p3: 'Resultados completos en 2 semanas' } },
    { before: IMG + 'ba_forehead_before.jpg', after: IMG + 'ba_forehead_after.jpg', ratio: '465 / 350',
      en: { tag: 'Deep forehead lines', title: 'Forehead Neurotoxin', desc: TOX_EN_DESC, p1: 'Deep horizontal lines smoothed', p2: 'Natural brow movement kept', p3: 'Full results in 2 weeks' },
      es: { tag: 'Líneas profundas de frente', title: 'Neurotoxina en Frente', desc: TOX_ES_DESC, p1: 'Líneas horizontales profundas suavizadas', p2: 'Movimiento natural de cejas', p3: 'Resultados completos en 2 semanas' } }
  ],
  cellenis: [1, 2, 3, 4].map((n, i) => ({
    before: IMG + 'ba_cellenis' + n + '_before.jpg', after: IMG + 'ba_cellenis' + n + '_after.jpg', ratio: '440 / 560',
    en: Object.assign({ tag: ['Under-eye & midface', 'Crow\'s feet & texture', 'Cheeks & eye area', 'Full-face rejuvenation'][i] }, CELL_EN),
    es: Object.assign({ tag: ['Ojeras y tercio medio', 'Patas de gallo y textura', 'Pómulos y contorno de ojos', 'Rejuvenecimiento facial completo'][i] }, CELL_ES)
  })),
  lips: [
    { before: IMG + 'ba_lips2_before.jpg', after: IMG + 'ba_lips2_after.jpg', ratio: '590 / 262',
      en: { tag: 'Volume & definition', title: 'Lip Filler', desc: 'Subtle, balanced enhancement that restores lost volume, hydrates and defines the lip border — never overdone.', p1: 'Natural, balanced volume', p2: 'Smoother, hydrated texture', p3: 'Defined lip border' },
      es: { tag: 'Volumen y definición', title: 'Relleno de Labios', desc: 'Un realce sutil y armonioso que recupera volumen, hidrata y define el contorno de los labios — sin exagerar.', p1: 'Volumen natural y armonioso', p2: 'Textura más suave e hidratada', p3: 'Contorno definido' } }
  ],
  acne: [
    { before: IMG + 'ba_acne_before.png', after: IMG + 'ba_acne_after.png', ratio: '584 / 216',
      en: { tag: 'Acne scars & texture', title: 'Microneedling', desc: 'A collagen-stimulating treatment that visibly softens acne scars, refines pores and evens out skin texture — with minimal downtime.', p1: 'Smoother texture', p2: 'Reduced scarring', p3: 'Brighter, even tone' },
      es: { tag: 'Cicatrices de acné y textura', title: 'Microneedling', desc: 'Tratamiento que estimula el colágeno para suavizar visiblemente las cicatrices de acné, refinar los poros y mejorar la textura de la piel — con mínima recuperación.', p1: 'Textura más suave', p2: 'Menos cicatrices', p3: 'Tono más uniforme y luminoso' } }
  ]
};
let activeCase = 'tox';
let activeIdx = 0;
const baNav = document.getElementById('baNav');
const baCount = document.getElementById('baCount');
function renderCase(key, idx = 0) {
  const list = CASES[key];
  if (!list || !ba) return;
  activeCase = key;
  activeIdx = (idx + list.length) % list.length;
  const c = list[activeIdx];
  document.getElementById('baBefore').src = c.before;
  document.getElementById('baAfter').src = c.after;
  ba.style.aspectRatio = c.ratio;
  const [w, h] = c.ratio.split('/').map(Number);
  ba.style.maxWidth = w / h < 1 ? Math.round(520 * w / h) + 'px' : '';
  const copy = c[lang] || c.en;
  document.getElementById('baTag').textContent = copy.tag;
  document.getElementById('baTitle').textContent = copy.title;
  document.getElementById('baDesc').textContent = copy.desc;
  document.getElementById('baP1').textContent = copy.p1;
  document.getElementById('baP2').textContent = copy.p2;
  document.getElementById('baP3').textContent = copy.p3;
  if (baNav) {
    baNav.classList.toggle('single', list.length < 2);
    baCount.textContent = (activeIdx + 1) + ' / ' + list.length;
  }
  document.querySelectorAll('.ba-tab').forEach(b => b.classList.toggle('active', b.dataset.case === key));
  ba.classList.add('animating');
  ba.style.setProperty('--pos', '50%');
}
document.querySelectorAll('.ba-tab').forEach(btn => btn.addEventListener('click', () => renderCase(btn.dataset.case, 0)));
if (baNav) {
  ['mousemove', 'touchstart', 'touchmove'].forEach(ev => baNav.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
  document.getElementById('baPrev').addEventListener('click', () => renderCase(activeCase, activeIdx - 1));
  document.getElementById('baNext').addEventListener('click', () => renderCase(activeCase, activeIdx + 1));
}

// ===== i18n (EN / ES) =====
const ES = {
  'nav.results': 'Resultados', 'nav.services': 'Tratamientos', 'nav.about': 'Nosotros', 'nav.visit': 'Visítanos', 'nav.shop': 'Tienda',
  'shop.eyebrow': 'Skincare y Opciones de Pago', 'shop.title': 'Continúa tu glow <em>en casa</em>',
  'shop.revTag': 'Skincare de grado médico',
  'shop.revDesc': 'Productos profesionales recomendados por Gabriela para mantener y potenciar los resultados de tu tratamiento — desde sérums iluminadores hasta cuidado de ojos y labios.',
  'shop.revOffer': '20% OFF al comprar 3 o más productos', 'shop.revCta': 'Comprar Revision Skincare',
  'shop.cherryTag': 'Financiamiento flexible', 'shop.cherryTitle': 'Paga a plazos <em>con Cherry</em>',
  'shop.cherryDesc': 'Hazte tu tratamiento hoy y divide el costo en cómodos pagos mensuales. Revisar tus opciones toma solo un minuto y no afecta tu puntaje de crédito.',
  'shop.c1': 'Aprobación rápida en minutos', 'shop.c2': 'Planes mensuales flexibles', 'shop.c3': 'Úsalo para tus tratamientos',
  'shop.cherryCta': 'Aplicar con Cherry',
  'cta.book': 'Reservar', 'cta.consult': 'Agenda tu Consulta', 'cta.results': 'Ver Resultados Reales',
  'cta.thisTreatment': 'Quiero este resultado', 'cta.bookOnline': 'Reservar en Línea', 'cta.text': 'Enviar Mensaje',
  'hero.eyebrow': 'Medicina Estética · South Norwalk, CT',
  'hero.title': 'Realza tu belleza,<br><em>sin cambiar quién eres.</em>',
  'hero.lead': 'Botox, rellenos y tratamientos avanzados de piel realizados por una inyectora certificada con formación médica — para resultados refinados y naturales.',
  'trust.pa': 'Physician Assistant', 'trust.years': 'Años en medicina', 'trust.lang': 'Hablamos Español',
  'hero.cardTag': 'Pacientes nuevos', 'hero.card': 'Consulta <strong>$75</strong> — se abona a tu tratamiento',
  'pil.t1': 'Inyectables y Tox', 'pil.s1': 'Botox · Xeomin · Relleno de Labios',
  'pil.t2': 'Renovación Facial', 'pil.s2': 'Microneedling · VI Peel',
  'pil.t3': 'Medicina Regenerativa', 'pil.s3': 'Cellenis Derma PRP · PRP Capilar',
  'pil.t4': 'Eventos Privados', 'pil.s4': 'Concierge Tox Parties',
  'results.eyebrow': 'Pacientes reales · Resultados reales',
  'results.title': 'Pasa el cursor sobre la foto para <em>ver la diferencia</em>',
  'ba.before': 'Antes', 'ba.after': 'Después', 'ba.hint': 'Pasa el cursor o desliza',
  'ba.tab1': 'Neurotoxinas', 'ba.tab2': 'Cellenis Derma PRP', 'ba.tab3': 'Relleno de Labios', 'ba.tab4': 'Microneedling',
  'ba.tag': 'Frente y líneas de expresión', 'ba.title': 'Neurotoxina en Frente (Botox)',
  'ba.desc': 'Aplicación precisa de neurotoxina que relaja los músculos de la frente para una piel lisa y descansada — conservando tu expresión natural.',
  'ba.p1': 'Líneas de la frente visiblemente más suaves', 'ba.p2': 'Expresión natural y descansada', 'ba.p3': 'Resultados completos en 2 semanas',
  'services.eyebrow': 'Tratamientos', 'services.title': 'Diseñados para tu rostro, <em>tus metas</em>',
  'services.sub': 'Cada plan empieza con una consulta personalizada.',
  'from': 'desde',
  'svc.tox': 'Líneas de la frente, entrecejo (11s), patas de gallo, lifting de cejas, lip flip, sonrisa gingival y líneas nasales.',
  'svc.lipT': 'Relleno de Labios', 'svc.lipB': 'Volumen · Definición · Armonía',
  'svc.lip': 'Labios sutiles y hermosos — ya sea que busques más volumen o recuperar el que se ha perdido.',
  'svc.mnB': 'Rostro · Cuello · PRP', 'svc.mn': 'Estimula colágeno y elastina para tratar cicatrices de acné, líneas finas y piel opaca. 3 sesiones: $1,300.',
  'svc.peelB': 'Rostro y Cuerpo · Todo tipo de piel', 'svc.peel': 'Peeling medio e indoloro para hiperpigmentación, melasma, manchas solares y cicatrices. 3 peelings: $875.',
  'svc.jawT': 'Perfilado de Mandíbula y Barbie Tox', 'svc.jawB': 'Maseteros · Trapecio',
  'svc.jaw': 'Un contorno facial más fino y un cuello estilizado — además de alivio para la tensión y migrañas.',
  'svc.prfB': 'Tu propia biología, elevada', 'svc.prf': 'Un relleno natural hecho de tu propio plasma para ojeras, pómulos, líneas de sonrisa y manos.',
  'svc.hairT': 'Restauración Capilar PRP', 'svc.hairB': 'Cuero cabelludo · Regenerativo',
  'svc.hair': 'Inyecciones de plasma rico en plaquetas que favorecen un cabello más grueso y sano en 3 sesiones mensuales.',
  'svc.dejB': 'Sin agujas · Mínima recuperación', 'svc.dej': 'Bioestimulador tópico que impulsa el colágeno para una piel más firme, suave y radiante. Apto para todo tono de piel.',
  'svc.more': 'También ofrecemos:', 'svc.m1': 'Hiperhidrosis (sudoración excesiva)', 'svc.m2': 'Disolución de rellenos', 'svc.m3': 'Inyecciones de B-12', 'svc.m4': 'Certificados de regalo desde $45',
  'party.eyebrow': 'Exclusivo de Vibella', 'party.title': 'Concierge <em>Tox Party</em>',
  'party.desc': 'Invita a tres o más amigas y disfruten de un precio especial por unidad. Gabriela va a tu casa o evento para una experiencia de belleza lujosa y sin complicaciones.',
  'party.cta': 'Llama para agendar tu fiesta',
  'about.eyebrow': 'Conoce a tu inyectora',
  'about.p1': 'Gabriela es una Physician Assistant dedicada con más de seis años de experiencia médica. Inició su carrera como Hospitalista, dominando el cuidado agudo, antes de pasar a la cirugía plástica y la estética — donde encontró su verdadera pasión.',
  'about.p2': 'Como inyectora certificada, está comprometida con resultados naturales y hermosos, capacitándose constantemente en las técnicas más recientes para que cada paciente reciba una atención precisa, personalizada y con calidez.',
  'about.quote': 'Un equilibrio perfecto entre ciencia, arte y rejuvenecimiento natural.',
  'about.card': 'Experiencia en hospitalización y cirugía plástica · Inyectora estética certificada',
  'about.b1': 'Formación médica', 'about.b2': 'Inyectora certificada', 'about.b3': 'Hablo Español',
  'steps.eyebrow': 'Tu experiencia', 'steps.title': 'Simple, segura y <em>personal</em>',
  'steps.s1t': 'Consulta', 'steps.s1': 'Hablamos de tus metas, tu anatomía y el plan ideal para ti.',
  'steps.s2t': 'Tratamiento', 'steps.s2': 'Realizado con productos premium en un ambiente privado y relajante.',
  'steps.s3t': 'Seguimiento a 2 semanas', 'steps.s3': 'Una revisión sin costo para fotos de antes y después y retoques.',
  'insta.title': 'Sigue el <em>glow</em>',
  'visit.eyebrow': 'Visítanos', 'visit.title': 'Tu glow empieza <em>aquí</em>',
  'visit.addr': 'Dirección', 'visit.phone': 'Teléfono', 'visit.hours': 'Horario', 'visit.hoursV': 'Solo con cita previa',
  'visit.directions': 'Abrir en Google Maps →'
};
const EN = {};
document.querySelectorAll('[data-i18n]').forEach(el => EN[el.dataset.i18n] = el.textContent);
document.querySelectorAll('[data-i18n-html]').forEach(el => EN[el.dataset.i18nHtml] = el.innerHTML);

let lang = 'en';
const langBtn = document.getElementById('langBtn');
function applyLang(l) {
  const dict = l === 'es' ? ES : EN;
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = dict[el.dataset.i18n]; if (v) el.textContent = v; });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { const v = dict[el.dataset.i18nHtml]; if (v) el.innerHTML = v; });
  document.documentElement.lang = l;
  langBtn.textContent = l === 'es' ? 'EN' : 'ES';
  lang = l;
  renderCase(activeCase, activeIdx);
}
langBtn.addEventListener('click', () => applyLang(lang === 'en' ? 'es' : 'en'));

// ===== Prototype Demo Links (no external redirects) =====
const demoToast = document.getElementById('demoToast');
let toastTimer;
document.querySelectorAll('[data-demo="1"]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    if (!demoToast) return;
    demoToast.textContent = lang === 'es'
      ? '✦ Prototipo de demostración — Los enlaces y reservas se activarán al publicar.'
      : '✦ Preview prototype — Booking & external links will be connected upon launch.';
    demoToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => demoToast.classList.remove('show'), 3000);
  });
});
