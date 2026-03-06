import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pyroglobal.com"),
  title: "PyroGlobal Biomass and Solid Energy Solutions",
  description:
    "Reliable Biomass and Solid Energy Supplier. Premium industrial fuel products engineered for maximum efficiency. Sawdust, wood chips, coal, and biomass pellets.",
  keywords: [
    "biomass fuel supplier",
    "solid energy solutions",
    "sawdust supplier",
    "wood chips bulk",
    "pinewood pellets",
    "coconut shell briquettes",
    "rice husk briquettes",
    "indonesian coal",
    "african coal",
    "fly ash supplier",
    "bottom ash",
    "industrial heating fuels",
    "premium solid biofuels",
  ],
  authors: [{ name: "Sharmithra Enterprises Pvt Ltd" }],
  openGraph: {
    type: "website",
    url: "https://www.pyroglobal.com",
    title: "PyroGlobal | Biomass & Solid Energy",
    description: "Premium industrial fuel products in bulk and retail quantities worldwide.",
    siteName: "PyroGlobal",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PyroGlobal Biomass and Solid Energy Facility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PyroGlobal | Biomass & Solid Energy",
    description: "Premium industrial fuel products in bulk and retail quantities worldwide.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.pyroglobal.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.pyroglobal.com/#organization",
      "name": "Pyro Global Biomass and Solid Energy Solutions",
      "legalName": "Sharmithra Enterprises Pvt Ltd",
      "url": "https://www.pyroglobal.com",
      "logo": "https://www.pyroglobal.com/images/logo.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-9942590200",
        "contactType": "sales",
        "email": "sharmithraenterprises@gmail.com",
        "areaServed": "IN",
        "availableLanguage": "en"
      }
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://www.pyroglobal.com/#localbusiness",
      "name": "Pyro Global Biomass and Solid Energy Solutions",
      "image": "https://www.pyroglobal.com/images/logo.png",
      "telephone": "+91-8610150880",
      "email": "sharmithraenterprises@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Kochi",
        "addressRegion": "Kerala",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.pyroglobal.com/#website",
      "url": "https://www.pyroglobal.com",
      "name": "PyroGlobal",
      "publisher": {
        "@id": "https://www.pyroglobal.com/#organization"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Azeret+Mono:wght@400;500;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
