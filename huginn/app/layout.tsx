import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Instrument_Serif, JetBrains_Mono, Noto_Sans_Runic } from "next/font/google";
import "./globals.css";

// Familjen Grotesk for all text; Instrument Serif marks emphasis;
// JetBrains Mono for labels and code; the runic font only draws ᚺ.
const familjen = Familjen_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-familjen" });
const instrument = Instrument_Serif({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-instrument" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-jetbrains" });
const runic = Noto_Sans_Runic({ subsets: ["runic"], weight: "400", variable: "--font-runic" });

export const metadata: Metadata = {
  title: { default: "Huginn · Sistem Tasarımı", template: "%s · Huginn" },
  description: "Sistem tasarımını senaryolarla, diyagramlarla ve adım adım hesaplarla anlatan Türkçe rehber.",
};

// Built for screens at least 768px wide; phones get a scaled-down 768px page.
export const viewport: Viewport = { width: 768, initialScale: undefined };

// Runs before the first paint, so a chosen light theme does not flash.
const THEME_INIT = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="tr"
      className={`${familjen.variable} ${instrument.variable} ${mono.variable} ${runic.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        {children}
      </body>
    </html>
  );
}
