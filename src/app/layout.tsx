import { site } from "@/lib/site";
async function Registration() {
  const d = await site();
  return (
    <address className="legalIDs">
      <strong>Levroun India Private Limited</strong>
      <span>CIN · U62099TZ2026PTC041097</span>
      <span>GSTIN · {d.gstin}</span>
      <span>DPIIT recognised startup · DIPP297116</span>
    </address>
  );
}
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./studio.css";
import "./cinema.css";
import "./journey.css";
import "./altitude.css";
import "./destinations.css";
import "./photo.css";
import "./creative.css";
import "./aboutPromo.css";
import "./scrollCards.css";
import "./serviceFlight.css";
import "./studioEdition.css";
import "./polish.css";
import MainLayout from "@/layouts/MainLayout";
import Script from "next/script";

const editorial=localFont({ src:"./fonts/Newsreader.woff2",style:"italic",weight:"200 800",variable:"--font-editorial",display:"swap",preload:false });
const inter = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  metadataBase: new URL("https://www.levroun.com"),
  title: {
    default: "LEVROUN INDIA | IT Services & Social Media Production in Erode",
    template: "%s | LEVROUN INDIA",
  },
  description:
    "Levroun India provides retail billing systems, e-commerce development, business websites and social media production from Erode, Tamil Nadu.",
  authors: [{ name: "LEVROUN INDIA" }],
  creator: "LEVROUN INDIA",
  publisher: "LEVROUN INDIA",

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.levroun.com",
    siteName: "LEVROUN INDIA",
    title: "LEVROUN INDIA | IT Services & Social Media Production in Erode",
    description:
      "Building What's Next. LEVROUN INDIA crafts custom software, AI automation, and social media production for ambitious businesses.",
    images: [
      {
        url: "/image/levroun-logo.png",
        width: 1200,
        height: 630,
        alt: "LEVROUN INDIA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LEVROUN INDIA | Building What's Next",
    description:
      "Custom software, AI solutions, and social media production for startups and enterprises. Erode, Tamil Nadu.",
    images: ["/image/levroun-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
  classification: "IT & Software Engineering",
  referrer: "origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const origin = "https://www.levroun.com";
  const business = await site();
  const entity = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": origin + "/#company",
        name: "Levroun India",
        legalName: "Levroun India Private Limited",
        telephone: business.phone,
        email: business.email,
        taxID: business.gstin,
        identifier: [
          {
            "@type": "PropertyValue",
            propertyID: "CIN",
            value: "U62099TZ2026PTC041097",
          },
          {
            "@type": "PropertyValue",
            propertyID: "DPIIT",
            value: "DIPP297116",
          },
        ],
        sameAs: [
          "https://www.linkedin.com/company/levroun-india/",
          "https://www.instagram.com/levroun.india/",
          "https://www.goodfirms.co/company/levroun-india-private-limited",
        ],
        url: origin + "/",
        logo: origin + "/brand.jpg",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Erode",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
        areaServed: ["Erode", "Coimbatore", "Salem"],
        knowsAbout: [
          "POS billing systems and hardware",
          "E-commerce development",
          "Product photography and videography",
          "Digital marketing and paid advertising",
          "Logo and poster design",
          "Software development",
          "Corporate film production",
          "Web development",
          "Mobile app development",
          "Business automation",
          "Content creation",
          "Social media handling",
          "Reels and post shooting",
          "Podcast hosting",
          "Rebranding",
        ],
      },
      {
        "@type": "WebSite",
        "@id": origin + "/#site",
        name: "Levroun India",
        url: origin + "/",
        inLanguage: "en-IN",
        publisher: { "@id": origin + "/#company" },
      },
    ],
  };
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(entity).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={`${inter.variable} ${editorial.variable} font-sans`}>
        <MainLayout registration={<Registration />}>{children}</MainLayout>

        {process.env.NEXT_PUBLIC_GTM_ID &&
          process.env.NEXT_PUBLIC_GTM_ID !== "GTM-XXXXXXX" && (
            <Script id="gtm" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID}');`}
            </Script>
          )}
      </body>
    </html>
  );
}
