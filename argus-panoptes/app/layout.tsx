import type { Metadata } from "next";
import { Bricolage_Grotesque, Source_Sans_3, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin", "latin-ext"] });
const body = Source_Sans_3({ variable: "--font-body", subsets: ["latin", "latin-ext"] });
const code = IBM_Plex_Mono({ variable: "--font-code", subsets: ["latin", "latin-ext"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: {
    default: "Argus Panoptes · Data Structures & Algorithms",
    template: "%s · Argus Panoptes",
  },
  description:
    "Data structures, algorithms ve mülakat pattern'larını Türkçe, senaryolarla ve altı dilde (TypeScript, Python, Go, Rust, C++, Java) çalışan kodla anlatan rehber.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body className={`${display.variable} ${body.variable} ${code.variable} antialiased min-h-screen bg-background font-sans`}>
        <Navbar />
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
