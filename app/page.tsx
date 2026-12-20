import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "DukaanMitra Studio — WhatsApp Retail OS, Jewellery ERP & Storefront Engine",
  description: "DukaanMitra Studio by AEMY Intelligence Labs (UDYAM-UP-43-0216729, Kanpur) delivers WhatsApp-first MitraOS storefronts, Dukan Doctor kits (₹1,199–₹2,499), DukaanMitra Munim Jewellery ERP, and 40+ AI-ready sector blueprints.",
  keywords: [
    "DukaanMitra Studio",
    "MitraOS WhatsApp Retail OS",
    "DukaanMitra Munim Jewellery ERP",
    "Dukan Doctor Starter Kits Kanpur",
    "AEMY Intelligence Labs UDYAM-UP-43-0216729",
    "WhatsApp GST Billing Software India",
    "Kanpur Unnao Jewellers Live Gold Rate Website",
    "TapSolar Rooftop Solar Platform",
    "Next.js Storefront Templates India",
    "UPI QR Reconciliation WhatsApp Invoice"
  ],
  alternates: {
    canonical: "https://dukaanmitra.in/",
  },
  openGraph: {
    title: "DukaanMitra Studio — Bharat MSME OS, Jewellery ERP & AI Systems",
    description: "Built in Kanpur by AEMY Intelligence Labs: Dukan Doctor kits from ₹1,199, WhatsApp MitraOS, Munim Jewellery ERP & 40+ live industry blueprints.",
    url: "https://dukaanmitra.in/",
    siteName: "DukaanMitra Studio",
    images: [
      {
        url: "https://dukaanmitra.in/brand-logo.svg",
        width: 1200,
        height: 1200,
        alt: "DukaanMitra Studio — Bharat MSME OS & AEMY Intelligence Labs"
      }
    ],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "DukaanMitra Studio — Bharat MSME OS, Jewellery ERP & AI Systems",
    description: "WhatsApp-first retail storefronts, Jewellery live-rate ERP, and Dukan Doctor starter kits (₹1,199–₹2,499) by AEMY Intelligence Labs.",
    images: ["https://dukaanmitra.in/brand-logo.svg"],
    creator: "@dukaanmitra",
    site: "@dukaanmitra",
  },
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://dukaanmitra.in"
    }
  ]
};

const jsonLdWebPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "DukaanMitra Studio — WhatsApp Retail OS, Jewellery ERP & Storefront Engine",
  "description": "DukaanMitra Studio by AEMY Intelligence Labs (UDYAM-UP-43-0216729, Kanpur) delivers WhatsApp-first MitraOS storefronts, Dukan Doctor starter kits (₹1,199–₹2,499), Frontier Munim Jewellery ERP, and Royal D2C systems.",
  "url": "https://dukaanmitra.in/",
  "image": "https://dukaanmitra.in/brand-logo.svg",
  "provider": {
    "@type": "Organization",
    "name": "AEMY Intelligence Labs (DukaanMitra Studio)",
    "url": "https://dukaanmitra.in"
  }
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is DukaanMitra Studio and AEMY Intelligence Labs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "DukaanMitra Studio is the storefront, interactive demo, and retail engineering hub built by AEMY Intelligence Labs (UDYAM-UP-43-0216729, Kanpur). It powers MitraOS, Dukan Doctor starter kits, Frontier Munim Jewellery ERP, and bespoke client platforms like TapSolar, PetsJanu, and Royal D2C Engine."
      }
    },
    {
      "@type": "Question",
      "name": "What do Dukan Doctor starter kits and MitraOS cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "DukaanMitra Studio offers transparent Bharat pricing starting at ₹1,199 INR for the Daily Packing Kit, ₹1,499 INR for Counter Setup + digital storefront, ₹2,499 INR for New Shop + MitraOS WhatsApp CRM, ₹4,999 INR for Frontier Munim Jewellery ERP, and ₹12,999 INR for full Royal D2C e-commerce storefronts."
      }
    },
    {
      "@type": "Question",
      "name": "What features are included in DukaanMitra Munim Jewellery ERP?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "DukaanMitra Munim (powered by Frontier) includes 3% GST jewellery billing, double-entry gold/silver khata, Girvi (pledge) ledgers, a live 24K/22K/18K gold and 999/925 silver rate calculator storefront, dynamic UPI QR reconciliation, and WhatsApp invoice delivery."
      }
    },
    {
      "@type": "Question",
      "name": "Does DukaanMitra Studio support Google Business Profile and AEO in Kanpur & Unnao?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Every DukaanMitra storefront ships with Core Web Vitals optimization, LocalBusiness & FAQ JSON-LD structured data, dynamic sitemaps, llms.txt context, and interactive Mimik product walkthroughs built for Google Search, Maps, and AI Answer Engines."
      }
    }
  ]
};

import OriginalHome from "@/styles/original/Home";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <OriginalHome />
    </>
  );
}
