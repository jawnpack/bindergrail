import type { Metadata } from "next";
import Script from "next/script";
import JsonLd from "@/components/JsonLd";
import { ogImage, ogImagePath } from "@/lib/seo/og";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bindergrail.com"),
  title: {
    default: "Binder Grail: Pokémon TCG market analysis and free tools",
    template: "%s | Binder Grail",
  },
  description:
    "Pokémon TCG market analysis, free collecting tools, and the Common Rare newsletter, for collectors on a budget. The data and tradeoffs, so you make the call.",
  openGraph: {
    siteName: "Binder Grail",
    type: "website",
    locale: "en_US",
    images: [ogImage({ variant: "hub" })],
  },
  twitter: {
    card: "summary_large_image",
    site: "@bindergrail",
    images: [ogImagePath({ variant: "hub" })],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WB2SCKMX"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Binder Grail",
              url: "https://bindergrail.com",
              description:
                "Pokémon TCG market analysis, free collecting tools, and the Common Rare newsletter, for collectors on a budget. The data and tradeoffs, so you make the call.",
            },
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Binder Grail",
              url: "https://bindergrail.com",
              logo: "https://bindergrail.com/images/binder_grail_logo.png",
              email: "hello@bindergrail.com",
              sameAs: ["https://commonrare.bindergrail.com"],
            },
          ]}
        />
        {children}
        {/* Analytics load after the page is idle so they never compete with
            first paint or hydration. */}
        <Script id="gtm" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WB2SCKMX');`}
        </Script>
        <Script
          id="ahrefs"
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="D346lQG5GYH5qgTyOGDJ0g"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
