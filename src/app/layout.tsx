import type { Metadata } from "next";
import { VT323 } from "next/font/google";
import { TerminalWindow } from "@/components/terminal-window";
import { siteUrl } from "@/seo";
import "./globals.css";

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  robots: { "max-image-preview": "large" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={vt323.variable}>
      <body>
        <TerminalWindow>{children}</TerminalWindow>
      </body>
    </html>
  );
}
