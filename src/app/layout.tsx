import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { BackNavigation } from "@/components/BackNavigation";
import { TabFocus } from "@/components/TabFocus";
import { site } from "@/content/site";
import { geistMono, geistSans } from "@/lib/fonts";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const title = `${site.name} | ${site.role}`;

// Enables the scroll reveal and scrollbar styles before the first paint. If the app script never
// starts (e.g. it fails to load), the content and the browser's
// own scrollbar are shown again after a few seconds.
const revealScript = `var d=document.documentElement;d.dataset.js="";d.dataset.scrollbar="";setTimeout(function(){if(!window.__revealReady){d.removeAttribute("data-js");d.removeAttribute("data-scrollbar")}},6000)`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.fullName, url: siteUrl }],
  creator: site.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0e",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // data-scroll-behavior: links between pages jump to the top instead of scrolling there smoothly.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
        {children}
        <BackNavigation />
        <TabFocus />
      </body>
    </html>
  );
}
