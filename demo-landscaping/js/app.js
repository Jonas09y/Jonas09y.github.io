/* ==========================================================
   Greenline Grounds — Interactive Demo Logic (EN / ES)
   ========================================================== */

const CFG = window.SITE_CONFIG;
let lang = "en";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const I18N = {
  en: {
    demoBarText: "Interactive Home Services Demo · Built by Jonas Builds",
    demoBarCta: "Want this for your business? →",
    navServices: "Services", navTransform: "Before & After", navReviews: "Reviews", navAreas: "Service Areas", navCta: "Free Estimate",
    heroT1: "Lawns & properties that look", heroT2: "effortlessly sharp", heroT3: "every week.",
    heroLead: "Dependable weekly lawn care, seasonal cleanups, mulch installation, and custom stonework for homeowners across Fairfield County. Same-day estimates, zero guesswork.",
    heroBtn1: "Get a Free Estimate",
    proof1: `Google Rating (${CFG.brand.googleReviews} reviews)`,
    proof2: "Years Local Experience", proof3: "Fast Estimate Turnaround",
    floatQuote: '"Punctual every week and our yard has never looked cleaner."',
    ts1: "Same-Day Quotes", ts2: "Consistent Weekly Day", ts3: "Bilingual Crew (EN / ES)", ts4: "100% Satisfaction Guarantee",
    svcEyebrow: "Our Services", svcTitle: "Complete property care, all four seasons",
    svcDesc: "From reliable weekly mowing to full yard makeovers—clear scope, neat finishes, and zero mess left behind.",
    svcCta: "Request estimate →",
    baEyebrow: "Real Results", baTitle: "See the difference in a single visit",
    baDesc: "Drag the slider left or right to compare an overgrown property before and after our cleanup, fresh edging, dark hardwood mulch, and precision mowing.",
    baL1: "Crisp hand-cut bed edges & weed barrier prep",
    baL2: "Fresh dark mulch & architectural shrub shaping",
    baL3: "Striped finish mowing & complete debris haul-away",
    baCta: "Request This Transformation", tagBefore: "BEFORE", tagAfter: "AFTER",
    revEyebrow: "Client Reviews", revTitle: "Trusted by local homeowners",
    revDesc: `Rated ${CFG.brand.googleRating}/5 on Google for punctuality, clean finishes, and straightforward communication.`,
    areaEyebrow: "Local Coverage", areaTitle: `Proudly serving ${CFG.brand.region}`,
    areaDesc: "Our crews run dedicated weekly routes across these towns. Not sure if you're in our route? Send your ZIP code below.",
    estEyebrow: "Free Estimate", estTitle: "Get your custom quote in under 24 hours",
    estDesc: "Pick the services you need and your property size. We'll follow up by text or call with a clear, no-obligation price.",
    estHoursLabel: "Hours:", estPhoneLabel: "Call / Text:",
    fName: "Full Name", fNamePh: "John Smith",
    fPhone: "Phone / SMS",
    fCity: "Town or ZIP Code", fCityPh: "Norwalk, 06850",
    fSize: "Property Size",
    sz1: "Small (< 1/4 acre)", sz2: "Medium (1/4 – 1/2 acre)", sz3: "Large (1/2 – 1 acre)", sz4: "Estate / Commercial (1+ acre)",
    fService: "Primary Service Needed",
    sv1: "Weekly Lawn Maintenance", sv2: "Spring / Fall Cleanup", sv3: "Mulch, Edging & Planting",
    sv4: "Patios, Walkways & Stonework", sv5: "Shrub & Hedge Shaping", sv6: "Commercial / HOA Grounds",
    fNotes: "Project Notes (Optional)", fNotesPh: "Tell us about your lawn, gated access, or preferred days...",
    fSubmit: "Request My Free Estimate",
    fSuccess: "Demo estimate received! On a live client site, this sends straight to your phone/email in seconds.",
    footerSub: 'Interactive template demo built by <a href="../index.html">Jonas Builds</a> — customizable in minutes for any local service business.',
    footerCta: "Get a site like this →",
    callPrefix: "Call "
  },
  es: {
    demoBarText: "Demo Interactivo para Servicios Locales · Creado por Jonas Builds",
    demoBarCta: "¿Quieres esto para tu negocio? →",
    navServices: "Servicios", navTransform: "Antes y Después", navReviews: "Reseñas", navAreas: "Zonas", navCta: "Cotizar Gratis",
    heroT1: "Jardines y propiedades con acabado", heroT2: "impecable", heroT3: "cada semana.",
    heroLead: "Mantenimiento semanal puntual, limpiezas de temporada, instalación de mulch y trabajos en piedra para hogares en Fairfield County. Cotizaciones el mismo día y sin sorpresas.",
    heroBtn1: "Pedir Cotización Gratis",
    proof1: `Calificación Google (${CFG.brand.googleReviews} reseñas)`,
    proof2: "Años de Experiencia Local", proof3: "Respuesta Rápida",
    floatQuote: '"Puntuales cada semana y nuestro jardín nunca se había visto tan limpio."',
    ts1: "Cotización el Mismo Día", ts2: "Día Fijo Semanal", ts3: "Equipo Bilingüe (EN / ES)", ts4: "Satisfacción Garantizada",
    svcEyebrow: "Nuestros Servicios", svcTitle: "Cuidado completo en las cuatro estaciones",
    svcDesc: "Desde corte semanal hasta renovaciones completas de patio: alcance claro, bordes limpios y cero residuos.",
    svcCta: "Solicitar cotización →",
    baEyebrow: "Resultados Reales", baTitle: "Nota la diferencia en una sola visita",
    baDesc: "Desliza la barra hacia la izquierda o derecha para comparar una propiedad antes y después de nuestra limpieza, perfilado, mulch fresco y corte de precisión.",
    baL1: "Bordes definidos a mano y control de maleza",
    baL2: "Mulch oscuro premium y poda limpia de arbustos",
    baL3: "Corte con acabado profesional y retiro total de basura",
    baCta: "Cotizar Esta Transformación", tagBefore: "ANTES", tagAfter: "DESPUÉS",
    revEyebrow: "Reseñas de Clientes", revTitle: "La confianza de propietarios locales",
    revDesc: `Calificados ${CFG.brand.googleRating}/5 en Google por puntualidad, acabados limpios y trato directo.`,
    areaEyebrow: "Cobertura Local", areaTitle: `Atendiendo ${CFG.brand.region}`,
    areaDesc: "Nuestras cuadrillas recorren rutas semanales fijas en estas ciudades. ¿No estás seguro si cubrimos tu zona? Envía tu código postal abajo.",
    estEyebrow: "Cotización Gratis", estTitle: "Recibe tu precio en menos de 24 horas",
    estDesc: "Elige el servicio y tamaño de tu propiedad. Te contactamos por mensaje o llamada con un presupuesto claro y sin compromiso.",
    estHoursLabel: "Horario:", estPhoneLabel: "Llamar / SMS:",
    fName: "Nombre completo", fNamePh: "Carlos Ramírez",
    fPhone: "Teléfono / SMS",
    fCity: "Ciudad o Código Postal", fCityPh: "Norwalk, 06850",
    fSize: "Tamaño de propiedad",
    sz1: "Pequeña (< 1/4 acre)", sz2: "Mediana (1/4 – 1/2 acre)", sz3: "Grande (1/2 – 1 acre)", sz4: "Comercial / Finca (1+ acre)",
    fService: "Servicio principal",
    sv1: "Mantenimiento Semanal de Césped", sv2: "Limpieza de Primavera / Otoño", sv3: "Mulch, Bordes y Plantación",
    sv4: "Patios, Caminos y Piedra", sv5: "Poda de Setos y Arbustos", sv6: "Propiedades Comerciales / HOA",
    fNotes: "Detalles adicionales (Opcional)", fNotesPh: "Cuéntanos sobre tu jardín, portón o días preferidos...",
    fSubmit: "Solicitar Cotización Gratis",
    fSuccess: "¡Cotización demo registrada! En tu sitio real, esto llega al instante a tu teléfono y correo.",
    footerSub: 'Plantilla interactiva creada por <a href="../index.html">Jonas Builds</a> — personalizable en minutos para cualquier negocio de servicios locales.',
    footerCta: "Quiero una web así →",
    callPrefix: "Llamar "
  }
};

function applyBrand() {
  const b = CFG.brand;
  document.title = `${b.fullName} | ${b.region}`;
  $("#brandLogo").innerHTML = `${b.name}<span>${b.suffix}</span>`;
  $("#footerBrand").innerHTML = `${b.name}<span>${b.suffix}</span>`;
  $("#navPhone").textContent = b.phoneDisplay;
  $("#navPhone").href = `tel:${b.phoneHref}`;
  $("#heroPhoneBtn").href = `tel:${b.phoneHref}`;
  $("#estPhone").textContent = b.phoneDisplay;
  $("#estPhone").href = `tel:${b.phoneHref}`;
  $("#statRating").textContent = b.googleRating;
  $("#statYears").textContent = b.yearsInBusiness;
  $("#areaPills").innerHTML = CFG.serviceAreas.map(c => `<span>📍 ${c}</span>`).join("");
}

function renderDynamic() {
  $("#licenseBadge").textContent = CFG.brand.licenseBadge[lang];
  $("#estHours").textContent = CFG.hours[lang];
  $("#heroPhoneText").textContent = `${I18N[lang].callPrefix}${CFG.brand.phoneDisplay}`;

  $("#svcGrid").innerHTML = CFG.services.map(s => {
    const L = s[lang];
    return `
      <article class="svc-card">
        <div class="svc-top">
          <div class="svc-icon">${s.icon}</div>
          <span class="svc-tag">${L.tag}</span>
        </div>
        <h3>${L.title}</h3>
        <p>${L.desc}</p>
        <a href="#estimate" class="svc-link" data-pick-svc="${L.title}">${I18N[lang].svcCta}</a>
      </article>
    `;
  }).join("");

  $("#revGrid").innerHTML = CFG.reviews.map(r => `
    <article class="rev-card">
      <div>
        <div class="rev-stars">${"★".repeat(r.rating)}</div>
        <p>"${r[lang]}"</p>
      </div>
      <div class="rev-author">
        <strong>${r.name}</strong>
        <span>${r.location} · Google Review</span>
      </div>
    </article>
  `).join("");
}

function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  $$(".lang button").forEach(b => b.classList.toggle("active", b.dataset.lang === l));
  $$("[data-i18n]").forEach(el => {
    const val = I18N[l][el.dataset.i18n];
    if (!val) return;
    if (el.dataset.i18n === "footerSub") el.innerHTML = val;
    else el.textContent = val;
  });
  $$("[data-i18n-ph]").forEach(el => {
    const val = I18N[l][el.dataset.i18nPh];
    if (val) el.setAttribute("placeholder", val);
  });
  renderDynamic();
}

// Before / After Slider
const baWrap = $("#baWrap");
const baBefore = $("#baBefore");
const baHandle = $("#baHandle");
let dragging = false;

function setSlider(pct) {
  const clamped = Math.max(4, Math.min(96, pct));
  baBefore.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
  baHandle.style.left = `${clamped}%`;
  baHandle.setAttribute("aria-valuenow", Math.round(clamped));
}
function updateFromClientX(clientX) {
  const rect = baWrap.getBoundingClientRect();
  setSlider(((clientX - rect.left) / rect.width) * 100);
}
baWrap.addEventListener("pointerdown", e => { dragging = true; baWrap.setPointerCapture(e.pointerId); updateFromClientX(e.clientX); });
baWrap.addEventListener("pointermove", e => { if (dragging) updateFromClientX(e.clientX); });
baWrap.addEventListener("pointerup", () => { dragging = false; });
baHandle.addEventListener("keydown", e => {
  const cur = Number(baHandle.getAttribute("aria-valuenow")) || 50;
  if (e.key === "ArrowLeft") setSlider(cur - 5);
  if (e.key === "ArrowRight") setSlider(cur + 5);
});

// Estimate form
$("#estForm").addEventListener("submit", e => {
  e.preventDefault();
  $("#efStatus").textContent = I18N[lang].fSuccess;
  e.target.reset();
});

// Language & nav
$$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
$("#burger").addEventListener("click", () => { $("#burger").classList.toggle("open"); $("#navLinks").classList.toggle("open"); });
$$("#navLinks a").forEach(a => a.addEventListener("click", () => { $("#burger").classList.remove("open"); $("#navLinks").classList.remove("open"); }));

applyBrand();
setLang("en");
