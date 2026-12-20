
import OriginalCustomRequest from "@/styles/original/CustomRequest";
import { Suspense } from "react";

export const metadata = {
    title: "Start Project | DukaanMitra",
    description: "Begin your journey with DukaanMitra. Select your plan and tell us about your vision. We are ready to build.",
    alternates: {
        canonical: "https://dukaanmitra.in/start-project/",
    },
    openGraph: {
        title: "Start Project | DukaanMitra",
        description: "Begin your journey with DukaanMitra. Select your plan and tell us about your vision. We are ready to build.",
        url: "https://dukaanmitra.in/start-project/",
        type: "website",
    },
};

export default function ProjectRequestPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <OriginalCustomRequest />
        </Suspense>
    );
}
