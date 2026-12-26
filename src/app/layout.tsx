import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

import { SITE } from "@/config/site";

import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: { default: `${SITE.name} | Quick browser games`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f7b801",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-ink">
        <header className="bg-ink px-1 sm:px-5">
          <Link href="/" className="inline-block outline-offset-0 focus-visible:outline-gold">
            <Image
              src="/logo.svg"
              alt={SITE.name}
              width={386}
              height={72}
              priority
              className="h-14 w-auto sm:h-18"
            />
          </Link>
        </header>
        {children}
      </body>
    </html>
  );
}
