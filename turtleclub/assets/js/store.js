/* ==========================================================
   Turtle Club MC — Store UI logic
   ========================================================== */
(function () {
  "use strict";

  const CFG = window.TC_CONFIG || {};
  const { esc, toast, formatMoney } = window.TC;
  const TBX = window.TC_TEBEX;

  const CAT_ART = {
    ranks: "assets/img/cat-ranks.webp",
    scutes: "assets/img/cat-support.webp",
    keys: "assets/img/cat-keys.webp",
    "crate-keys": "assets/img/cat-keys.webp",
    cosmetics: "assets/img/cat-cosmetics.webp",
    bundles: "assets/img/cat-bundles.webp"
  };

  const RANK_ART = {
    squid: "assets/img/rank-squid.webp",
    dolphin: "assets/img/rank-dolphin.webp",
    guardian: "assets/img/rank-guardian.webp",
    "turtle master": "assets/img/rank-turtle-master.webp"
  };

  const CAT_VARIANT = {
    ranks: "teal",
    scutes: "coral",
    keys: "sun",
    "crate-keys": "sun",
    cosmetics: "violet",
    bundles: "emerald"
  };

  const FALLBACK_HEAD = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#142e34"/><rect x="16" y="20" width="10" height="10" fill="#2dd4bf"/><rect x="38" y="20" width="10" height="10" fill="#2dd4bf"/><rect x="24" y="38" width="16" height="8" fill="#ffc857"/></svg>'
  );

  let catalog = { mode: "demo", categories: [], packages: [], recent: [], topCustomer: null };
  let state = TBX.loadState();
  let activeCatId = null;
  let pendingAddPkgId = null;

  const $ = s => document.querySelector(s);

  function avatarUrl(username) {
    const clean = String(username || "").replace(/^\*/, "").trim();
    if (!/^[a-zA-Z0-9_]{3,16}$/.test(clean)) return FALLBACK_HEAD;
    return `https://mc-heads.net/avatar/${encodeURIComponent(clean)}/64`;
  }

  function effectivePrice(pkg) {
    if (pkg.sale && pkg.sale > 0 && pkg.sale < 1) {
      return +(pkg.price * (1 - pkg.sale)).toFixed(2);
    }
    return Number(pkg.price || 0);
  }

  function getPkg(id) {
    return catalog.packages.find(p => String(p.id) === String(id));
  }

  function persist() {
    TBX.saveState(state);
  }

  /* ---------- Header user & cart badge ---------- */
  function renderHeaderAuth() {
    const loginBtn = $("#btnLogin");
    const countEl = $("#cartCount");
    const totalQty = state.items.reduce((acc, it) => acc + it.qty, 0);
    if (countEl) countEl.textContent = String(totalQty);

    if (!loginBtn) return;
    if (state.username) {
      loginBtn.innerHTML = `<span class="user-chip"><img src="${avatarUrl(state.username)}" alt="" data-fallback-head><span>${esc(state.username)}</span></span>`;
      loginBtn.setAttribute("title", "Change Minecraft username");
    } else {
      loginBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span class="lbl">Login</span>`;
      loginBtn.setAttribute("title", "Enter your Minecraft username");
    }
  }

  /* ---------- Categories ---------- */
  function renderTiles() {
    const wrap = $("#catTiles");
    if (!wrap) return;
    wrap.innerHTML = catalog.categories.map(cat => {
      const art = CAT_ART[cat.slug] || "assets/img/cat-ranks.webp";
      const variant = CAT_VARIANT[cat.slug] || "teal";
      const isActive = String(cat.id) === String(activeCatId);
      return `
        <button type="button" class="tile${isActive ? " active" : ""}" data-cat="${esc(cat.id)}" data-variant="${esc(variant)}" aria-pressed="${isActive}">
          <div>
            <h3>${esc(cat.name)}</h3>
            <small>Click to view →</small>
          </div>
          <img src="${esc(art)}" alt="" loading="lazy">
        </button>`;
    }).join("");

    wrap.querySelectorAll(".tile").forEach(btn => {
      btn.addEventListener("click", () => {
        selectCategory(btn.dataset.cat, true);
      });
    });
  }

  function selectCategory(catId, shouldScroll) {
    activeCatId = catId;
    renderTiles();
    renderPackages();
    if (shouldScroll) {
      const sec = $("#pkgSection");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ---------- Packages ---------- */
  function renderPackages() {
    const sec = $("#pkgSection");
    const headTitle = $("#pkgCatTitle");
    const headDesc = $("#pkgCatDesc");
    const grid = $("#pkgGrid");
    if (!sec || !grid) return;

    const cat = catalog.categories.find(c => String(c.id) === String(activeCatId));
    if (!cat) {
      sec.hidden = true;
      return;
    }

    sec.hidden = false;
    headTitle.textContent = cat.name;
    headDesc.textContent = cat.description || "";

    const pkgs = catalog.packages.filter(p => String(p.category) === String(cat.id));
    if (!pkgs.length) {
      grid.innerHTML = `<div class="card card-center" style="grid-column:1/-1"><p>No packages available in this category yet.</p></div>`;
      return;
    }

    const catArt = CAT_ART[cat.slug] || "assets/img/cat-ranks.webp";
    grid.innerHTML = pkgs.map(p => {
      const finalPrice = effectivePrice(p);
      const hasSale = Boolean(p.sale && p.sale > 0 && p.sale < 1);
      const hasValue = Boolean(p.value && p.value > finalPrice);
      const color = p.color || "#2dd4bf";
      const rankFallback = RANK_ART[(p.name || "").trim().toLowerCase()];
      const artImg = p.image || rankFallback || "";
      const artHtml = artImg
        ? `<img src="${esc(artImg)}" alt="${esc(p.name)}" loading="lazy">`
        : p.tier
          ? `<div class="rank-gem">${esc(p.name.charAt(0))}</div>`
          : `<img src="${esc(catArt)}" alt="" loading="lazy">`;

      return `
        <article class="pkg" style="--c:${esc(color)}">
          ${p.popular ? `<span class="pkg-badge">Popular</span>` : ""}
          ${hasSale ? `<span class="pkg-badge sale">-${Math.round(p.sale * 100)}%</span>` : ""}
          <div class="pkg-art">${artHtml}</div>
          <h3>${esc(p.name)}</h3>
          <p class="pkg-short">${esc(p.short)}</p>
          <div class="price">
            <b>${esc(formatMoney(finalPrice))}</b>
            ${hasSale ? `<s>${esc(formatMoney(p.price))}</s>` : ""}
            ${!hasSale && hasValue ? `<s>${esc(formatMoney(p.value))}</s>` : ""}
            <span class="per">${esc(CFG.currency || "USD")}</span>
          </div>
          <div class="pkg-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-info="${esc(p.id)}" aria-label="View details for ${esc(p.name)}">Details</button>
            <button type="button" class="btn btn-teal btn-sm" data-add="${esc(p.id)}">Add to Cart</button>
          </div>
        </article>`;
    }).join("");

    grid.querySelectorAll("[data-info]").forEach(btn => {
      btn.addEventListener("click", () => openPackageModal(btn.dataset.info));
    });
    grid.querySelectorAll("[data-add]").forEach(btn => {
      btn.addEventListener("click", () => addToCart(btn.dataset.add));
    });
  }

  /* ---------- Cart operations ---------- */
  function addToCart(pkgId) {
    const pkg = getPkg(pkgId);
    if (!pkg) return;
    if (!state.username) {
      pendingAddPkgId = pkg.id;
      openLoginModal();
      return;
    }
    const existing = state.items.find(it => String(it.id) === String(pkg.id));
    if (existing) {
      existing.qty += 1;
    } else {
      state.items.push({ id: pkg.id, qty: 1 });
    }
    persist();
    renderHeaderAuth();
    renderDrawer();
    toast(`Added "${pkg.name}" to your cart`);
  }

  function updateQty(pkgId, delta) {
    const idx = state.items.findIndex(it => String(it.id) === String(pkgId));
    if (idx === -1) return;
    state.items[idx].qty += delta;
    if (state.items[idx].qty <= 0) {
      state.items.splice(idx, 1);
    }
    persist();
    renderHeaderAuth();
    renderDrawer();
  }

  function removeItem(pkgId) {
    state.items = state.items.filter(it => String(it.id) !== String(pkgId));
    persist();
    renderHeaderAuth();
    renderDrawer();
  }

  function cartSubtotal() {
    return state.items.reduce((sum, it) => {
      const pkg = getPkg(it.id);
      return sum + (pkg ? effectivePrice(pkg) * it.qty : 0);
    }, 0);
  }

  /* ---------- Drawer ---------- */
  function openDrawer() {
    renderDrawer();
    $("#drawerOverlay").classList.add("open");
    $("#cartDrawer").classList.add("open");
    $("#cartDrawer").setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    $("#drawerOverlay").classList.remove("open");
    $("#cartDrawer").classList.remove("open");
    $("#cartDrawer").setAttribute("aria-hidden", "true");
  }

  function renderDrawer() {
    const body = $("#drawerBody");
    const totalEl = $("#cartTotal");
    const userEl = $("#drawerUser");
    const checkoutBtn = $("#btnCheckout");
    const consentEl = $("#consentCheck");
    if (!body) return;

    if (userEl) {
      userEl.innerHTML = state.username
        ? `Delivering to <b>${esc(state.username)}</b> (<button type="button" id="drawerChangeUser" style="color:var(--teal);text-decoration:underline;font-weight:600">change</button>)`
        : `Not logged in — <button type="button" id="drawerChangeUser" style="color:var(--sun);text-decoration:underline;font-weight:700">enter username</button>`;
      const ch = $("#drawerChangeUser");
      if (ch) ch.addEventListener("click", () => { closeDrawer(); openLoginModal(); });
    }

    if (!state.items.length) {
      body.innerHTML = `
        <div class="empty">
          <img src="assets/img/cat-bundles.webp" alt="">
          <p>Your basket is empty.<br>Pick a rank, Scute pack, crate key, or cosmetic to get started.</p>
        </div>`;
    } else {
      body.innerHTML = state.items.map(it => {
        const pkg = getPkg(it.id);
        if (!pkg) return "";
        const unit = effectivePrice(pkg);
        const color = pkg.color || "#2dd4bf";
        return `
          <div class="line" style="--c:${esc(color)}">
            <div class="line-swatch">${esc(pkg.name.charAt(0))}</div>
            <div>
              <b>${esc(pkg.name)}</b>
              <small>${esc(formatMoney(unit))} each</small>
              <div class="qty">
                <button type="button" data-dec="${esc(pkg.id)}" aria-label="Decrease quantity">−</button>
                <span>${esc(it.qty)}</span>
                <button type="button" data-inc="${esc(pkg.id)}" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <div class="line-right">
              <b>${esc(formatMoney(unit * it.qty))}</b>
              <button type="button" class="remove" data-rm="${esc(pkg.id)}">Remove</button>
            </div>
          </div>`;
      }).join("");

      body.querySelectorAll("[data-dec]").forEach(b => b.addEventListener("click", () => updateQty(b.dataset.dec, -1)));
      body.querySelectorAll("[data-inc]").forEach(b => b.addEventListener("click", () => updateQty(b.dataset.inc, 1)));
      body.querySelectorAll("[data-rm]").forEach(b => b.addEventListener("click", () => removeItem(b.dataset.rm)));
    }

    if (totalEl) totalEl.textContent = formatMoney(cartSubtotal());
    if (checkoutBtn) {
      const agreed = consentEl ? consentEl.checked : false;
      checkoutBtn.disabled = !state.items.length || !agreed;
    }
  }

  /* ---------- Checkout ---------- */
  async function handleCheckout() {
    if (!state.items.length) return;
    if (!state.username) {
      closeDrawer();
      openLoginModal();
      return;
    }
    const consentEl = $("#consentCheck");
    if (consentEl && !consentEl.checked) {
      toast("Please accept the Terms & Privacy Policy first.", true);
      return;
    }

    const btn = $("#btnCheckout");
    if (TBX.isLive()) {
      btn.disabled = true;
      const origText = btn.textContent;
      btn.textContent = "Redirecting to Tebex...";
      try {
        const url = await TBX.createLiveCheckout(state.username, state.items);
        window.location.href = url;
      } catch (err) {
        toast(err.message || "Could not start Tebex checkout.", true);
        btn.disabled = false;
        btn.textContent = origText;
      }
      return;
    }

    // Demo mode summary modal
    closeDrawer();
    const summary = $("#demoSummary");
    if (summary) {
      const lines = state.items.map(it => {
        const p = getPkg(it.id);
        return p
          ? `<li><span>${esc(it.qty)}× <b>${esc(p.name)}</b></span><span>${esc(formatMoney(effectivePrice(p) * it.qty))}</span></li>`
          : "";
      }).join("");
      summary.innerHTML = `
        <p style="color:var(--muted);font-size:.9rem;margin-bottom:10px">
          Delivering to <b style="color:var(--text)">${esc(state.username)}</b> (${esc(state.platform === "bedrock" ? "Bedrock" : "Java")})
        </p>
        <ul class="order-lines">${lines}</ul>
        <p style="display:flex;justify-content:space-between;align-items:baseline;font-weight:800;font-size:1.12rem;margin-bottom:14px">
          <span>Total</span>
          <span>${esc(formatMoney(cartSubtotal()))} ${esc(CFG.currency || "USD")}</span>
        </p>
        <p style="color:var(--muted);font-size:.84rem;background:rgba(45,212,191,.08);border-left:3px solid var(--teal);padding:10px 12px;border-radius:6px">
          <b>Demo preview:</b> No payment is taken here. Once your Tebex Headless public token is added in <code>config.js</code>, this button creates a real Tebex basket and redirects directly to <b>checkout.tebex.io</b>.
        </p>`;
    }
    openModal("#demoModal");
  }

  /* ---------- Modals ---------- */
  function openModal(sel) {
    const m = $(sel);
    if (!m) return;
    $("#drawerOverlay").classList.add("open");
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
  }

  function closeAllModals() {
    document.querySelectorAll(".modal.open").forEach(m => {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
    });
    closeDrawer();
  }

  function openLoginModal() {
    const input = $("#mcUserInput");
    const err = $("#mcUserErr");
    setPlatform(state.platform || "java", false);
    if (input) {
      input.value = state.username || (state.platform === "bedrock" ? "*" : "");
      input.setAttribute("aria-invalid", "false");
    }
    if (err) err.textContent = "";
    updateHeadPreview();
    openModal("#loginModal");
    if (input) setTimeout(() => input.focus(), 60);
  }

  function setPlatform(plat, adjustInput) {
    state.platform = plat === "bedrock" ? "bedrock" : "java";
    document.querySelectorAll(".platform").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.platform === state.platform));
    });
    const input = $("#mcUserInput");
    if (adjustInput && input) {
      let v = input.value.trim();
      if (state.platform === "bedrock") {
        if (!v.startsWith("*")) input.value = "*" + v.replace(/^\*/, "");
      } else {
        input.value = v.replace(/^\*/, "");
      }
      updateHeadPreview();
    }
  }

  function updateHeadPreview() {
    const input = $("#mcUserInput");
    const box = $("#headPreview");
    const img = $("#headPreviewImg");
    const txt = $("#headPreviewTxt");
    if (!input || !box) return;
    const val = input.value.trim();
    const clean = val.replace(/^\*/, "");
    if (/^[a-zA-Z0-9_]{3,16}$/.test(clean)) {
      box.hidden = false;
      img.src = avatarUrl(clean);
      img.onerror = () => { img.src = FALLBACK_HEAD; };
      txt.textContent = `Delivering purchases to ${val}`;
    } else {
      box.hidden = true;
    }
  }

  function validateUsername(raw, platform) {
    const v = raw.trim();
    if (!v) return "Please enter your in-game Minecraft username.";
    if (platform === "bedrock") {
      if (!/^\*[a-zA-Z0-9_ ]{3,16}$/.test(v)) {
        return "Bedrock usernames start with * followed by 3–16 letters, numbers, or spaces.";
      }
    } else {
      if (!/^[a-zA-Z0-9_]{3,16}$/.test(v)) {
        return "Java usernames must be 3–16 characters (letters, numbers, underscores).";
      }
    }
    return "";
  }

  function openPackageModal(pkgId) {
    const pkg = getPkg(pkgId);
    if (!pkg) return;
    const price = effectivePrice(pkg);
    $("#pkgModalTitle").textContent = pkg.name;
    $("#pkgModalSub").textContent = pkg.short || "";
    $("#pkgModalPrice").textContent = `${formatMoney(price)} ${CFG.currency || "USD"}`;
    $("#pkgModalPerks").innerHTML = (pkg.perks || []).map(k => `<li><span>${esc(k)}</span></li>`).join("");
    const addBtn = $("#pkgModalAdd");
    addBtn.onclick = () => {
      closeAllModals();
      addToCart(pkg.id);
    };
    openModal("#pkgModal");
  }

  /* ---------- Recent payments, Goal, Countdown ---------- */
  function renderExtras() {
    const recentWrap = $("#recentGrid");
    if (recentWrap && catalog.recent && catalog.recent.length) {
      recentWrap.innerHTML = catalog.recent.map(r => `
        <div class="recent-item">
          <img src="${avatarUrl(r.user)}" alt="${esc(r.user)}" loading="lazy" data-fallback-head>
          <b>${esc(r.user)}</b>
          <small>${esc(r.item)} · ${esc(r.ago)}</small>
        </div>`).join("");
    }

    const goal = CFG.goal || { title: "Monthly server costs", current: 182, target: 250 };
    const pct = Math.min(100, Math.max(5, Math.round((goal.current / goal.target) * 100)));
    const fill = $("#goalFill");
    const meta = $("#goalMeta");
    if (fill) {
      setTimeout(() => {
        fill.style.width = `${pct}%`;
        fill.textContent = `${pct}%`;
      }, 250);
    }
    if (meta) {
      meta.innerHTML = `<span>${esc(goal.title)}</span><span>${pct}% reached</span>`;
    }

    const top = catalog.topCustomer;
    const topWrap = $("#topSupporter");
    if (topWrap && top) {
      topWrap.innerHTML = `
        <img src="${avatarUrl(top.user)}" alt="${esc(top.user)}" data-fallback-head>
        <div>
          <b>${esc(top.user)}</b>
          <small>${esc(top.label || "Top supporter")}</small>
        </div>`;
    }
  }

  function initCountdown() {
    const el = $("#promoCountdown");
    if (!el) return;
    // Rolling 5-day end date for demo display
    const end = Date.now() + (5 * 86400 + 14 * 3600 + 27 * 60) * 1000;
    function tick() {
      const diff = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const d = Math.floor(diff / 86400);
      const h = Math.floor((diff % 86400) / 3600);
      const m = Math.floor((diff % 3600) / 60);
      const s = diff % 60;
      el.innerHTML = `
        <div><b>${String(d).padStart(2, "0")}</b><span>Days</span></div>
        <div><b>${String(h).padStart(2, "0")}</b><span>Hrs</span></div>
        <div><b>${String(m).padStart(2, "0")}</b><span>Min</span></div>
        <div><b>${String(s).padStart(2, "0")}</b><span>Sec</span></div>`;
    }
    tick();
    setInterval(tick, 1000);
  }

  function checkReturnStatus() {
    const params = new URLSearchParams(window.location.search);
    const status = params.get("status");
    const banner = $("#statusNotice");
    if (!banner) return;

    if (status === "complete") {
      state.items = [];
      persist();
      renderHeaderAuth();
      banner.classList.add("ok");
      banner.hidden = false;
      banner.querySelector("span").textContent = "Thank you for supporting Turtle Club MC! Your package will be delivered in-game within 1–5 minutes.";
    } else if (status === "cancel") {
      banner.hidden = false;
      banner.querySelector("span").textContent = "Checkout was cancelled. Your basket items are still saved if you'd like to try again.";
    } else if (!TBX.isLive()) {
      banner.hidden = false;
      banner.querySelector("span").innerHTML = "<b>Store Preview Mode:</b> Live Tebex Headless API ready. Add your Tebex public token in <code>config.js</code> to activate real checkout.";
    }
  }

  /* ---------- Init ---------- */
  async function init() {
    document.addEventListener("error", e => {
      const t = e.target;
      if (t && t.tagName === "IMG" && t.hasAttribute("data-fallback-head") && t.src !== FALLBACK_HEAD) {
        t.src = FALLBACK_HEAD;
      }
    }, true);

    $("#btnLogin")?.addEventListener("click", openLoginModal);
    $("#btnCart")?.addEventListener("click", openDrawer);
    $("#drawerClose")?.addEventListener("click", closeDrawer);
    $("#drawerOverlay")?.addEventListener("click", closeAllModals);
    document.querySelectorAll("[data-close-modal]").forEach(b => b.addEventListener("click", closeAllModals));
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeAllModals(); });

    document.querySelectorAll(".platform").forEach(b => {
      b.addEventListener("click", () => setPlatform(b.dataset.platform, true));
    });
    $("#mcUserInput")?.addEventListener("input", updateHeadPreview);
    $("#loginForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const input = $("#mcUserInput");
      const err = $("#mcUserErr");
      const msg = validateUsername(input.value, state.platform);
      if (msg) {
        err.textContent = msg;
        input.setAttribute("aria-invalid", "true");
        return;
      }
      state.username = input.value.trim();
      persist();
      renderHeaderAuth();
      closeAllModals();
      toast(`Logged in as ${state.username}`);
      if (pendingAddPkgId != null) {
        const toAdd = pendingAddPkgId;
        pendingAddPkgId = null;
        addToCart(toAdd);
      }
    });

    $("#consentCheck")?.addEventListener("change", renderDrawer);
    $("#btnCheckout")?.addEventListener("click", handleCheckout);
    $("#promoBtn")?.addEventListener("click", () => {
      const bundles = catalog.categories.find(c => c.slug === "bundles") || catalog.categories[0];
      if (bundles) selectCategory(bundles.id, true);
    });

    try {
      catalog = await TBX.fetchCatalog();
    } catch (err) {
      toast(err.message || "Could not load store catalog.", true);
    }

    if (catalog.categories.length) {
      activeCatId = catalog.categories[0].id;
    }

    renderHeaderAuth();
    renderTiles();
    renderPackages();
    renderExtras();
    initCountdown();
    checkReturnStatus();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
