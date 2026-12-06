import PWA from "@/components/PWA";
import Tabs from "@/components/Tabs";
import BackButton from "@/components/BackButton";
import "./globals.css";

import { Noto_Sans_Devanagari, Noto_Serif_Devanagari, Rozha_One } from "next/font/google";

const sans = Noto_Sans_Devanagari({ subsets: ["devanagari", "latin"], weight: ["400", "600", "700"] });
const serif = Noto_Serif_Devanagari({ subsets: ["devanagari", "latin"], weight: ["500", "600", "700"], variable: "--font-serif" });
const title = Rozha_One({ subsets: ["devanagari", "latin"], weight: "400", variable: "--font-title" });
export const metadata = {
  title: "चालीसा संग्रह | Chalisa Sangrah",
  description: "Collection of Hindu devotional chalisas in Hindi",
  applicationName: "चालीसा संग्रह",
  appleWebApp: { capable: true, title: "चालीसा", statusBarStyle: "default" },
  icons: { icon: "/icon-192", apple: "/icon-192" },
};

export const viewport = {
  themeColor: "#e65100",
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body className={`${sans.className} ${serif.variable} ${title.variable}`}>
        <header className="header">
  <BackButton />
  <a href="/">🕉️ चालीसा संग्रह</a>
</header>
<Tabs />
        <main className="container">{children}</main>
        <footer className="footer">जय श्री राम 🙏</footer>
          <PWA />
      </body>
    </html>
  );
}