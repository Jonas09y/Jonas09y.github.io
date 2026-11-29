/* ============================================================================
   PulseBook Pro — Real-time Booking Portal + Admin CRM & Revenue Demo
   Supports Firebase Firestore live sync with automatic local sandbox fallback
   ============================================================================ */

const STORAGE_KEY = "jb_pulsebook_state_v1";
const TIME_SLOTS = ["09:00", "10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "18:30"];

function todayOffset(days = 0) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function getSeedState() {
  return {
    services: [
      { id: "svc_1", nameEs: "Consulta & Diagnóstico Express", nameEn: "Express Consultation & Assessment", price: 65, duration: 30, active: true },
      { id: "svc_2", nameEs: "Tratamiento Premium Integral", nameEn: "Signature Full Treatment", price: 185, duration: 60, active: true },
      { id: "svc_3", nameEs: "Paquete Renovación VIP", nameEn: "VIP Renewal Package", price: 320, duration: 90, active: true },
      { id: "svc_4", nameEs: "Mantenimiento Mensual", nameEn: "Monthly Maintenance Session", price: 110, duration: 45, active: true }
    ],
    bookings: [
      {
        id: "bk_1001", code: "PB-4821", clientName: "Valeria Morales", phone: "+504 9981-2240",
        serviceId: "svc_3", serviceEs: "Paquete Renovación VIP", serviceEn: "VIP Renewal Package",
        price: 320, date: todayOffset(0), time: "10:00", staff: "Dra. Camila Vega",
        notes: "Primera visita · pago con tarjeta", status: "completed", createdAt: new Date().toISOString()
      },
      {
        id: "bk_1002", code: "PB-4822", clientName: "Daniela Reyes", phone: "+1 305-555-0194",
        serviceId: "svc_2", serviceEs: "Tratamiento Premium Integral", serviceEn: "Signature Full Treatment",
        price: 185, date: todayOffset(0), time: "14:30", staff: "Dra. Camila Vega",
        notes: "Confirmar por WhatsApp antes", status: "pending", createdAt: new Date().toISOString()
      },
      {
        id: "bk_1003", code: "PB-4823", clientName: "Andrés Castillo", phone: "+34 612 345 678",
        serviceId: "svc_4", serviceEs: "Mantenimiento Mensual", serviceEn: "Monthly Maintenance Session",
        price: 110, date: todayOffset(0), time: "16:00", staff: "Carlos Méndez",
        notes: "Cliente recurrente", status: "confirmed", createdAt: new Date().toISOString()
      },
      {
        id: "bk_1004", code: "PB-4824", clientName: "Elena Navarro", phone: "+506 8842-1190",
        serviceId: "svc_2", serviceEs: "Tratamiento Premium Integral", serviceEn: "Signature Full Treatment",
        price: 185, date: todayOffset(-1), time: "11:30", staff: "Sofia Navarro",
        notes: "", status: "completed", createdAt: new Date().toISOString()
      },
      {
        id: "bk_1005", code: "PB-4825", clientName: "Valeria Morales", phone: "+504 9981-2240",
        serviceId: "svc_1", serviceEs: "Consulta & Diagnóstico Express", serviceEn: "Express Consultation & Assessment",
        price: 65, date: todayOffset(-3), time: "09:00", staff: "Dra. Camila Vega",
        notes: "Evaluación inicial", status: "completed", createdAt: new Date().toISOString()
      }
    ]
  };
}

const I18N = {
  es: {
    backLink: "← Portafolio",
    brandSub: "Booking Online + CRM & Caja",
    tabBooking: "Portal de Reservas",
    tabAdmin: "Panel Admin",
    dbCloud: "Firebase Cloud · En vivo",
    dbLocal: "DB Interactiva · Sandbox",
    heroTag: "● Demo Interactivo en Vivo · Base de Datos Real",
    heroTitle: "Agenda tu cita en menos de 30 segundos",
    heroDesc: "Prueba el sistema como cliente real: elige servicio, horario disponible y confirma. Tu reserva aparecerá al instante en el Panel Admin con recibo PDF.",
    hintTitle: "💡 Pruébalo ahora:",
    hintBody: "1. Crea una reserva aquí.\n2. Cambia arriba a \"Panel Admin\" para aprobarla, cobrarla y bajar el recibo PDF.",
    step1: "Paso 1 · Servicio",
    chooseSvc: "Elige el servicio",
    step2: "Paso 2 · Fecha y Horario",
    chooseTime: "Selecciona día y hora disponible",
    lblDate: "Fecha",
    lblStaff: "Especialista",
    lblSlot: "Horarios disponibles (los ocupados se bloquean automático)",
    step3: "Paso 3 · Tus Datos",
    yourInfo: "Confirmación de cita",
    lblName: "Nombre completo",
    lblPhone: "WhatsApp / Teléfono",
    lblNotes: "Notas adicionales (opcional)",
    lblTime: "Hora",
    sumSvc: "Servicio:",
    sumWhen: "Fecha y hora:",
    sumStaff: "Especialista:",
    sumTotal: "Total estimado:",
    btnConfirmBooking: "Confirmar Reserva ahora ✓",
    confTitle: "¡Reserva registrada!",
    confDesc: "Ya está guardada en la base de datos. Puedes abrir el Panel Admin arriba para gestionarla al instante.",
    btnPdf: "📄 Descargar Comprobante PDF",
    btnGoAdmin: "Ver en Panel Admin →",
    admTitle: "Panel de Administración & CRM",
    admSub: "Control de citas, clientes frecuentes, caja diaria y catálogo sincronizado con el portal público.",
    btnNewOrder: "+ Nueva Cita / Orden",
    btnReset: "↻ Restaurar Datos Demo",
    kpiRevLbl: "Ingresos Cobrados",
    kpiPendLbl: "Citas Pendientes",
    kpiPendSub: "Por confirmar o atender",
    kpiCompLbl: "Servicios Completados",
    kpiCliLbl: "Clientes en CRM",
    kpiCliSub: "Historial automático",
    admTabOrders: "📋 Agenda & Órdenes",
    admTabClients: "👥 Clientes (CRM)",
    admTabServices: "⚙️ Servicios & Gráficas",
    fltAll: "Todos",
    stPending: "Pendiente",
    stConfirmed: "Confirmada",
    stCompleted: "Completada",
    stCancelled: "Cancelada",
    thCode: "Código",
    thClient: "Cliente",
    thService: "Servicio",
    thDate: "Fecha / Hora",
    thAmount: "Monto",
    thStatus: "Estado",
    thActions: "Acciones",
    thPhone: "Teléfono / WhatsApp",
    thVisits: "Visitas",
    thLastSvc: "Último Servicio",
    thSpent: "Total Facturado",
    thContact: "Contacto",
    chartTitle: "Ingresos por Servicio (Tiempo Real)",
    svcMgrTitle: "Catálogo Vivo (se refleja en Portal)",
    btnAddSvc: "+ Agregar",
    ctaTitle: "¿Quieres un sistema así adaptado a tu clínica, taller, spa o negocio?",
    ctaSub: "Incluye reservas online, base de datos en la nube, recibos PDF, notificaciones a WhatsApp y dominio propio.",
    ctaBtn: "Cotizar sistema similar ↗",
    modalOrderTitle: "Registrar Cita / Orden Manual",
    btnSaveOrder: "Guardar en Base de Datos",
    searchPlaceholder: "Buscar cliente, teléfono o código...",
    newSvcPlaceholder: "Nuevo servicio (ej. Limpieza Facial)",
    minUnit: "min",
    occupied: "Ocupado",
    confirmAct: "Confirmar",
    completeAct: "Cobrar",
    cancelAct: "Cancelar",
    pdfBtnShort: "PDF",
    waAct: "WhatsApp",
    delAct: "Borrar",
    noResults: "No hay registros que coincidan con el filtro.",
    avgTicketPrefix: "Ticket prom.",
    completedSubPrefix: "citas cobradas",
    toastSaved: "Reserva guardada en base de datos",
    toastUpdated: "Estado actualizado en tiempo real",
    toastReset: "Datos de demostración restaurados",
    toastSvcAdded: "Servicio agregado al catálogo y portal",
    toastSvcDeleted: "Servicio eliminado",
    toastPdf: "Comprobante PDF descargado",
    toastPickSlot: "Selecciona un horario disponible primero",
    pdfTitle: "COMPROBANTE DE SERVICIO",
    pdfBiz: "PulseBook Pro · Demo Oficial (Jonas Builds)",
    pdfThankYou: "Gracias por su preferencia. Sistema web & CRM desarrollado por jonasbuilds.me"
  },
  en: {
    backLink: "← Portfolio",
    brandSub: "Online Booking + CRM & POS",
    tabBooking: "Booking Portal",
    tabAdmin: "Admin Panel",
    dbCloud: "Firebase Cloud · Live",
    dbLocal: "Interactive DB · Sandbox",
    heroTag: "● Live Interactive Demo · Real-Time Database",
    heroTitle: "Book your appointment in under 30 seconds",
    heroDesc: "Test the system as a real customer: pick a service, available slot, and confirm. Your booking appears instantly in the Admin Panel with a PDF receipt.",
    hintTitle: "💡 Try it live:",
    hintBody: "1. Submit a booking here.\n2. Switch to \"Admin Panel\" above to confirm, mark paid & download a PDF receipt.",
    step1: "Step 1 · Service",
    chooseSvc: "Choose a service",
    step2: "Step 2 · Date & Time",
    chooseTime: "Select an available day and slot",
    lblDate: "Date",
    lblStaff: "Specialist",
    lblSlot: "Available time slots (booked slots lock automatically)",
    step3: "Step 3 · Your Details",
    yourInfo: "Appointment summary",
    lblName: "Full name",
    lblPhone: "WhatsApp / Phone",
    lblNotes: "Additional notes (optional)",
    lblTime: "Time",
    sumSvc: "Service:",
    sumWhen: "Date & time:",
    sumStaff: "Specialist:",
    sumTotal: "Estimated total:",
    btnConfirmBooking: "Confirm Booking now ✓",
    confTitle: "Booking confirmed!",
    confDesc: "Saved to the database. Open the Admin Panel above to manage it in real time.",
    btnPdf: "📄 Download PDF Receipt",
    btnGoAdmin: "View in Admin Panel →",
    admTitle: "Admin Dashboard & CRM",
    admSub: "Manage appointments, repeat clients, daily revenue & live service catalog synced with the booking portal.",
    btnNewOrder: "+ New Booking / Order",
    btnReset: "↻ Reset Demo Data",
    kpiRevLbl: "Collected Revenue",
    kpiPendLbl: "Pending Bookings",
    kpiPendSub: "Awaiting confirmation or check-in",
    kpiCompLbl: "Completed Services",
    kpiCliLbl: "CRM Clients",
    kpiCliSub: "Auto-tracked history",
    admTabOrders: "📋 Schedule & Orders",
    admTabClients: "👥 Clients (CRM)",
    admTabServices: "⚙️ Services & Charts",
    fltAll: "All",
    stPending: "Pending",
    stConfirmed: "Confirmed",
    stCompleted: "Completed",
    stCancelled: "Cancelled",
    thCode: "Code",
    thClient: "Client",
    thService: "Service",
    thDate: "Date / Time",
    thAmount: "Amount",
    thStatus: "Status",
    thActions: "Actions",
    thPhone: "Phone / WhatsApp",
    thVisits: "Visits",
    thLastSvc: "Last Service",
    thSpent: "Lifetime Spend",
    thContact: "Contact",
    chartTitle: "Revenue by Service (Real-Time)",
    svcMgrTitle: "Live Catalog (syncs to Booking Portal)",
    btnAddSvc: "+ Add",
    ctaTitle: "Want a system like this tailored to your clinic, shop, spa, or business?",
    ctaSub: "Includes online booking, cloud database, PDF receipts, WhatsApp notifications & custom domain.",
    ctaBtn: "Request similar system ↗",
    modalOrderTitle: "Add Manual Booking / Order",
    btnSaveOrder: "Save to Database",
    searchPlaceholder: "Search client, phone or code...",
    newSvcPlaceholder: "New service (e.g. Deep Facial)",
    minUnit: "min",
    occupied: "Booked",
    confirmAct: "Confirm",
    completeAct: "Mark Paid",
    cancelAct: "Cancel",
    pdfBtnShort: "PDF",
    waAct: "WhatsApp",
    delAct: "Delete",
    noResults: "No matching records found.",
    avgTicketPrefix: "Avg ticket",
    completedSubPrefix: "paid bookings",
    toastSaved: "Booking saved to database",
    toastUpdated: "Status updated in real time",
    toastReset: "Demo dataset restored",
    toastSvcAdded: "Service added to catalog & portal",
    toastSvcDeleted: "Service removed",
    toastPdf: "PDF receipt downloaded",
    toastPickSlot: "Please pick an available time slot first",
    pdfTitle: "SERVICE RECEIPT",
    pdfBiz: "PulseBook Pro · Live Demo (Jonas Builds)",
    pdfThankYou: "Thank you for your business. Web system & CRM built by jonasbuilds.me"
  }
};

let lang = localStorage.getItem("jb-lang") || ((navigator.language || "").startsWith("es") ? "es" : "en");
let state = loadLocalState();
let selectedServiceId = state.services[0]?.id || "svc_1";
let selectedSlot = "";
let statusFilter = "all";
let searchQuery = "";
let currentAdminTab = "orders";
let lastBookedId = null;
let chartInstance = null;
let firestoreHandle = null; // { db, docRef } when Firebase collection allows write

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const t = (k) => I18N[lang]?.[k] || k;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.services) && Array.isArray(parsed.bookings)) return parsed;
    }
  } catch (_) {}
  const seed = getSeedState();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  return seed;
}

async function persistState(nextState) {
  state = nextState;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (firestoreHandle) {
    try {
      await firestoreHandle.setDoc(firestoreHandle.docRef, { ...state, updatedAt: new Date().toISOString() });
    } catch (_) {
      setDbBadge(false);
      firestoreHandle = null;
    }
  }
  renderAll();
}

function setDbBadge(isCloud) {
  const pill = $("#dbStatusPill");
  const txt = $("#dbStatusText");
  if (!pill || !txt) return;
  pill.classList.toggle("local", !isCloud);
  txt.textContent = isCloud ? t("dbCloud") : t("dbLocal");
}

function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

function svcDisplayName(svc) {
  return lang === "es" ? (svc.nameEs || svc.nameEn) : (svc.nameEn || svc.nameEs);
}

function bookingServiceName(b) {
  return lang === "es" ? (b.serviceEs || b.serviceEn || "—") : (b.serviceEn || b.serviceEs || "—");
}

function formatMoney(n) {
  return "$" + Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 0 });
}

function applyTranslations() {
  document.documentElement.lang = lang;
  $$("[data-t]").forEach((el) => {
    const key = el.dataset.t;
    if (key === "hintBody") {
      el.innerHTML = esc(t(key)).replace(/\n/g, "<br>");
    } else {
      el.textContent = t(key);
    }
  });
  $("#ordersSearch").placeholder = t("searchPlaceholder");
  $("#newSvcName").placeholder = t("newSvcPlaceholder");
  $$(".lang-toggle button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  setDbBadge(Boolean(firestoreHandle));
}

function renderBookingServices() {
  const activeServices = state.services.filter((s) => s.active !== false);
  if (!activeServices.some((s) => s.id === selectedServiceId)) {
    selectedServiceId = activeServices[0]?.id || "";
  }
  $("#bookingServicesGrid").innerHTML = activeServices.map((s) => `
    <button type="button" class="svc-card ${s.id === selectedServiceId ? "selected" : ""}" data-svcid="${esc(s.id)}">
      <div class="svc-top">
        <span class="svc-name">${esc(svcDisplayName(s))}</span>
        <span class="svc-price">${formatMoney(s.price)}</span>
      </div>
      <div class="svc-meta">⏱ ${esc(s.duration)} ${t("minUnit")}</div>
    </button>
  `).join("");

  $$("#bookingServicesGrid .svc-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedServiceId = btn.dataset.svcid;
      renderBookingServices();
      updateBookingSummary();
    });
  });

  // Sync manual modal select options
  $("#mService").innerHTML = activeServices
    .map((s) => `<option value="${esc(s.id)}">${esc(svcDisplayName(s))} (${formatMoney(s.price)})</option>`)
    .join("");
}

function renderTimeSlots() {
  const chosenDate = $("#bkDate").value || todayOffset(0);
  const taken = new Set(
    state.bookings
      .filter((b) => b.date === chosenDate && b.status !== "cancelled")
      .map((b) => b.time)
  );
  if (!selectedSlot || taken.has(selectedSlot)) {
    selectedSlot = TIME_SLOTS.find((slot) => !taken.has(slot)) || "";
  }

  $("#slotsGrid").innerHTML = TIME_SLOTS.map((slot) => {
    const busy = taken.has(slot);
    const active = slot === selectedSlot && !busy;
    return `
      <button type="button" class="slot-btn ${active ? "selected" : ""}" data-slot="${slot}" ${busy ? "disabled" : ""}>
        ${slot}${busy ? ` · ${t("occupied")}` : ""}
      </button>
    `;
  }).join("");

  $$("#slotsGrid .slot-btn:not(:disabled)").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedSlot = btn.dataset.slot;
      renderTimeSlots();
      updateBookingSummary();
    });
  });

  $("#mTime").innerHTML = TIME_SLOTS.map((s) => `<option value="${s}">${s}</option>`).join("");
}

function updateBookingSummary() {
  const svc = state.services.find((s) => s.id === selectedServiceId);
  const dateVal = $("#bkDate").value || todayOffset(0);
  $("#sumSvcName").textContent = svc ? svcDisplayName(svc) : "—";
  $("#sumWhenVal").textContent = selectedSlot ? `${dateVal} · ${selectedSlot}` : `${dateVal} · —`;
  $("#sumStaffVal").textContent = $("#bkStaff").value;
  $("#sumTotalVal").textContent = svc ? formatMoney(svc.price) : "$0";
}

function renderKPIs() {
  const completed = state.bookings.filter((b) => b.status === "completed");
  const pending = state.bookings.filter((b) => b.status === "pending");
  const totalRevenue = completed.reduce((acc, b) => acc + Number(b.price || 0), 0);
  const avg = completed.length ? Math.round(totalRevenue / completed.length) : 0;
  const uniqueClients = new Set(state.bookings.map((b) => (b.phone || b.clientName).trim().toLowerCase())).size;

  $("#kpiRevenue").textContent = formatMoney(totalRevenue);
  $("#kpiRevSub").textContent = `${completed.length} ${t("completedSubPrefix")}`;
  $("#kpiPending").textContent = String(pending.length);
  $("#kpiCompleted").textContent = String(completed.length);
  $("#kpiAvgTicket").textContent = `${t("avgTicketPrefix")}: ${formatMoney(avg)}`;
  $("#kpiClients").textContent = String(uniqueClients);
  $("#pendingCountBadge").textContent = String(pending.length);
  $("#pendingCountBadge").classList.toggle("hidden", pending.length === 0);
}

function statusMeta(st) {
  const map = {
    pending: { cls: "st-pending", label: t("stPending") },
    confirmed: { cls: "st-confirmed", label: t("stConfirmed") },
    completed: { cls: "st-completed", label: t("stCompleted") },
    cancelled: { cls: "st-cancelled", label: t("stCancelled") }
  };
  return map[st] || map.pending;
}

function buildWaUrl(booking) {
  const digits = String(booking.phone || "").replace(/\D/g, "");
  const target = digits.length >= 7 ? digits : "50496831034";
  const text = lang === "es"
    ? `Hola ${booking.clientName}, te confirmamos tu cita (${booking.code}) para ${bookingServiceName(booking)} el ${booking.date} a las ${booking.time}.`
    : `Hi ${booking.clientName}, confirming your booking (${booking.code}) for ${bookingServiceName(booking)} on ${booking.date} at ${booking.time}.`;
  return `https://wa.me/${target}?text=${encodeURIComponent(text)}`;
}

function renderOrdersTable() {
  const q = searchQuery.trim().toLowerCase();
  const rows = state.bookings.filter((b) => {
    if (statusFilter !== "all" && b.status !== statusFilter) return false;
    if (!q) return true;
    return [b.code, b.clientName, b.phone, bookingServiceName(b)].some((v) =>
      String(v || "").toLowerCase().includes(q)
    );
  });

  if (!rows.length) {
    $("#ordersTableBody").innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--ink-soft);padding:34px">${t("noResults")}</td></tr>`;
    return;
  }

  $("#ordersTableBody").innerHTML = rows.map((b) => {
    const st = statusMeta(b.status);
    return `
      <tr>
        <td><span class="code-tag">${esc(b.code)}</span></td>
        <td><strong>${esc(b.clientName)}</strong><div style="font-size:12px;color:var(--ink-soft)">${esc(b.phone)}</div></td>
        <td>${esc(bookingServiceName(b))}<div style="font-size:11.5px;color:var(--ink-soft)">${esc(b.staff || "")}</div></td>
        <td>${esc(b.date)}<div style="font-size:12px;color:var(--ink-soft)">${esc(b.time)}</div></td>
        <td><strong>${formatMoney(b.price)}</strong></td>
        <td><span class="status-pill ${st.cls}">${esc(st.label)}</span></td>
        <td>
          <div class="row-actions">
            ${b.status === "pending" ? `<button type="button" class="icon-btn ok" data-act="confirm" data-id="${esc(b.id)}">✓ ${t("confirmAct")}</button>` : ""}
            ${b.status !== "completed" && b.status !== "cancelled" ? `<button type="button" class="icon-btn ok" data-act="complete" data-id="${esc(b.id)}">💵 ${t("completeAct")}</button>` : ""}
            <button type="button" class="icon-btn" data-act="pdf" data-id="${esc(b.id)}">📄 ${t("pdfBtnShort")}</button>
            <a class="icon-btn" style="text-decoration:none" href="${buildWaUrl(b)}" target="_blank" rel="noopener">💬</a>
            <button type="button" class="icon-btn del" data-act="delete" data-id="${esc(b.id)}">🗑</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function renderClientsCRM() {
  const byClient = new Map();
  for (const b of state.bookings) {
    const key = (b.phone || b.clientName).trim().toLowerCase();
    const cur = byClient.get(key) || {
      name: b.clientName, phone: b.phone, visits: 0, spent: 0, lastSvc: bookingServiceName(b), lastBooking: b
    };
    cur.visits += 1;
    if (b.status === "completed") cur.spent += Number(b.price || 0);
    byClient.set(key, cur);
  }

  const list = [...byClient.values()].sort((a, b) => b.spent - a.spent || b.visits - a.visits);
  $("#clientsTableBody").innerHTML = list.map((c) => `
    <tr>
      <td><strong>${esc(c.name)}</strong></td>
      <td>${esc(c.phone)}</td>
      <td><span class="code-tag">${c.visits}</span></td>
      <td>${esc(c.lastSvc)}</td>
      <td><strong>${formatMoney(c.spent)}</strong></td>
      <td><a href="${buildWaUrl(c.lastBooking)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">💬 ${t("waAct")}</a></td>
    </tr>
  `).join("");
}

function renderAdminServicesAndChart() {
  $("#adminServicesList").innerHTML = state.services.map((s) => `
    <div class="svc-admin-item">
      <div>
        <strong style="font-size:14px">${esc(svcDisplayName(s))}</strong>
        <div style="font-size:12px;color:var(--ink-soft)">${formatMoney(s.price)} · ${s.duration} ${t("minUnit")}</div>
      </div>
      <div style="display:flex;gap:6px">
        <button type="button" class="icon-btn del" data-delsvc="${esc(s.id)}">🗑 ${t("delAct")}</button>
      </div>
    </div>
  `).join("");

  const canvas = $("#revenueChart");
  if (!canvas) return;

  const totals = new Map();
  for (const b of state.bookings.filter((x) => x.status === "completed")) {
    const label = bookingServiceName(b);
    totals.set(label, (totals.get(label) || 0) + Number(b.price || 0));
  }
  const labels = totals.size ? [...totals.keys()] : [lang === "es" ? "Sin cobros aún" : "No completed yet"];
  const values = totals.size ? [...totals.values()] : [0];

  if (typeof Chart === "undefined") {
    const maxVal = Math.max(1, ...values);
    const box = canvas.parentElement;
    canvas.style.display = "none";
    let fallback = box.querySelector(".chart-fallback");
    if (!fallback) {
      fallback = document.createElement("div");
      fallback.className = "chart-fallback";
      fallback.style.cssText = "display:flex;flex-direction:column;gap:14px;padding-top:8px;";
      box.appendChild(fallback);
    }
    const colors = ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b", "#6366f1"];
    fallback.innerHTML = labels.map((lbl, idx) => {
      const val = values[idx] || 0;
      const pct = Math.round((val / maxVal) * 100);
      return `
        <div>
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:6px">
            <span>${esc(lbl)}</span><span>${formatMoney(val)}</span>
          </div>
          <div style="height:12px;background:#eef2ff;border-radius:999px;overflow:hidden">
            <div style="height:100%;width:${pct}%;background:${colors[idx % colors.length]};border-radius:999px"></div>
          </div>
        </div>`;
    }).join("");
    return;
  }

  canvas.style.display = "block";
  canvas.parentElement.querySelector(".chart-fallback")?.remove();

  if (chartInstance) chartInstance.destroy();
  chartInstance = new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: lang === "es" ? "Ingresos ($)" : "Revenue ($)",
        data: values,
        backgroundColor: ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b", "#6366f1"],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { callback: (v) => "$" + v } }
      }
    }
  });
}

function generateReceiptPDF(booking) {
  if (!window.jspdf?.jsPDF) return;
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 36, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text("PulseBook Pro", 16, 17);
  doc.setFontSize(10);
  doc.text(t("pdfBiz"), 16, 25);
  doc.text(booking.code, 172, 20);

  doc.setTextColor(17, 24, 39);
  doc.setFontSize(14);
  doc.text(t("pdfTitle"), 16, 52);

  const st = statusMeta(booking.status).label;
  doc.autoTable({
    startY: 60,
    head: [[lang === "es" ? "Campo" : "Field", lang === "es" ? "Detalle" : "Detail"]],
    body: [
      [t("thCode"), booking.code],
      [t("thClient"), booking.clientName],
      [t("thPhone"), booking.phone],
      [t("thService"), bookingServiceName(booking)],
      [t("lblStaff"), booking.staff || "—"],
      [t("thDate"), `${booking.date} · ${booking.time}`],
      [t("thStatus"), st],
      [t("thAmount"), formatMoney(booking.price)]
    ],
    theme: "grid",
    headStyles: { fillColor: [79, 70, 229] }
  });

  const finalY = (doc.lastAutoTable?.finalY || 140) + 14;
  doc.setFontSize(9.5);
  doc.setTextColor(107, 114, 128);
  doc.text(t("pdfThankYou"), 16, finalY);
  doc.save(`Recibo-${booking.code}.pdf`);
  showToast(t("toastPdf"));
}

function renderAll() {
  applyTranslations();
  renderBookingServices();
  renderTimeSlots();
  updateBookingSummary();
  renderKPIs();
  renderOrdersTable();
  renderClientsCRM();
  renderAdminServicesAndChart();
}

function switchMode(mode) {
  const isBooking = mode === "booking";
  $("#bookingView").classList.toggle("hidden", !isBooking);
  $("#adminView").classList.toggle("hidden", isBooking);
  $("#modeBookingBtn").classList.toggle("active", isBooking);
  $("#modeAdminBtn").classList.toggle("active", !isBooking);
  if (!isBooking) renderAdminServicesAndChart();
}

function switchAdminTab(tab) {
  currentAdminTab = tab;
  $("#admTabOrders").classList.toggle("hidden", tab !== "orders");
  $("#admTabClients").classList.toggle("hidden", tab !== "clients");
  $("#admTabServices").classList.toggle("hidden", tab !== "services");
  $$(".admin-tab").forEach((b) => b.classList.toggle("active", b.dataset.admtab === tab));
  if (tab === "services") renderAdminServicesAndChart();
}

function bindEvents() {
  $("#bkDate").value = todayOffset(0);
  $("#bkDate").min = todayOffset(0);
  $("#mDate").value = todayOffset(0);

  $("#bkDate").addEventListener("change", () => { renderTimeSlots(); updateBookingSummary(); });
  $("#bkStaff").addEventListener("change", updateBookingSummary);

  $("#modeBookingBtn").addEventListener("click", () => switchMode("booking"));
  $("#modeAdminBtn").addEventListener("click", () => switchMode("admin"));
  $("#goAdminAfterBookBtn").addEventListener("click", () => switchMode("admin"));

  $$(".lang-toggle button").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      localStorage.setItem("jb-lang", lang);
      renderAll();
    });
  });

  $$(".admin-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchAdminTab(btn.dataset.admtab));
  });

  $("#ordersSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderOrdersTable();
  });

  $$("#statusFilterPills .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      statusFilter = pill.dataset.status;
      $$("#statusFilterPills .filter-pill").forEach((p) => p.classList.toggle("active", p === pill));
      renderOrdersTable();
    });
  });

  // Customer booking form
  $("#bookingForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      showToast(t("toastPickSlot"));
      return;
    }
    const svc = state.services.find((s) => s.id === selectedServiceId);
    if (!svc) return;

    const code = "PB-" + Math.floor(1000 + Math.random() * 9000);
    const newBooking = {
      id: "bk_" + Date.now(),
      code,
      clientName: $("#bkName").value.trim(),
      phone: $("#bkPhone").value.trim(),
      serviceId: svc.id,
      serviceEs: svc.nameEs,
      serviceEn: svc.nameEn,
      price: Number(svc.price),
      date: $("#bkDate").value || todayOffset(0),
      time: selectedSlot,
      staff: $("#bkStaff").value,
      notes: $("#bkNotes").value.trim(),
      status: "pending",
      createdAt: new Date().toISOString()
    };

    lastBookedId = newBooking.id;
    await persistState({ ...state, bookings: [newBooking, ...state.bookings] });
    $("#bookingForm").reset();
    $("#bkDate").value = newBooking.date;
    $("#confCode").textContent = code;
    $("#bookingConfirmCard").classList.remove("hidden");
    showToast(t("toastSaved"));
  });

  $("#confPdfBtn").addEventListener("click", () => {
    const b = state.bookings.find((x) => x.id === lastBookedId) || state.bookings[0];
    if (b) generateReceiptPDF(b);
  });

  // Orders row actions via delegation
  $("#ordersTableBody").addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const { act, id } = btn.dataset;
    const target = state.bookings.find((b) => b.id === id);
    if (!target) return;

    if (act === "pdf") {
      generateReceiptPDF(target);
      return;
    }
    if (act === "delete") {
      await persistState({ ...state, bookings: state.bookings.filter((b) => b.id !== id) });
      showToast(t("toastUpdated"));
      return;
    }
    const nextStatus = act === "confirm" ? "confirmed" : act === "complete" ? "completed" : target.status;
    await persistState({
      ...state,
      bookings: state.bookings.map((b) => (b.id === id ? { ...b, status: nextStatus } : b))
    });
    showToast(t("toastUpdated"));
  });

  // Services CRUD
  $("#addServiceForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#newSvcName").value.trim();
    const price = Number($("#newSvcPrice").value);
    const duration = Number($("#newSvcDur").value || 45);
    if (!name || !price) return;
    const newSvc = { id: "svc_" + Date.now(), nameEs: name, nameEn: name, price, duration, active: true };
    await persistState({ ...state, services: [...state.services, newSvc] });
    $("#addServiceForm").reset();
    $("#newSvcDur").value = 45;
    showToast(t("toastSvcAdded"));
  });

  $("#adminServicesList").addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-delsvc]");
    if (!btn) return;
    const id = btn.dataset.delsvc;
    if (state.services.length <= 1) return;
    await persistState({ ...state, services: state.services.filter((s) => s.id !== id) });
    showToast(t("toastSvcDeleted"));
  });

  // Reset demo
  $("#resetDemoBtn").addEventListener("click", async () => {
    await persistState(getSeedState());
    showToast(t("toastReset"));
  });

  // Manual order modal
  $("#openNewOrderBtn").addEventListener("click", () => $("#newOrderModal").classList.remove("hidden"));
  $("#closeOrderModalBtn").addEventListener("click", () => $("#newOrderModal").classList.add("hidden"));
  $("#newOrderModal").addEventListener("click", (e) => {
    if (e.target.id === "newOrderModal") $("#newOrderModal").classList.add("hidden");
  });

  $("#manualOrderForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const svc = state.services.find((s) => s.id === $("#mService").value) || state.services[0];
    const order = {
      id: "bk_" + Date.now(),
      code: "PB-" + Math.floor(1000 + Math.random() * 9000),
      clientName: $("#mName").value.trim(),
      phone: $("#mPhone").value.trim(),
      serviceId: svc.id,
      serviceEs: svc.nameEs,
      serviceEn: svc.nameEn,
      price: Number(svc.price),
      date: $("#mDate").value || todayOffset(0),
      time: $("#mTime").value || "10:00",
      staff: "Dra. Camila Vega",
      notes: "Manual entry",
      status: $("#mStatus").value,
      createdAt: new Date().toISOString()
    };
    await persistState({ ...state, bookings: [order, ...state.bookings] });
    $("#manualOrderForm").reset();
    $("#mDate").value = todayOffset(0);
    $("#newOrderModal").classList.add("hidden");
    showToast(t("toastSaved"));
  });
}

async function initFirebaseSync() {
  if (typeof firebaseConfig === "undefined") {
    setDbBadge(false);
    return;
  }
  try {
    const { initializeApp } = await import("https://www.gstatic.com/firebasejs/11.7.1/firebase-app.js");
    const { getFirestore, doc, getDoc, setDoc, onSnapshot } = await import("https://www.gstatic.com/firebasejs/11.7.1/firebase-firestore.js");

    const app = initializeApp(firebaseConfig, "pulsebook-demo");
    const db = getFirestore(app);
    const docRef = doc(db, "demo_pulsebook", "live_state");

    const snap = await getDoc(docRef);
    if (!snap.exists()) {
      await setDoc(docRef, { ...state, updatedAt: new Date().toISOString() });
    } else {
      const remote = snap.data();
      if (Array.isArray(remote?.services) && Array.isArray(remote?.bookings)) {
        state = { services: remote.services, bookings: remote.bookings };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderAll();
      }
    }

    firestoreHandle = { db, docRef, setDoc };
    setDbBadge(true);

    onSnapshot(docRef, (liveSnap) => {
      const data = liveSnap.data();
      if (data && Array.isArray(data.services) && Array.isArray(data.bookings)) {
        state = { services: data.services, bookings: data.bookings };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderAll();
      }
    }, () => {
      firestoreHandle = null;
      setDbBadge(false);
    });
  } catch (_) {
    firestoreHandle = null;
    setDbBadge(false);
  }
}

bindEvents();
renderAll();
if (window.location.hash === "#admin" || new URLSearchParams(window.location.search).get("mode") === "admin") {
  switchMode("admin");
  const tab = new URLSearchParams(window.location.search).get("tab");
  if (tab) switchAdminTab(tab);
}
initFirebaseSync();
