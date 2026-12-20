import { Metadata } from "next";
import CatalogueView from "@/components/catalogue/CatalogueView";

export const metadata: Metadata = {
    title: "Built Systems & Business Catalogue | DukaanMitra Studio",
    description: "Explore the DukaanMitra Studio & AEMY Intelligence Labs Catalogue: MitraOS WhatsApp Retail OS, Frontier Munim Jewellery ERP, Royal D2C Engine, Dukan Doctor starter kits (₹1,199–₹2,499), TapSolar, PetsJanu, and interactive Mimik walkthroughs.",
    keywords: [
        "DukaanMitra Studio catalogue",
        "MitraOS WhatsApp Retail OS",
        "Frontier Munim Jewellery ERP",
        "Royal D2C Engine storefront",
        "TapSolar platform",
        "PetsJanu D2C",
        "AEMY Intelligence Labs Kanpur"
    ],
    alternates: {
        canonical: "https://dukaanmitra.in/catalogue/",
    },
    openGraph: {
        title: "Built Systems & Business Catalogue | DukaanMitra Studio",
        description: "Production systems engineered in Kanpur by AEMY Intelligence Labs: MitraOS, Munim Jewellery ERP, Royal D2C, TapSolar, and Mimik-guided storefronts.",
        url: "https://dukaanmitra.in/catalogue/",
        images: [
            {
                url: "https://dukaanmitra.in/brand-logo.svg",
                width: 1200,
                height: 1200,
                alt: "DukaanMitra Studio Built Systems Catalogue"
            }
        ],
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: "Built Systems & Business Catalogue | DukaanMitra Studio",
        description: "Explore MitraOS, Munim Jewellery ERP, Dukan Doctor Starter Kits & Royal D2C client platforms.",
        images: ["https://dukaanmitra.in/brand-logo.svg"],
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
