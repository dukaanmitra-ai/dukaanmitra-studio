import { Metadata } from 'next';
import OriginalServices from "@/styles/original/Services";

export const metadata: Metadata = {
    title: "MSME & Enterprise Solutions | DukaanMitra Studio",
    description: "Explore DukaanMitra Studio engineering capabilities by AEMY Intelligence Labs: MitraOS WhatsApp Retail OS, Frontier Munim Jewellery ERP, Royal D2C Storefronts, Next.js 16 platforms, 3D WebGL, SEO/AEO, and AI Agent workflows.",
    keywords: [
        "DukaanMitra Studio services",
        "MitraOS WhatsApp Retail OS",
        "Frontier Munim Jewellery ERP",
        "Royal D2C Engine",
        "Next.js development Kanpur India",
        "AEO & Local SEO India",
        "e-commerce storefront UPI QR"
    ],
    alternates: {
        canonical: "https://dukaanmitra.in/services/",
    },
    openGraph: {
        title: "MSME & Enterprise Solutions | DukaanMitra Studio",
        description: "Turnkey WhatsApp-first storefronts, Munim Jewellery ERP, Royal D2C commerce, Next.js 16, and AEO engineered by AEMY Intelligence Labs.",
        url: "https://dukaanmitra.in/services/",
        images: [
            {
                url: "https://dukaanmitra.in/brand-logo.svg",
                width: 1200,
                height: 1200,
                alt: "DukaanMitra Studio Engineering Capabilities"
            }
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "MSME & Enterprise Solutions | DukaanMitra Studio",
        description: "Premium web development services: SaaS, MVPs, MVC architecture, custom websites, React & Next.js, 3D experiences, e-commerce, SEO.",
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
            "name": "Services",
            "item": "https://dukaanmitra.in/services"
        }
    ]
};

const jsonLdService = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Web Development and Digital Services",
    "provider": {
        "@type": "Organization",
        "name": "DukaanMitra Digital Agency"
    },
    "areaServed": {
        "@type": "Place",
        "name": "Worldwide"
    },
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Web Development Services",
        "itemListElement": [
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Custom Website Development"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "SaaS Platform Development"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "MVP Builds for Startups"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "MVC Architecture Consulting"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "3D Web Experiences"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "E-commerce Development"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "SEO Optimization"
                }
            }
        ]
    }
};

export default function ServicesPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }}
            />
            <OriginalServices />
        </>
    );
}
