/* ==========================================================
   Sample catalogue used in DEMO mode.
   Shape mirrors the Tebex Headless API (categories -> packages)
   so switching to live mode needs no UI changes.

   Compliance note: every product is cosmetic, convenience or
   supporter-only. Nothing sells combat power, economy items or
   gameplay advantages, in line with the Minecraft EULA and
   Mojang's Commercial Usage Guidelines (also enforced by Tebex).
   ========================================================== */
window.TC_DEMO_DATA = {
  categories: [
    { id: 1, slug: "ranks", name: "Ranks", icon: "crown",
      description: "Lifetime supporter ranks. Cosmetic and convenience perks only — no combat or economy advantages." },
    { id: 2, slug: "keys", name: "Crate Keys", icon: "key",
      description: "Keys for cosmetic crates: particle effects, hats, chat tags and pet skins." },
    { id: 3, slug: "cosmetics", name: "Cosmetics", icon: "sparkle",
      description: "Stand out in spawn with trails, tags and companions." },
    { id: 4, slug: "bundles", name: "Bundles", icon: "gift",
      description: "Better value packs combining ranks, keys and cosmetics." },
    { id: 5, slug: "support", name: "Support the Server", icon: "heart",
      description: "Help cover hosting. You'll get a Supporter badge on Discord and in-game." }
  ],
  packages: [
    // ---------- Ranks ----------
    { id: 101, category: 1, name: "Hatchling", price: 4.99, tier: 1, color: "#86efac",
      short: "Your first step out of the egg.",
      perks: ["[Hatchling] chat prefix", "Green chat color", "2 extra /sethome slots", "/hat command", "Hatchling Discord role"] },
    { id: 102, category: 1, name: "Swimmer", price: 9.99, tier: 2, color: "#5eead4",
      short: "Comfortable in open water.",
      perks: ["Everything in Hatchling", "[Swimmer] prefix & aqua chat", "/nick with colors", "4 extra /sethome slots", "Bubble particle trail"] },
    { id: 103, category: 1, name: "Reefguard", price: 19.99, tier: 3, color: "#38bdf8", popular: true,
      short: "A familiar face around the reef.",
      perks: ["Everything in Swimmer", "[Reefguard] animated prefix", "/craft portable workbench", "Priority join when full", "Exclusive Reef cosmetic set", "1 Pearl Key every month"] },
    { id: 104, category: 1, name: "Tidecaller", price: 34.99, tier: 4, color: "#a78bfa", sale: 0.2,
      short: "Commands the tides (cosmetically).",
      perks: ["Everything in Reefguard", "[Tidecaller] gradient prefix", "8 extra /sethome slots", "Wave & seafoam trails", "Custom join message", "2 Pearl Keys every month"] },
    { id: 105, category: 1, name: "Ancient Shell", price: 59.99, tier: 5, color: "#fbbf24",
      short: "Legend of Turtle Club.",
      perks: ["Everything in Tidecaller", "[Ancient Shell] golden prefix", "Golden Shell pet companion", "Suggest a monthly event", "Name on the Spawn Wall of Fame", "1 Treasure Key every month"] },

    // ---------- Keys ----------
    { id: 201, category: 2, name: "Coral Key ×3", price: 2.99, color: "#fb7185",
      short: "Common & rare cosmetic rewards.",
      perks: ["3× Coral Crate key", "Hats, tags and basic trails", "Duplicate protection"] },
    { id: 202, category: 2, name: "Pearl Key ×3", price: 5.99, color: "#e0f2fe", popular: true,
      short: "Rare & epic cosmetic rewards.",
      perks: ["3× Pearl Crate key", "Epic trails and pet skins", "Duplicate protection"] },
    { id: 203, category: 2, name: "Treasure Key ×3", price: 9.99, color: "#fbbf24",
      short: "Epic & legendary cosmetic rewards.",
      perks: ["3× Treasure Crate key", "Legendary animated cosmetics", "Duplicate protection"] },

    // ---------- Cosmetics ----------
    { id: 301, category: 3, name: "Seafoam Trail", price: 3.49, color: "#99f6e4",
      short: "Leave a soft foam trail as you walk.", perks: ["Permanent particle trail", "Toggle with /trails"] },
    { id: 302, category: 3, name: "Baby Turtle Pet", price: 4.99, color: "#86efac", popular: true,
      short: "A tiny shelled buddy that follows you.", perks: ["Cosmetic pet companion", "Rename with /pet name", "Cannot fight or collect items"] },
    { id: 303, category: 3, name: "Custom Chat Tag", price: 2.49, color: "#f9a8d4",
      short: "A tag of your choice (staff approved).", perks: ["Custom chat tag up to 8 characters", "Reviewed for the server rules"] },
    { id: 304, category: 3, name: "Sunset Wings", price: 6.99, color: "#fdba74", sale: 0.15,
      short: "Glowing cosmetic wings at spawn.", perks: ["Cosmetic back-bling", "Visual only — no flight"] },

    // ---------- Bundles ----------
    { id: 401, category: 4, name: "Starter Splash", price: 12.99, color: "#5eead4",
      short: "Swimmer rank + 3 Pearl Keys.", perks: ["Swimmer rank (lifetime)", "3× Pearl Key", "Seafoam Trail"], value: 18.47 },
    { id: 402, category: 4, name: "Reef Collector", price: 29.99, color: "#38bdf8", popular: true,
      short: "Reefguard + pet + keys.", perks: ["Reefguard rank (lifetime)", "Baby Turtle Pet", "3× Treasure Key"], value: 34.97 },

    // ---------- Support ----------
    { id: 501, category: 5, name: "Supporter — Small", price: 5.00, color: "#fca5a5",
      short: "Buy the turtles a snack.", perks: ["Supporter badge (Discord & in-game)", "Thank-you in #supporters"] },
    { id: 502, category: 5, name: "Supporter — Medium", price: 10.00, color: "#f87171",
      short: "Keep the lighthouse on.", perks: ["Supporter badge (Discord & in-game)", "Thank-you in #supporters"] },
    { id: 503, category: 5, name: "Supporter — Large", price: 25.00, color: "#ef4444",
      short: "Fund a whole month of uptime.", perks: ["Supporter badge (Discord & in-game)", "Name on the Supporters board"] }
  ],
  // Sidebar demo widgets
  recent: [
    { user: "ShellShocked", item: "Reefguard", ago: "4m" },
    { user: "KelpQueen", item: "Pearl Key ×3", ago: "18m" },
    { user: "Turtlenator", item: "Baby Turtle Pet", ago: "41m" },
    { user: "SandyToes", item: "Hatchling", ago: "1h" },
    { user: "CoralCraft", item: "Supporter — Medium", ago: "2h" }
  ],
  topCustomer: { user: "KelpQueen", label: "Top supporter this month" }
};
