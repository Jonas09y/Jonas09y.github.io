/* ==========================================================
   Turtle Club MC — Shared utilities (nav, IP copy, live status)
   ========================================================== */
(function () {
  "use strict";
  const CFG = window.TC_CONFIG || {};

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  function toast(msg, isError) {
    let box = document.getElementById("toasts");
    if (!box) {
      box = document.createElement("div");
      box.id = "toasts";
      box.className = "toasts";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      document.body.appendChild(box);
    }
    const el = document.createElement("div");
    el.className = "toast" + (isError ? " err" : "");
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${
      isError
        ? '<circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>'
        : '<path d="M20 6L9 17l-5-5"/>'
    }</svg><span>${esc(msg)}</span>`;
    box.appendChild(el);
    setTimeout(() => {
      el.classList.add("out");
      setTimeout(() => el.remove(), 320);
    }, 3200);
  }

  async function copyIp() {
    const ip = CFG.serverIp || "play.turtleclubmc.net";
    try {
      await navigator.clipboard.writeText(ip);
      toast(`Server IP copied: ${ip}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = ip;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast(`Server IP copied: ${ip}`);
      } catch {
        toast(`IP: ${ip}`, false);
      }
      ta.remove();
    }
  }

  function hydrateConfig() {
    document.querySelectorAll("[data-cfg]").forEach(el => {
      const key = el.dataset.cfg;
      if (CFG[key] != null) el.textContent = CFG[key];
    });
    document.querySelectorAll("[data-discord]").forEach(el => {
      if (CFG.discordUrl) el.setAttribute("href", CFG.discordUrl);
    });
    document.querySelectorAll("[data-email]").forEach(el => {
      if (CFG.supportEmail) {
        el.textContent = CFG.supportEmail;
        if (el.tagName === "A") el.setAttribute("href", `mailto:${CFG.supportEmail}`);
      }
    });
    document.querySelectorAll("[data-year]").forEach(el => {
      el.textContent = String(new Date().getFullYear());
    });
    document.querySelectorAll("[data-copy-ip]").forEach(btn => {
      btn.addEventListener("click", copyIp);
    });
  }

  function initNav() {
    const burger = document.getElementById("burger");
    const links = document.getElementById("navlinks");
    if (!burger || !links) return;
    const close = () => {
      links.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    };
    burger.addEventListener("click", e => {
      e.stopPropagation();
      const open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
    document.addEventListener("click", e => {
      if (links.classList.contains("open") && !links.contains(e.target) && !burger.contains(e.target)) close();
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(i => i.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(i => io.observe(i));
  }

  async function initServerStatus() {
    const nodes = document.querySelectorAll("[data-online-count]");
    const dots = document.querySelectorAll("[data-online-dot]");
    if (!nodes.length || !CFG.statusApi || !CFG.serverIp) return;
    try {
      const res = await fetch(`${CFG.statusApi}${encodeURIComponent(CFG.serverIp)}`, {
        mode: "cors",
        cache: "no-store"
      });
      if (!res.ok) throw new Error("status");
      const data = await res.json();
      if (data && data.online && data.players) {
        const count = `${data.players.online} online`;
        nodes.forEach(n => { n.textContent = count; });
        dots.forEach(d => d.classList.remove("off"));
      } else {
        nodes.forEach(n => { n.textContent = CFG.version || "1.21+ SMP"; });
        dots.forEach(d => d.classList.remove("off"));
      }
    } catch {
      nodes.forEach(n => { n.textContent = CFG.version || "1.21+ SMP"; });
    }
  }

  function formatMoney(amount) {
    try {
      return new Intl.NumberFormat(CFG.locale || "en-US", {
        style: "currency",
        currency: CFG.currency || "USD"
      }).format(Number(amount || 0));
    } catch {
      return `$${Number(amount || 0).toFixed(2)}`;
    }
  }

  window.TC = { esc, toast, copyIp, formatMoney };

  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    initNav();
    initReveal();
    initServerStatus();
  });
})();
