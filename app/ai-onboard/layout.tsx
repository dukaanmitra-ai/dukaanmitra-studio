import { Metadata } from "next";

export const metadata: Metadata = {
    title: "AI Website Onboarding & Instant Project Scoping | DukaanMitra",
    description: "Scope, plan, and start your digital web development project in 3 minutes with DukaanMitra's intelligent client onboarding engine.",
    alternates: {
        canonical: "https://dukaanmitra.in/ai-onboard/",
    },
    openGraph: {
        title: "AI Website Onboarding & Project Scoping | DukaanMitra",
        description: "Scope and start your digital web development project with DukaanMitra.",
        url: "https://dukaanmitra.in/ai-onboard/",
    },
};

export default function AiOnboardLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

