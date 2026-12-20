
import OriginalCustomRequest from "@/styles/original/CustomRequest";
import { Suspense } from "react";

export const metadata = {
    title: "Start Your System | DukaanMitra Studio",
    description: "Launch your MitraOS storefront, Frontier Munim Jewellery ERP, or Dukan Doctor starter kit with DukaanMitra Studio (AEMY Intelligence Labs).",
    alternates: {
        canonical: "https://dukaanmitra.in/start-project/",
    },
    openGraph: {
        title: "Start Your System | DukaanMitra Studio",
        description: "Select a starter kit or custom system blueprint and launch rapidly with DukaanMitra Studio.",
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
