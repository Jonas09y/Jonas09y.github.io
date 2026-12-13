/* ==========================================================
   Turtle Club MC — Tebex Headless API adapter + Demo backend
   Zero secrets in frontend. Checkout is always redirected to
   official Tebex checkout URLs (Merchant of Record).
   ========================================================== */
(function () {
  "use strict";

  const CFG = window.TC_CONFIG || {};
  const TBX = CFG.tebex || { mode: "demo" };
  const STORAGE_KEY = "tc_store_state_v1";

  const isLive = () => TBX.mode === "live" && Boolean(TBX.publicToken && TBX.publicToken.trim());

  function loadState() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          username: typeof parsed.username === "string" ? parsed.username : "",
          platform: parsed.platform === "bedrock" ? "bedrock" : "java",
          basketIdent: typeof parsed.basketIdent === "string" ? parsed.basketIdent : "",
          items: Array.isArray(parsed.items) ? parsed.items : []
        };
      }
    } catch { /* ignore storage errors */ }
    return { username: "", platform: "java", basketIdent: "", items: [] };
  }

  function saveState(state) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore */ }
  }

  async function api(path, options) {
    const base = (TBX.apiBase || "https://headless.tebex.io/api").replace(/\/$/, "");
    const url = `${base}/accounts/${encodeURIComponent(TBX.publicToken)}${path}`;
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options && options.headers ? options.headers : {})
      }
    });
    if (!res.ok) {
      let detail = `Tebex request failed (${res.status})`;
      try {
        const j = await res.json();
        if (j && j.detail) detail = j.detail;
      } catch { /* ignore */ }
      throw new Error(detail);
    }
    return res.json();
  }

  async function fetchCatalog() {
    if (!isLive()) {
      const demo = window.TC_DEMO_DATA || { categories: [], packages: [] };
      return {
        mode: "demo",
        categories: demo.categories,
        packages: demo.packages,
        recent: demo.recent || [],
        topCustomer: demo.topCustomer || null
      };
    }

    const res = await api("/categories?includePackages=1", { method: "GET" });
    const rawCats = Array.isArray(res.data) ? res.data : [];
    const categories = [];
    const packages = [];
    rawCats.forEach(c => {
      categories.push({
        id: c.id,
        slug: (c.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: c.name,
        description: c.description ? c.description.replace(/<[^>]*>/g, "") : ""
      });
      (c.packages || []).forEach(p => {
        const cleanLines = (p.description || "")
          .replace(/<\/(p|li|div|h[1-6])>/gi, "\n")
          .replace(/<br\s*\/?>/gi, "\n")
          .replace(/<[^>]*>/g, "")
          .split("\n")
          .map(s => s.replace(/^[\s•\-*]+/, "").trim())
          .filter(Boolean);
        packages.push({
          id: p.id,
          category: c.id,
          name: p.name,
          price: Number(p.total_price ?? p.base_price ?? 0),
          short: cleanLines[0] ? cleanLines[0].slice(0, 120) : "",
          perks: cleanLines.slice(0, 10),
          image: p.image || ""
        });
      });
    });

    return { mode: "live", categories, packages, recent: [], topCustomer: null };
  }

  function validateCheckoutUrl(url) {
    try {
      const u = new URL(url);
      return u.protocol === "https:" && (u.hostname === "checkout.tebex.io" || u.hostname.endsWith(".tebex.io"));
    } catch {
      return false;
    }
  }

  async function createLiveCheckout(username, items) {
    const created = await api("/baskets", {
      method: "POST",
      body: JSON.stringify({
        complete_url: TBX.completeUrl || window.location.href,
        cancel_url: TBX.cancelUrl || window.location.href,
        username
      })
    });
    const ident = created?.data?.ident;
    if (!ident) throw new Error("Could not initialize Tebex basket.");

    const base = (TBX.apiBase || "https://headless.tebex.io/api").replace(/\/$/, "");
    for (const item of items) {
      const r = await fetch(`${base}/baskets/${encodeURIComponent(ident)}/packages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ package_id: item.id, quantity: item.qty })
      });
      if (!r.ok) throw new Error("Could not add package to Tebex basket.");
    }

    const finalRes = await fetch(`${base}/accounts/${encodeURIComponent(TBX.publicToken)}/baskets/${encodeURIComponent(ident)}`);
    const finalJson = await finalRes.json();
    const checkoutUrl = finalJson?.data?.links?.checkout;
    if (!checkoutUrl || !validateCheckoutUrl(checkoutUrl)) {
      throw new Error("Invalid Tebex checkout URL.");
    }
    return checkoutUrl;
  }

  window.TC_TEBEX = {
    isLive,
    loadState,
    saveState,
    fetchCatalog,
    createLiveCheckout
  };
})();
