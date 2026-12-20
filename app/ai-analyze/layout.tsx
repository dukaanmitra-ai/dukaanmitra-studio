import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Free AI Website & Competitor Speed Audit | DukaanMitra",
    description: "Analyze your website speed, mobile responsiveness, and competitor SEO gaps in seconds with DukaanMitra's AI performance auditor.",
    alternates: {
        canonical: "https://dukaanmitra.in/ai-analyze/",
    },
    openGraph: {
        title: "Free AI Website & Competitor Speed Audit | DukaanMitra",
        description: "Analyze your website speed and competitor SEO gaps with DukaanMitra.",
        url: "https://dukaanmitra.in/ai-analyze/",
    },
};

export default function AiAnalyzeLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

