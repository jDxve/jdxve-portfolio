import type { Metadata } from "next";
import { Anton, Space_Grotesk, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  weight: ["600", "700"],
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "jDxve® — John Dave B. Bañas | Mobile & Full-Stack Engineer",
  description:
    "Mobile & Full-Stack Developer specializing in Flutter, Kotlin, NestJS, and AWS. Clean code, clean architecture, and production systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${caveat.variable} antialiased scroll-smooth overflow-x-clip`}
    >
      <body className="min-h-screen flex flex-col bg-surface text-ink font-sans overflow-x-clip selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
