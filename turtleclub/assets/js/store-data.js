/* ==========================================================
   Turtle Club MC — Store Catalogue (Demo / Tebex-Ready)
   Mirrors the Tebex Headless API shape (categories -> packages)
   using the server's exact ranks, Scutes, crate keys, and cosmetics.
   ========================================================== */
window.TC_DEMO_DATA = {
  categories: [
    { id: 1, slug: "ranks", name: "Ranks", icon: "crown",
      description: "Lifetime paid ranks: Squid, Dolphin, Guardian, and Turtle Master. Unlock homes, vaults, chest shops, commands, Seaweed keys, and infinite flight." },
    { id: 2, slug: "scutes", name: "Scutes", icon: "heart",
      description: "Spend Scutes in our custom Scute Shop for flight time, claim blocks, extra homes, cosmetics, spawners, vouchers, and more." },
    { id: 3, slug: "crate-keys", name: "Crate Keys", icon: "key",
      description: "Open Cosmetic, Seaweed, Sponge, and Limited Edition Crates at /warp crates for custom armor & tools, spawners, flight time, claim blocks, and Scutes." },
    { id: 4, slug: "cosmetics", name: "Cosmetics", icon: "sparkle",
      description: "Customize your look with wings, chat tags, hats, player glows, nicknames, heads, and item reskins." }
  ],
  packages: [
    // ---------- Paid Ranks (Squid -> Dolphin -> Guardian -> Turtle Master) ----------
    { id: 101, category: 1, name: "Squid", price: 7.99, tier: 1, color: "#5eead4", image: "assets/img/rank-squid.webp",
      short: "Great starter paid rank with 5 homes, 4 vaults, and 40 chest shops.",
      perks: [
        "5 Set Homes & 12 Auction House Listings",
        "4 Player Vaults & 40 Chest Shops",
        "Access to /craft, /feed, /heal & /ec"
      ] },
    { id: 102, category: 1, name: "Dolphin", price: 14.99, tier: 2, color: "#38bdf8", popular: true, image: "assets/img/rank-dolphin.webp",
      short: "Most popular rank with 8 vaults, 60 chest shops, /glow & a Seaweed key.",
      perks: [
        "8 Set Homes & 14 Auction House Listings",
        "8 Player Vaults & 60 Chest Shops",
        "Access to /craft, /ptime, /feed, /glow, /heal & /ec",
        "1× Seaweed Crate Key included"
      ] },
    { id: 103, category: 1, name: "Guardian", price: 24.99, tier: 3, color: "#f59e0b", image: "assets/img/rank-guardian.webp",
      short: "10 vaults, 6 player warps, 80 chest shops, /nick, /anvil & 3 Seaweed keys.",
      perks: [
        "10 Set Homes & 16 Auction House Listings",
        "10 Player Vaults, 6 Player Warps & 80 Chest Shops",
        "Access to /craft, /glow, /anvil, /ptime, /nick, /heal, /near & /ec",
        "3× Seaweed Crate Keys included"
      ] },
    { id: 104, category: 1, name: "Turtle Master", price: 34.99, tier: 4, color: "#4ade80", image: "assets/img/rank-turtle-master.webp",
      short: "Top server rank with INFINITE fly time, 15 vaults, 120 shops & 5 Seaweed keys.",
      perks: [
        "INFINITE Fly Time",
        "12 Set Homes & 20 Auction House Listings",
        "15 Player Vaults, 8 Player Warps & 120 Chest Shops",
        "Access to /smelt, /craft, /ptime, /anvil, /feed, /repair, /near, /enderchest, /nick, /heal & /glow",
        "5× Seaweed Crate Keys included"
      ] },

    // ---------- Scutes (Custom Scute Shop Currency) ----------
    { id: 501, category: 2, name: "750 Scutes", price: 4.99, color: "#86efac",
      short: "Spend in the custom Scute Shop on perks, flight & upgrades.",
      perks: ["750 Scutes delivered instantly", "Redeemable in our custom Scute Shop", "Stackable with vote & crate Scutes"] },
    { id: 502, category: 2, name: "1,800 Scutes", price: 9.99, color: "#2dd4bf",
      short: "Great value pack for Scute Shop upgrades & perks.",
      perks: ["1,800 Scutes delivered instantly", "Redeemable across all Scute Shop tiers", "Instant automatic delivery"] },
    { id: 503, category: 2, name: "3,500 Scutes", price: 19.99, color: "#ffc857", popular: true,
      short: "Most popular Scute pack for major shop upgrades.",
      perks: ["3,500 Scutes delivered instantly", "Great for claim blocks, flight time & spawners", "Instant automatic delivery"] },
    { id: 504, category: 2, name: "6,500 Scutes", price: 34.99, color: "#fb923c",
      short: "Heavy Scute stash for serious builders & grinders.",
      perks: ["6,500 Scutes delivered instantly", "Unlock high-tier Scute Shop items & boosters", "Instant automatic delivery"] },
    { id: 505, category: 2, name: "10,000 Scutes", price: 49.99, color: "#fb7185",
      short: "Maximum Scute vault with the best value per dollar.",
      perks: ["10,000 Scutes delivered instantly", "Best value per dollar in the store", "Instant automatic delivery"] },

    // ---------- Crate Keys ----------
    { id: 201, category: 3, name: "Cosmetic Crate Key", price: 5.00, color: "#c084fc",
      short: "Unlock exclusive wings, hats, chat tags, player glows, heads & reskins.",
      perks: [
        "1× Cosmetic Crate Key at /warp crates",
        "Chance for Wings, Hats, Chat Tags & Player Glows",
        "Includes Custom Heads & Item Reskins"
      ] },
    { id: 202, category: 3, name: "Seaweed Crate Key", price: 7.00, color: "#2dd4bf", popular: true,
      short: "Diamond Seaweed gear, Sheep Spawner, Seaweed Tag & Sponge Key chance.",
      perks: [
        "1× Seaweed Crate Key at /warp crates",
        "Diamond Seaweed Armor (Prot II, Unb II) & Tools (Sharp III / Eff III Fort I)",
        "Seaweed Tag, Sheep Spawner, 3× Safari Nets & 32 Diamonds",
        "10–25m Flight Time, 500–1k Claim Blocks, $10k–$25k Satchels, 75–125 Scutes & Sponge Key"
      ] },
    { id: 203, category: 3, name: "Sponge Crate Key", price: 9.00, color: "#fbbf24",
      short: "Max Netherite Sponge gear (Prot IV / Mending), Blaze & Piglin Spawners & big Scutes.",
      perks: [
        "1× Sponge Crate Key at /warp crates",
        "Netherite Sponge Armor (Prot IV, Unb III, Mending, FF IV, Resp III)",
        "Netherite Sponge Tools (Sharp V Fire II, Eff V Fort III & Silk Touch)",
        "Sponge Tag, Blaze & Piglin Spawners, 30–45m Flight, 1.5k–2.5k Claims, $50k–$75k Satchels & 100–150 Scutes"
      ] },
    { id: 204, category: 3, name: "Limited Edition Crate Key", price: 15.00, color: "#fb7185",
      short: "Seasonal limited-time crate with exclusive rare collectibles & top-tier rewards.",
      perks: [
        "1× Limited Edition Crate Key at /warp crates",
        "Seasonal exclusive gear, collectibles & cosmetics",
        "High-tier Scute drops, Spawners & rare tags",
        "Available only during the current season"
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
      perks: ["Access to /heads decorative catalog", "Great for builds, towns & shops"] }
  ],
  recent: [
    { user: "ShellShocked", item: "Turtle Master", ago: "4m" },
    { user: "KelpQueen", item: "Limited Edition Key", ago: "18m" },
    { user: "Turtlenator", item: "Dolphin Rank", ago: "41m" },
    { user: "SandyToes", item: "Sponge Crate Key", ago: "1h" },
    { user: "CoralCraft", item: "3,500 Scutes", ago: "2h" }
  ],
  topCustomer: { user: "KelpQueen", label: "Top supporter this month" }
};
