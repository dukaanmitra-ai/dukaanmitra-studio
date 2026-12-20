import { Metadata } from 'next';
import OriginalContact from "@/styles/original/Contact";

export const metadata: Metadata = {
    title: "Contact DukaanMitra Studio | AEMY Intelligence Labs (Kanpur)",
    description: "Contact DukaanMitra Studio & AEMY Intelligence Labs (UDYAM-UP-43-0216729, Kanpur) via WhatsApp or hello@dukaanmitra.in to launch MitraOS, DukaanMitra Munim Jewellery ERP, Dukan Doctor starter kits, or custom Next.js storefronts.",
    keywords: [
        "contact DukaanMitra Studio",
        "AEMY Intelligence Labs Kanpur",
        "DukaanMitra Munim ERP demo",
        "Dukan Doctor starter kit order",
        "Kanpur Unnao jewellers website demo",
        "Next.js storefront consultation"
    ],
    alternates: {
        canonical: "https://dukaanmitra.in/contact/",
    },
    openGraph: {
        title: "Contact DukaanMitra Studio | AEMY Intelligence Labs",
        description: "Book a live walkthrough for MitraOS, Frontier Munim Jewellery ERP, Royal D2C Engine, or Dukan Doctor Starter Kits.",
        url: "https://dukaanmitra.in/contact/",
        images: [
            {
                url: "https://dukaanmitra.in/brand-logo.svg",
                width: 1200,
                height: 1200,
                alt: "Contact DukaanMitra Studio"
            }
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Contact DukaanMitra Studio | AEMY Intelligence Labs",
        description: "Reach DukaanMitra Studio in Kanpur for Bharat MSME storefronts, Jewellery ERP, and AI systems.",
        images: ["https://dukaanmitra.in/brand-logo.svg"],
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
        },
        {
            "@type": "ListItem",
            "position": 2,
            "name": "Contact",
            "item": "https://dukaanmitra.in/contact"
        }
    ]
};

const jsonLdContactPage = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact DukaanMitra Studio — AEMY Intelligence Labs",
    "description": "Reach DukaanMitra Studio in Kanpur for MitraOS, Frontier Munim Jewellery ERP, Dukan Doctor starter kits, and Royal D2C storefronts.",
    "url": "https://dukaanmitra.in/contact/",
    "mainEntity": {
        "@type": "Organization",
        "name": "DukaanMitra Studio · AEMY Intelligence Labs",
        "email": "hello@dukaanmitra.in",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Kanpur",
            "addressRegion": "Uttar Pradesh",
            "addressCountry": "IN"
        }
    }
};

export default function ContactPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdContactPage) }}
            />
            <OriginalContact />
        </>
    );
}
