/* ==========================================================
   Turtle Club MC — Site configuration
   Edit this file only. No secrets belong here: the Tebex
   "public token" is designed to be public (read-only + basket
   creation). NEVER put the Tebex private/secret key here.
   ========================================================== */
window.TC_CONFIG = Object.freeze({
  serverName: "Turtle Club MC",
  serverIp: "play.turtleclubmc.net",
  bedrockPort: 19132,
  version: "Java & Bedrock 1.21+",
  discordUrl: "https://discord.gg/GKmPrWDnz2",
  supportEmail: "support@turtleclubmc.net",
  currency: "USD",
  locale: "en-US",

  // Operator of the server (shown in legal pages). Replace with the real
  // legal name / trading name of the owner before going live.
  legalOwner: "Turtle Club MC",
  legalCountry: "United States",
  legalLastUpdated: "December 12, 2026",

  // ---------- Tebex ----------
  // mode "demo"  -> uses local sample data (assets/js/store-data.js), checkout is simulated.
  // mode "live"  -> uses Tebex Headless API with the public token below.
  tebex: {
    mode: "demo",                         // switch to "live" once packages are created in Tebex
    publicToken: "15jy1-7cd8f91f423648722f822507930b2b2cb91e000a",
    apiBase: "https://headless.tebex.io/api",
    completeUrl: "https://jonasbuilds.me/turtleclub/store.html?status=complete",
    cancelUrl: "https://jonasbuilds.me/turtleclub/store.html?status=cancel"
  },

  // Live player counter (public status API, no keys).
  statusApi: "https://api.mcsrvstat.us/3/",
  // Community goal shown in the store sidebar (demo values).
  goal: { title: "Monthly server costs", current: 182, target: 250 }
});
