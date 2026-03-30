import type { Metadata } from "next";
import { Crimson_Text } from "next/font/google";
import "./globals.css";

const crimsonText = Crimson_Text({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-crimson",
});

export const metadata: Metadata = {
  title: "Portfolio - Elena Bollini | Web Developer",
  description: "Portfolio website of Elena Bollini, a passionate web developer seeking new opportunities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${crimsonText.variable}`}>
      <body className="min-h-full flex flex-col font-serif">{children}</body>
    </html>
  );
}
