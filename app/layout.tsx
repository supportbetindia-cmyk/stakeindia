import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import Reveal from "@/components/motion/reveal";
import SmoothScroll from "@/components/motion/smooth-scroll";
import { SiteSchema } from "@/components/seo/schema";
import { GOOGLE_SITE_VERIFICATION, GTM_ID, SITE_URL } from "@/config/site";
import "./globals.css";


const archivo = localFont({
  src: [
    // one variable file per style covers every weight (we use 600–800); italic is for the sports page headings
    { path: "../node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), // turns "/blog/x/" in canonical and share tags into full https:// addresses
  title: "Stake India Sports Betting App & Live Sports Odds | Login Now",
  description:
    "Explore the Stake India website, download the Stake India app, access your Stake India account and discover sportsbook features, sports and gaming options online.",
  verification: { google: GOOGLE_SITE_VERIFICATION },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${archivo.variable} h-full antialiased`}>
    
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <SiteSchema />
        <SmoothScroll />
        <SiteHeader />
        {children}
        <SiteFooter />
        <Suspense>
          <Reveal />
        </Suspense>
      
        {process.env.NODE_ENV === "production" && (
          <>
            <Script id="gtm-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});`}
            </Script>
            <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
          </>
        )}
      </body>
    </html>
  );
}
