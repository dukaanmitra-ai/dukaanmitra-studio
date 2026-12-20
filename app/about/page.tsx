import { Metadata } from 'next';
import OriginalAbout from "@/styles/original/About";

export const metadata: Metadata = {
    title: "About DukaanMitra Studio | AEMY Intelligence Labs (Kanpur)",
    description: "Learn about DukaanMitra Studio and AEMY Intelligence Labs (UDYAM-UP-43-0216729, Kanpur). Building WhatsApp-first MitraOS, Frontier Munim Jewellery ERP, Dukan Doctor starter kits, and open-source AI systems for Bharat MSMEs.",
    keywords: [
        "about DukaanMitra Studio",
        "AEMY Intelligence Labs Kanpur",
        "UDYAM-UP-43-0216729",
        "MitraOS WhatsApp Retail OS",
        "DukaanMitra Munim ERP",
        "Dukan Doctor Starter Kits",
        "1nsharma-labs open source"
    ],
    alternates: {
        canonical: "https://dukaanmitra.in/about/",
    },
    openGraph: {
        title: "About DukaanMitra Studio | AEMY Intelligence Labs",
        description: "Engineered in Kanpur by Amit Sharma (AEMY Intelligence Labs): MitraOS, Frontier Munim Jewellery ERP, and Bharat MSME retail technology.",
        url: "https://dukaanmitra.in/about/",
        images: [
            {
                url: "https://dukaanmitra.in/brand-logo.svg",
                width: 1200,
                height: 1200,
                alt: "DukaanMitra Studio · AEMY Intelligence Labs"
            }
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "About DukaanMitra Studio | AEMY Intelligence Labs",
        description: "WhatsApp-first retail systems, Jewellery ERP & AI tooling engineered from Kanpur for Bharat MSMEs.",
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
            "name": "About Us",
            "item": "https://dukaanmitra.in/about"
        }
    ]
};

const jsonLdAboutPage = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About DukaanMitra - Web Development Company",
    "description": "Learn about DukaanMitra, India's premier web development and digital agency.",
    "url": "https://dukaanmitra.in/about",
    "mainEntity": {
        "@type": "Organization",
        "name": "DukaanMitra Digital Agency",
        "description": "Premium web development and digital agency based in Kanpur & NCR, India",
        "url": "https://dukaanmitra.in",
        "foundingDate": "2024",
        "areaServed": "Worldwide"
    }
};

export default function AboutPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdAboutPage) }}
            />
            <OriginalAbout />
        </>
    );
}
