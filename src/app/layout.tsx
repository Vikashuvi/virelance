import type { Metadata } from "next";
import { Caveat, IM_Fell_DW_Pica, Manrope } from "next/font/google";
import { VirelancePreloader } from "@/components/VirelancePreloader";
import { TransitionProvider } from "@/components/PageTransition";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const imFellDwPica = IM_Fell_DW_Pica({
  variable: "--font-im-fell",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-scribble",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Virelance — Design System",
  description:
    "Brand design system for Virelance, a digital marketing agency. Built with Manrope for headings, IM Fell DW Pica for paratext, and a White & Purple-led palette.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${imFellDwPica.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-purple-600 selection:text-white">
        <TransitionProvider>
          <VirelancePreloader>{children}</VirelancePreloader>
        </TransitionProvider>
      </body>
    </html>
  );
}
