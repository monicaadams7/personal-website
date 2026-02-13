import type { Metadata } from "next";
import { Inter, EB_Garamond, DM_Serif_Display } from "next/font/google";
import "./globals.css";

/* Neue Haas Unica stand-in — swap with the real thing if licensed */
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

/* EB Garamond — editorial serif */
const ebGaramond = EB_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800"],
});

/* DM Serif Display — experience cards */
const dmSerif = DM_Serif_Display({
  variable: "--font-card",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Monica Adams",
  description: "Monica Adams — Student, Scientist, UCLA 2027",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${ebGaramond.variable} ${dmSerif.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
