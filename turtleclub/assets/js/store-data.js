/* ==========================================================
   Turtle Club MC — Store Catalogue (Demo / Tebex-Ready)
   Mirrors the Tebex Headless API shape (categories -> packages)
   using the server's exact ranks, crates, Scutes, and cosmetics.
   ========================================================== */
window.TC_DEMO_DATA = {
  categories: [
    { id: 1, slug: "ranks", name: "Ranks", icon: "crown",
      description: "Lifetime paid ranks: Squid, Dolphin, Guardian, and Turtle Master. Unlock homes, vaults, chest shops, commands, Seaweed keys, and infinite flight." },
    { id: 2, slug: "scutes", name: "Scutes", icon: "heart",
      description: "Spend Scutes in our custom Scute Shop for flight time, claim blocks, extra homes, cosmetics, spawners, vouchers, and more." },
    { id: 3, slug: "keys", name: "Crate Keys", icon: "key",
      description: "Open Vote, Seaweed, and Sponge Crates at /warp crates for custom armor & tools, spawners, flight time, claim blocks, money satchels, and Scutes." },
    { id: 4, slug: "cosmetics", name: "Cosmetics", icon: "sparkle",
      description: "Customize your look with wings, chat tags, hats, player glows, nicknames, heads, and item reskins." },
    { id: 5, slug: "bundles", name: "Bundles", icon: "gift",
      description: "Best-value packs combining lifetime ranks, Scutes, Seaweed & Sponge crate keys, and cosmetics." }
  ],
  packages: [
    // ---------- Paid Ranks (Squid -> Dolphin -> Guardian -> Turtle Master) ----------
    { id: 101, category: 1, name: "Squid", price: 14.99, tier: 1, color: "#5eead4", image: "assets/img/rank-squid.webp",
      short: "Great starter paid rank with 5 homes, 4 vaults, and 40 chest shops.",
      perks: [
        "5 Set Homes & 12 Auction House Listings",
        "4 Player Vaults & 40 Chest Shops",
        "Access to /craft, /feed, /heal & /ec"
      ] },
    { id: 102, category: 1, name: "Dolphin", price: 29.99, tier: 2, color: "#38bdf8", popular: true, image: "assets/img/rank-dolphin.webp",
      short: "Most popular rank with 8 vaults, 60 chest shops, /glow & a Seaweed key.",
      perks: [
        "8 Set Homes & 14 Auction House Listings",
        "8 Player Vaults & 60 Chest Shops",
        "Access to /craft, /ptime, /feed, /glow, /heal & /ec",
        "1× Seaweed Crate Key included"
      ] },
    { id: 103, category: 1, name: "Guardian", price: 49.99, tier: 3, color: "#f59e0b", sale: 0.15, image: "assets/img/rank-guardian.webp",
      short: "10 vaults, 6 player warps, 80 chest shops, /nick, /anvil & 3 Seaweed keys.",
      perks: [
        "10 Set Homes & 16 Auction House Listings",
        "10 Player Vaults, 6 Player Warps & 80 Chest Shops",
        "Access to /craft, /glow, /anvil, /ptime, /nick, /heal, /near & /ec",
        "3× Seaweed Crate Keys included"
      ] },
    { id: 104, category: 1, name: "Turtle Master", price: 79.99, tier: 4, color: "#4ade80", image: "assets/img/rank-turtle-master.webp",
      short: "Top server rank with INFINITE fly time, 15 vaults, 120 shops & 5 Seaweed keys.",
      perks: [
        "INFINITE Fly Time",
        "12 Set Homes & 20 Auction House Listings",
        "15 Player Vaults, 8 Player Warps & 120 Chest Shops",
        "Access to /smelt, /craft, /ptime, /anvil, /feed, /repair, /near, /enderchest, /nick, /heal & /glow",
        "5× Seaweed Crate Keys included"
      ] },

    // ---------- Scutes (Custom Scute Shop Currency) ----------
    { id: 501, category: 2, name: "500 Scutes", price: 4.99, color: "#86efac",
      short: "Spend in the custom Scute Shop on perks, flight & upgrades.",
      perks: ["500 Scutes delivered instantly", "Redeemable in our custom Scute Shop", "Stackable with vote & crate Scutes"] },
    { id: 502, category: 2, name: "1,200 Scutes", price: 9.99, color: "#2dd4bf",
      short: "Includes +200 bonus Scutes for upgrades & crate keys.",
      perks: ["1,200 Scutes (+20% bonus)", "Redeemable across all Scute Shop tiers", "Instant automatic delivery"] },
    { id: 503, category: 2, name: "2,800 Scutes", price: 19.99, color: "#ffc857", popular: true,
      short: "Most popular Scute pack for major shop upgrades.",
      perks: ["2,800 Scutes (+40% bonus)", "Great for claim blocks, flight time & spawners", "Instant automatic delivery"] },
    { id: 504, category: 2, name: "6,000 Scutes", price: 39.99, color: "#fb7185", sale: 0.15,
      short: "Massive Scute vault with 50% bonus value.",
      perks: ["6,000 Scutes (+50% bonus)", "Maximum value per dollar", "Instant automatic delivery"] },

    // ---------- Crate Keys (Vote, Seaweed & Sponge Crates) ----------
    { id: 201, category: 3, name: "Vote Crate Key ×3", price: 2.99, color: "#7dd3fc",
      short: "Iron Vote gear, Chicken Spawner, Villager Egg, Safari Net & Seaweed Crate chance.",
      perks: [
        "3× Vote Crate Keys at /warp crates",
        "Iron Vote Armor (Prot I, Unb I) & Tools (Sharp I / Eff I)",
        "Chicken Spawner, Villager Spawn Egg, Ender Chest & Safari Net",
        "5m Flight Time, 100–200 Claim Blocks, $1k–$5k Satchels, 25 Scutes & Seaweed Crate"
      ] },
    { id: 202, category: 3, name: "Seaweed Crate Key ×3", price: 6.99, color: "#2dd4bf", popular: true,
      short: "Diamond Seaweed gear, Sheep Spawner, Seaweed Tag & Sponge Crate Key chance.",
      perks: [
        "3× Seaweed Crate Keys at /warp crates",
        "Diamond Seaweed Armor (Prot II, Unb II) & Tools (Sharp III / Eff III Fort I)",
        "Seaweed Tag, Sheep Spawner, 3× Safari Nets & 32 Diamonds",
        "10–25m Flight Time, 500–1k Claim Blocks, $10k–$25k Satchels, 75–125 Scutes & Sponge Key"
      ] },
    { id: 203, category: 3, name: "Sponge Crate Key ×3", price: 12.99, color: "#fbbf24",
      short: "Max Netherite Sponge gear (Prot IV / Mending), Blaze & Piglin Spawners & big Scutes.",
      perks: [
        "3× Sponge Crate Keys at /warp crates",
        "Netherite Sponge Armor (Prot IV, Unb III, Mending, FF IV, Resp III)",
        "Netherite Sponge Tools (Sharp V Fire II, Eff V Fort III & Silk Touch)",
        "Sponge Tag, Blaze & Piglin Spawners, 30–45m Flight, 1.5k–2.5k Claims, $50k–$75k Satchels & 100–150 Scutes"
      ] },

    // ---------- Cosmetics ----------
    { id: 301, category: 4, name: "Wings & Reskins Pack", price: 6.99, color: "#fdba74", popular: true,
      short: "Custom animated wings plus exclusive item reskins.",
      perks: ["Animated tropical wings", "Custom tool & weapon reskins", "Toggle anytime in-game"] },
    { id: 302, category: 4, name: "Chat Tags & Hats", price: 4.99, color: "#5eead4",
      short: "Express yourself with custom chat tags and wearable hats.",
      perks: ["Exclusive chat tags", "Wearable cosmetic hats", "Works alongside your armor"] },
    { id: 303, category: 4, name: "Player Glows & Nickname", price: 3.99, color: "#f9a8d4",
      short: "Stand out with colorful player glows and custom nicknames.",
      perks: ["Player glow outline colors", "Custom /nick formatting", "Toggle anytime"] },
    { id: 304, category: 4, name: "Decorative Heads Pack", price: 3.49, color: "#a78bfa",
      short: "Access decorative heads for your base and chest shops.",
      perks: ["Access to /heads decorative catalog", "Great for builds, towns & shops"] },

    // ---------- Bundles ----------
    { id: 401, category: 5, name: "Reef Starter Bundle", price: 19.99, color: "#5eead4", value: 26.97,
      short: "Squid rank + 500 Scutes + 3× Seaweed Crate Keys.",
      perks: ["Squid Rank (Lifetime)", "500 Scutes", "3× Seaweed Crate Keys"] },
    { id: 402, category: 5, name: "Deep Sea Bundle", price: 44.99, color: "#38bdf8", value: 59.96, popular: true,
      short: "Dolphin rank + 1,200 Scutes + 3× Seaweed & 3× Sponge Keys.",
      perks: ["Dolphin Rank (Lifetime)", "1,200 Scutes", "3× Seaweed Crate Keys + 3× Sponge Crate Keys"] },
    { id: 403, category: 5, name: "Ultimate Turtle Bundle", price: 99.99, color: "#4ade80", value: 125.95,
      short: "Turtle Master (Infinite Fly) + 2,800 Scutes + 3× Sponge Keys + Wings.",
      perks: ["Turtle Master Rank (INFINITE Fly Time)", "2,800 Scutes", "3× Sponge Crate Keys + Wings & Reskins Pack"] }
  ],
  recent: [
    { user: "ShellShocked", item: "Turtle Master", ago: "4m" },
    { user: "KelpQueen", item: "Sponge Key ×3", ago: "18m" },
    { user: "Turtlenator", item: "Dolphin Rank", ago: "41m" },
    { user: "SandyToes", item: "Seaweed Key ×3", ago: "1h" },
    { user: "CoralCraft", item: "2,800 Scutes", ago: "2h" }
  ],
  topCustomer: { user: "KelpQueen", label: "Top supporter this month" }
};
