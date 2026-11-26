import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import SmoothScroll from "./smooth-scroll";
import { Suspense } from "react";
import Reveal from "./reveal";
import { SITE_URL } from "./nav-links";
import { SiteSchema } from "./schema";
import { SiteFooter, SiteHeader } from "./site-chrome";

// Fonts ship with the code (npm packages) instead of being downloaded from Google during the build:
// builds don't depend on Google, and it avoids a Turbopack bug with some Google font URLs on build servers.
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
  verification: { google: "pmK-APc0y5rcHqBFxZf1I0cV-fCjoCMq91VhyhNxbEY" }, // Google Search Console ownership tag
};

// Google Tag Manager container (Google Analytics is set up inside it). Production only, so local testing doesn't count as visits.
const GTM_ID = "GTM-WTVZLFXV";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${archivo.variable} h-full antialiased`}
    >
      {/* extensions inject attributes into <body>; don't flag those as hydration errors */}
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
            {/* Google's standard GTM snippet: the "gtm.js" event is what fires "All Pages" triggers */}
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
