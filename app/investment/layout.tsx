import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Pricing & Starter Kits | DukaanMitra Studio & Dukan Doctor",
    description: "Transparent Bharat MSME pricing by DukaanMitra Studio (AEMY Intelligence Labs): Dukan Doctor Daily Packing ₹1,199, Counter Setup ₹1,499, New Shop + MitraOS ₹2,499, Frontier Munim Jewellery ERP ₹4,999, and Royal D2C Storefronts.",
    keywords: [
        "DukaanMitra Studio pricing",
        "Dukan Doctor starter kit price",
        "MitraOS WhatsApp ERP pricing",
        "Munim Jewellery ERP cost",
        "Kanpur website pricing INR",
        "Next.js storefront cost India"
    ],
    alternates: {
        canonical: "https://dukaanmitra.in/investment/",
    },
    openGraph: {
        title: "Pricing & Starter Kits | DukaanMitra Studio",
        description: "Transparent MSME & enterprise pricing starting from ₹1,199 INR for Dukan Doctor Starter Kits to custom Next.js storefronts & Munim Jewellery ERP.",
        url: "https://dukaanmitra.in/investment/",
        images: [
            {
                url: "https://dukaanmitra.in/brand-logo.svg",
                width: 1200,
                height: 1200,
                alt: "DukaanMitra Studio Pricing and Starter Kits"
            }
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Pricing & Starter Kits | DukaanMitra Studio",
        description: "From ₹1,199 Dukan Doctor starter kits to ₹4,999 Frontier Munim Jewellery ERP and Royal D2C storefronts.",
        images: ["https://dukaanmitra.in/brand-logo.svg"],
    },
};

export default function InvestmentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
