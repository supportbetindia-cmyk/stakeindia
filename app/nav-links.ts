// Site links shared by the header nav, the mobile menu, the footer, the sitemap and the schema markup.

// Live site address used in canonical tags, sitemap.xml, robots.txt and schema markup. NEXT_PUBLIC_SITE_URL overrides it (e.g. for a staging domain).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.stakeindia.co").replace(/\/$/, "");

// [menu label, href, short navbar label]
export const guides = [
  ["Home", "/", "Home"],
  ["Sports Betting", "/online-sports-betting/", "Sports"],
  ["Football Betting", "/football-betting/", "Football"],
  ["Soccer Betting", "/soccer-betting/", "Soccer"],
  ["Tennis Betting", "/tennis-betting/", "Tennis"],
  ["Basketball Betting", "/basketball-betting/", "Basketball"],
  ["Horse Racing Betting", "/horse-racing-betting/", "Racing"],
  ["Online Casino", "/online-casino/", "Casino"],
  ["Blog", "/blog/", "Blog"],
  ["About Stake India", "/about-stake-india/", "About"],
];

// home-page sections: link with plain <a> so Lenis smooth-scrolls them when already on the home page
