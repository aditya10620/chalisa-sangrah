export default function manifest() {
  return {
    name: "चालीसा संग्रह",
    short_name: "चालीसा",
    description: "Collection of Hindu devotional chalisas and naam jaap",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fff8ec",
    theme_color: "#e65100",
    icons: [
      { src: "/icon-192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}