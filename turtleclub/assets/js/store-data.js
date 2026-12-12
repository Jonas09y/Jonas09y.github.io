/* ==========================================================
   Turtle Club MC — Store Catalogue (Demo / Tebex-Ready)
   Mirrors the Tebex Headless API shape (categories -> packages)
   using the server's real ranks, Scutes, crates, and cosmetics.
   ========================================================== */
window.TC_DEMO_DATA = {
  categories: [
    { id: 1, slug: "ranks", name: "Ranks", icon: "crown",
      description: "Lifetime paid ranks: Nautilus, Squid, Dolphin, Guardian, and Turtle Master. Unlock homes, claims, flight perks, shops, and kits." },
    { id: 2, slug: "scutes", name: "Scutes", icon: "heart",
      description: "Premium currency for the in-game Scute Shop: flight time, claim blocks, homes, chest shops, sell wands, unbreakable tools, safari nets, spawners & boosters." },
    { id: 3, slug: "keys", name: "Crate Keys", icon: "key",
      description: "Open crates at /warp crates for custom tools, armor, flight time, spawners, Entropy Crystals, Zeta Tier loot, collectibles, and Scutes." },
    { id: 4, slug: "cosmetics", name: "Cosmetics", icon: "sparkle",
      description: "Stand out on the reef with custom wings, hats, glow effects, name colors, nicknames, MC models, and heads." },
    { id: 5, slug: "bundles", name: "Bundles", icon: "gift",
      description: "Value packs combining lifetime ranks, Scute packs, crate keys, and global boosters." }
  ],
  packages: [
    // ---------- Paid Ranks (Nautilus -> Squid -> Dolphin -> Guardian -> Turtle Master) ----------
    { id: 101, category: 1, name: "Nautilus", price: 9.99, tier: 1, color: "#7dd3fc",
      short: "Entry paid rank with extra homes, claims, and starter perks.",
      perks: ["[Nautilus] chat prefix & name color", "5 extra /sethome slots & +2,500 claim blocks", "3 max chest shops & 5 Auction House listings", "Access to /craft & /hat", "30 min Flight Time voucher + 1× Crate Key", "Nautilus Discord role"] },
    { id: 102, category: 1, name: "Squid", price: 19.99, tier: 2, color: "#5eead4",
      short: "Built for active farmers, fishers, and traders.",
      perks: ["Everything in Nautilus", "[Squid] prefix & custom /nick colors", "8 extra /sethome slots & +6,000 claim blocks", "6 max chest shops & 10 Auction House listings", "Access to /echest & /anvil", "1h Flight Time + 2× Crate Keys + Glow effect"] },
    { id: 103, category: 1, name: "Dolphin", price: 34.99, tier: 3, color: "#38bdf8", popular: true,
      short: "Most popular rank for builders, traders & dungeon runners.",
      perks: ["Everything in Squid", "[Dolphin] gradient prefix & custom wings", "12 extra /sethome slots & +12,000 claim blocks", "10 max chest shops & 15 AH listings", "Sell Wand & Safari Net starter voucher", "2h Flight Time + 3× Crate Keys + 1× Dungeon Key"] },
    { id: 104, category: 1, name: "Guardian", price: 54.99, tier: 4, color: "#f59e0b", sale: 0.15,
      short: "High-tier perks, spawner access, and rare crate keys.",
      perks: ["Everything in Dolphin", "[Guardian] animated prefix & MC Models access", "18 extra /sethome slots & +25,000 claim blocks", "15 max chest shops & 25 AH listings", "1× Entropy Crystal Key + 1× Zeta Tier Key", "4h Flight Time + 500 Bonus Scutes"] },
    { id: 105, category: 1, name: "Turtle Master", price: 89.99, tier: 5, color: "#4ade80",
      short: "The pinnacle rank of Turtle Club MC.",
      perks: ["Everything in Guardian", "[Turtle Master] legendary prefix & exclusive Wings", "25 extra /sethome slots & +50,000 claim blocks", "25 max chest shops & 40 AH listings", "Unbreakable Tool Voucher + 1× Global Booster", "2× Zeta Tier Keys + 1,200 Bonus Scutes + Priority Join"] },

    // ---------- Scutes (Scute Shop Currency) ----------
    { id: 501, category: 2, name: "500 Scutes", price: 4.99, color: "#86efac",
      short: "Spend in /scuteshop on flight time, claims, homes & more.",
      perks: ["500 Scutes delivered instantly", "Use for Flight Time, Claim Blocks & Player Homes", "Works for Cosmetics, Safari Nets & Vouchers"] },
    { id: 502, category: 2, name: "1,200 Scutes", price: 9.99, color: "#2dd4bf",
      short: "Includes +200 bonus Scutes for upgrades & crate keys.",
      perks: ["1,200 Scutes (+20% bonus)", "Great for Sell Wands, Max Chest Shops & AH Listings", "Stackable with all in-game Scute Shop items"] },
    { id: 503, category: 2, name: "2,800 Scutes", price: 19.99, color: "#ffc857", popular: true,
      short: "Best-selling pack for spawners, unbreakable tools & boosters.",
      perks: ["2,800 Scutes (+40% bonus)", "Enough for Unbreakable Tool upgrades or Spawners", "Redeemable for Global Boosters & Zeta Keys"] },
    { id: 504, category: 2, name: "6,000 Scutes", price: 39.99, color: "#fb7185", sale: 0.15,
      short: "Massive Scute vault for hardcore builders & grinders.",
      perks: ["6,000 Scutes (+50% bonus)", "Unlock high-tier Spawners, Boosters & Collectibles", "Includes Supporter badge in Discord"] },

    // ---------- Crate Keys ----------
    { id: 201, category: 3, name: "Beach Crate Key ×3", price: 4.49, color: "#7dd3fc",
      short: "Custom tools, armor, rare blocks, flight time & Scutes.",
      perks: ["3× Beach Crate Keys at /warp crates", "Chance for Flight Time, Rare Blocks & Scutes", "Tools, Armor & Collectibles"] },
    { id: 202, category: 3, name: "Entropy Crystal Key ×3", price: 7.99, color: "#2dd4bf", popular: true,
      short: "PyroMining & PyroFishing entropy, farming shards & enchants.",
      perks: ["3× Entropy Crystal Crate Keys", "Entropy Crystals & Custom Farming Shards", "High-tier Tools, Spawners & Sell Wands"] },
    { id: 203, category: 3, name: "Zeta Tier Key ×3", price: 12.99, color: "#fbbf24",
      short: "Top-tier Zeta loot, dungeon gear, spawners & vouchers.",
      perks: ["3× Zeta Tier Crate Keys", "Zeta-tier Custom Armor & Weapons", "Spawners, Unbreakable Vouchers & Huge Scute Drops"] },
    { id: 204, category: 3, name: "Dungeon Key Pack ×3", price: 6.99, color: "#fb7185",
      short: "Extra boss dungeon runs for custom swords, armor & loot.",
      perks: ["3× Boss Dungeon Keys", "Challenge timed dungeon bosses", "Chance for custom swords, armor & rare mob drops"] },

    // ---------- Cosmetics ----------
    { id: 301, category: 4, name: "Tropical Wings Pack", price: 6.99, color: "#fdba74", popular: true,
      short: "Custom animated beach & ocean wings.",
      perks: ["3 exclusive wing styles", "Toggle anytime via /cosmetics", "Visible in spawn, dungeons & overworld"] },
    { id: 302, category: 4, name: "Custom Hats & MC Models", price: 5.99, color: "#5eead4",
      short: "3D custom Minecraft models & beach hats.",
      perks: ["Unlock custom 3D hats & MC models", "Includes Turtle Shell Hat & Sun Hat", "Works alongside your armor"] },
    { id: 303, category: 4, name: "Glow & Name Colors", price: 3.99, color: "#f9a8d4",
      short: "Stand out with player glow outlines and chat colors.",
      perks: ["Full RGB /glow color selector", "Custom name color in tab & chat", "Toggle anytime"] },
    { id: 304, category: 4, name: "Nickname & Heads Pack", price: 4.49, color: "#a78bfa",
      short: "Custom /nick formatting plus decorative heads.",
      perks: ["Formatted /nick command", "Access to decorative /heads catalog", "Great for island & shop builds"] },

    // ---------- Bundles ----------
    { id: 401, category: 5, name: "Beach Starter Bundle", price: 14.99, color: "#5eead4", value: 19.47,
      short: "Nautilus rank + 500 Scutes + 3× Beach Crate Keys.",
      perks: ["Nautilus Rank (Lifetime)", "500 Scutes for /scuteshop", "3× Beach Crate Keys"] },
    { id: 402, category: 5, name: "Reef Grinder Bundle", price: 44.99, color: "#38bdf8", value: 57.97, popular: true,
      short: "Dolphin rank + 1,200 Scutes + Entropy & Zeta Keys.",
      perks: ["Dolphin Rank (Lifetime)", "1,200 Scutes", "3× Entropy Crystal Keys + 3× Zeta Tier Keys"] },
    { id: 403, category: 5, name: "Ultimate Turtle Bundle", price: 109.99, color: "#4ade80", value: 136.96,
      short: "Turtle Master rank + 2,800 Scutes + Wings + Global Booster.",
      perks: ["Turtle Master Rank (Lifetime)", "2,800 Scutes", "Tropical Wings Pack + 3× Zeta Keys + Global Booster"] }
  ],
  recent: [
    { user: "ShellShocked", item: "Dolphin Rank", ago: "4m" },
    { user: "KelpQueen", item: "2,800 Scutes", ago: "18m" },
    { user: "Turtlenator", item: "Zeta Tier Key ×3", ago: "41m" },
    { user: "SandyToes", item: "Nautilus Rank", ago: "1h" },
    { user: "CoralCraft", item: "Guardian Rank", ago: "2h" }
  ],
  topCustomer: { user: "KelpQueen", label: "Top supporter this month" }
};
