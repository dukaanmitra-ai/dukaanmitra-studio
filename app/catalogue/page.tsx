import { Metadata } from "next";
import CatalogueView from "@/components/catalogue/CatalogueView";

export const metadata: Metadata = {
    title: "Official Business Catalogue | DukaanMitra Digital Agency",
    description: "Explore the DukaanMitra Business Catalogue: Our core capabilities (Next.js 16, SaaS MVPs, 3D WebGL, SEO/GEO), flagship client platforms including More Interior, Clarity Cartel, and our 5-phase operating framework. Download our official PDF catalogue.",
    keywords: [
        "DukaanMitra catalogue",
        "DukaanMitra business catalogue",
        "DukaanMitra portfolio",
        "More Interior website",
        "DukaanMitra case studies",
        "Next.js agency catalogue",
        "SaaS MVP agency India",
        "3D web development portfolio",
        "how DukaanMitra works",
        "digital agency capabilities"
    ],
    alternates: {
        canonical: "https://dukaanmitra.in/catalogue/",
    },
    openGraph: {
        title: "Official Business Catalogue | DukaanMitra Digital Agency",
        description: "Bespoke web development, SaaS platforms, 3D WebGL, and proven client platforms like More Interior. Download the official PDF catalogue.",
        url: "https://dukaanmitra.in/catalogue/",
        images: [
            {
                url: "https://dukaanmitra.in/mowglai-logo-new.jpg",
                width: 1200,
                height: 1200,
                alt: "DukaanMitra Official Business Catalogue"
            }
        ],
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: "Official Business Catalogue | DukaanMitra Digital Agency",
        description: "Explore what we do, our proven client platforms like More Interior, and how we function.",
        images: ["https://dukaanmitra.in/mowglai-logo-new.jpg"],
    }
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
            "name": "Business Catalogue",
            "item": "https://dukaanmitra.in/catalogue"
        }
    ]
};

const jsonLdCatalog = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "name": "DukaanMitra Business Catalogue",
    "description": "Comprehensive catalogue of digital engineering, design, and venture services provided by DukaanMitra Digital Agency.",
    "provider": {
        "@type": "Organization",
        "name": "DukaanMitra Digital Agency",
        "url": "https://dukaanmitra.in"
    }
};

export default function CataloguePage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCatalog) }}
            />
            <CatalogueView />
        </>
    );
}
