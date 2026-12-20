import { Metadata } from 'next';
import OriginalDNA from "@/styles/original/DNA";

export const metadata: Metadata = {
    title: "Our DNA & Architecture | DukaanMitra Studio & AEMY Intelligence Labs",
    description: "Explore the 4-layer engineering DNA powering DukaanMitra Studio: WhatsApp Conversational Ingress, Prisma/PostgreSQL + Redis state, Sovereign AI Guardrails (1nsharma-labs), and 3-Second Magic for Bharat MSMEs.",
    keywords: [
        "DukaanMitra Studio architecture",
        "MitraOS 4-layer stack",
        "AEMY Intelligence Labs DNA",
        "1nsharma-labs FinOps & Security",
        "3-Second Magic retail UX",
        "Munim Eval & AgentOps"
    ],
    alternates: {
        canonical: "https://dukaanmitra.in/our-dna/",
    },
    openGraph: {
        title: "Our DNA & Architecture | DukaanMitra Studio",
        description: "How AEMY Intelligence Labs builds zero-bloat, WhatsApp-first MSME systems and high-trust D2C storefronts.",
        url: "https://dukaanmitra.in/our-dna/",
        images: [
            {
                url: "https://dukaanmitra.in/brand-logo.svg",
                width: 1200,
                height: 1200,
                alt: "DukaanMitra Studio DNA and Architecture"
            }
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Our DNA & Architecture | DukaanMitra Studio",
        description: "Explore how AEMY Intelligence Labs engineers MitraOS, Munim ERP, and Sovereign AI guardrails.",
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
            "name": "Our DNA",
            "item": "https://dukaanmitra.in/our-dna"
        }
    ]
};

export default function DnaPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
            />
            <OriginalDNA />
        </>
    );
}
