import type { Metadata } from "next";
import { Anton, Plus_Jakarta_Sans, Dancing_Script } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const jakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
});

const dancingScript = Dancing_Script({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "COVA - Coffee For Slow Moments",
  description: "Specialty coffee, beautifully roasted and thoughtfully brewed.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${jakarta.variable} ${dancingScript.variable}`}
    >
      <body className="font-sans antialiased bg-[#11221e]">{children}</body>
    </html>
  );
}


