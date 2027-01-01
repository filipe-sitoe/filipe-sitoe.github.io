import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { BackNavigation } from "@/components/effects/BackNavigation";
import { TabFocus } from "@/components/effects/TabFocus";
import { site } from "@/content/site";
import { geist } from "@/lib/geist";
import { pageMetadata } from "@/lib/metadata";
import { prepareDocument } from "@/lib/page-start";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata({ title: `${site.name} | ${site.role}`, description: site.description, path: "/" }),
  metadataBase: new URL(siteUrl),
  applicationName: site.name,
  authors: [{ name: site.fullName, url: siteUrl }],
  creator: site.fullName,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0e",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={geist.variable} suppressHydrationWarning>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <script dangerouslySetInnerHTML={{ __html: `(${prepareDocument.toString()})()` }} />
        {children}
        <BackNavigation />
        <TabFocus />
      </body>
    </html>
  );
}
