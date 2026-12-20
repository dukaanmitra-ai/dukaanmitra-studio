import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "../src/index.css";
import { Providers } from "@/components/Providers";
import { AOSInit } from "@/components/AOSInit";
import { LanguageProvider } from "@/context/LanguageContext";
import ReferralBanner from "@/components/ReferralBanner";
import { ThemeProvider } from "@/components/theme-provider";

// Preload critical fonts for better performance
const boldonse = localFont({
    src: "../public/fonts/Boldonse-Regular.ttf",
    variable: "--font-display",
    display: "swap",
    preload: true,
    fallback: ["system-ui", "sans-serif"],
});

const josefinSans = localFont({
    src: "../public/fonts/Josefin_Sans/JosefinSans-VariableFont_wght.ttf",
    variable: "--font-body",
    display: "swap",
    preload: true,
    fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://dukaanmitra.in"),
    title: {
        default: "DukaanMitra Studio — WhatsApp Retail OS, Jewellery ERP & AI Systems | AEMY Intelligence Labs",
        template: "%s | DukaanMitra Studio — AEMY Intelligence Labs"
    },
    description: "DukaanMitra Studio by AEMY Intelligence Labs (UDYAM-UP-43-0216729, Kanpur) builds WhatsApp-first Bharat MSME operating systems, Dukan Doctor starter kits (₹1,199–₹2,499), DukaanMitra Munim Jewellery ERP, TapSolar platforms, and 40+ AI-ready storefront templates.",
    keywords: [
        "DukaanMitra Studio",
        "MitraOS WhatsApp Retail OS",
        "DukaanMitra Munim Jewellery ERP",
        "Dukan Doctor Starter Kit India",
        "AEMY Intelligence Labs Kanpur",
        "UDYAM-UP-43-0216729",
        "WhatsApp billing & GST ledger India",
        "Kanpur Unnao jeweller website storefront",
        "TapSolar rooftop solar platform",
        "B2B retail ERP and AEO Kanpur",
        "DukaanMitra",
        "Next.js storefront templates India",
        "live 24K 22K gold rate calculator storefront",
        "UPI QR reconciliation & WhatsApp invoice"
    ],
    authors: [{ name: "Amit Sharma (AEMY Intelligence Labs)" }],
    creator: "AEMY Intelligence Labs",
    publisher: "DukaanMitra Studio · AEMY Intelligence Labs",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    openGraph: {
        type: "website",
        url: "https://dukaanmitra.in/",
        title: "DukaanMitra Studio — Bharat MSME OS, Jewellery ERP & AI Systems",
        description: "WhatsApp-first retail systems, Dukan Doctor kits (from ₹1,199), DukaanMitra Munim Jewellery ERP, and 40+ instant-deploy templates engineered by AEMY Intelligence Labs.",
        siteName: "DukaanMitra Studio",
        images: [{
            url: "https://dukaanmitra.in/brand-logo.svg",
            width: 1200,
            height: 1200,
            alt: "DukaanMitra Studio — Bharat MSME OS & AEMY Intelligence Labs"
        }],
        locale: "en_IN",
    },
    twitter: {
        card: "summary_large_image",
        title: "DukaanMitra Studio — Bharat MSME OS, Jewellery ERP & AI Systems",
        description: "Built in Kanpur for Bharat MSMEs: WhatsApp Munim, Jewellery Live-Rate Storefronts, Dukan Doctor Kits (₹1,199–₹2,499) & AI Automation.",
        images: ["https://dukaanmitra.in/brand-logo.svg"],
        creator: "@dukaanmitra",
    },
    icons: {
        icon: [
            { url: "/brand-logo.svg", type: "image/jpeg", sizes: "any" }
        ],
        apple: [
            { url: "/brand-logo.svg", sizes: "180x180", type: "image/jpeg" }
        ],
    },
    manifest: "/site.webmanifest",
    alternates: {
        canonical: "https://dukaanmitra.in/",
    },
    verification: {
        google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "3MLnnPXMmJ1XyDvq4Pg8NU7d539HnXlro5bRLijpH98",
        other: {
            "razorpay-verification": "YOUR_RAZORPAY_VERIFICATION_KEY",
            "geo.region": "IN-UP;IN-DL",
            "geo.placename": "Kanpur, Unnao, Lucknow, Noida, Delhi NCR, India",
            "geo.position": "26.4499;80.3319",
            "ICBM": "26.4499, 80.3319",
        },
    },
    category: "technology",
    classification: "MSME Retail OS, Jewellery ERP & AI Engineering Studio",
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

// Separate viewport export for Next.js optimization
export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    // Required for `env(safe-area-inset-*)` to resolve to anything other than
    // 0px on notched devices. Every fixed control in the layout (hamburger,
    // logo, floating CTAs, back-to-top) offsets itself with these insets.
    viewportFit: "cover",
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#F6FAF8" },
        { media: "(prefers-color-scheme: dark)", color: "#060E0B" },
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${boldonse.variable} ${josefinSans.variable}`} suppressHydrationWarning>
            <head>
                {/* Resource hints for rapid network delivery */}
                <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
                <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

                {/* Google Analytics 4 (GA4) & Google Ads via gtag.js */}
                {(() => {
                    const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
                    const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-17452438899";
                    const primaryTagId = gaId || adsId;

                    return (
                        <>
                            <Script
                                src={`https://www.googletagmanager.com/gtag/js?id=${primaryTagId}`}
                                strategy="lazyOnload"
                            />
                            <Script id="google-tags-init" strategy="lazyOnload">
                                {`
                                    window.dataLayer = window.dataLayer || [];
                                    function gtag(){dataLayer.push(arguments);}
                                    gtag('js', new Date());
                                    ${adsId ? `gtag('config', '${adsId}');` : ''}
                                    ${gaId ? `gtag('config', '${gaId}');` : ''}
                                `}
                            </Script>
                        </>
                    );
                })()}
            </head>
            <body className="bg-background text-foreground antialiased min-h-dvh">
                <LanguageProvider>
                    <noscript>
                        <div style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            backgroundColor: '#0a0a0a',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'column',
                            zIndex: 999999,
                            textAlign: 'center',
                            padding: '20px'
                        }}>
                            <h2 style={{
                                fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
                                fontWeight: 'bold',
                                marginBottom: '1rem'
                            }}>
                                JavaScript Required
                            </h2>
                            <p style={{
                                fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                                maxWidth: '600px',
                                lineHeight: 1.6
                            }}>
                                To continue exploring our website, please enable JavaScript in your browser settings.
                            </p>
                        </div>
                    </noscript>
                    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
                        <Providers>
                            <AOSInit />
                            <ReferralBanner />
                            {children}
                        </Providers>
                    </ThemeProvider>
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@graph": [
                                    {
                                        "@type": "WebSite",
                                        "@id": "https://dukaanmitra.in/#website",
                                        "url": "https://dukaanmitra.in",
                                        "name": "DukaanMitra Studio — Bharat MSME OS, Jewellery ERP & AI Systems",
                                        "description": "DukaanMitra Studio by AEMY Intelligence Labs (UDYAM-UP-43-0216729, Kanpur) delivers WhatsApp-first MitraOS storefronts, Dukan Doctor kits (₹1,199–₹2,499), Frontier Munim Jewellery ERP, TapSolar & Royal D2C platforms.",
                                        "publisher": {
                                            "@id": "https://dukaanmitra.in/#organization"
                                        },
                                        "potentialAction": {
                                            "@type": "SearchAction",
                                            "target": {
                                                "@type": "EntryPoint",
                                                "urlTemplate": "https://dukaanmitra.in/search?q={search_term_string}"
                                            },
                                            "query-input": "required name=search_term_string"
                                        }
                                    },
                                    {
                                        "@type": ["ProfessionalService", "LocalBusiness"],
                                        "@id": "https://dukaanmitra.in/#organization",
                                        "name": "DukaanMitra Studio · AEMY Intelligence Labs",
                                        "alternateName": ["DukaanMitra", "AEMY Intelligence Labs", "MitraOS", "Dukan Doctor", "DukaanMitra Munim ERP"],
                                        "url": "https://dukaanmitra.in",
                                        "logo": "https://dukaanmitra.in/brand-logo.svg",
                                        "image": "https://dukaanmitra.in/brand-logo.svg",
                                        "priceRange": "₹1,199 - ₹49,999+",
                                        "currenciesAccepted": "INR, USD, EUR, GBP",
                                        "paymentAccepted": "UPI, Razorpay, Cash, Credit Card, Debit Card, Net Banking",
                                        "description": "DukaanMitra Studio by AEMY Intelligence Labs (UDYAM-UP-43-0216729, Kanpur) builds WhatsApp-first MitraOS retail operating systems, Dukan Doctor starter kits (₹1,199–₹2,499), Frontier Munim Jewellery ERP (live 24K/22K gold rates + Girvi ledger), and Royal D2C custom Next.js storefronts.",
                                        "email": "hello@dukaanmitra.in",
                                        "address": {
                                            "@type": "PostalAddress",
                                            "streetAddress": "Kalyanpur",
                                            "addressLocality": "Kanpur",
                                            "addressRegion": "Uttar Pradesh",
                                            "postalCode": "208017",
                                            "addressCountry": "IN"
                                        },
                                        "geo": {
                                            "@type": "GeoCoordinates",
                                            "latitude": "26.4499",
                                            "longitude": "80.3319"
                                        },
                                        "areaServed": [
                                            {
                                                "@type": "AdministrativeArea",
                                                "name": "National Capital Region (NCR)"
                                            },
                                            {
                                                "@type": "City",
                                                "name": "Bengaluru"
                                            },
                                            {
                                                "@type": "City",
                                                "name": "Chennai"
                                            },
                                            {
                                                "@type": "City",
                                                "name": "Pune"
                                            },
                                            {
                                                "@type": "City",
                                                "name": "Lucknow"
                                            },
                                            {
                                                "@type": "City",
                                                "name": "Delhi"
                                            },
                                            {
                                                "@type": "City",
                                                "name": "Noida"
                                            },
                                            {
                                                "@type": "City",
                                                "name": "Kanpur"
                                            },
                                            {
                                                "@type": "City",
                                                "name": "Gurugram"
                                            },
                                            {
                                                "@type": "City",
                                                "name": "Ghaziabad"
                                            },
                                            {
                                                "@type": "City",
                                                "name": "Greater Noida"
                                            },
                                            {
                                                "@type": "Country",
                                                "name": "India"
                                            },
                                            {
                                                "@type": "Place",
                                                "name": "Worldwide"
                                            }
                                        ],
                                        "contactPoint": [
                                            {
                                                "@type": "ContactPoint",
                                                "email": "hello@dukaanmitra.in",
                                                "contactType": "customer service",
                                                "areaServed": ["IN", "US", "GB", "EU"],
                                                "availableLanguage": ["Hindi", "English"]
                                            }
                                        ],
                                        "sameAs": [
                                            "https://www.trustpilot.com/review/dukaanmitra.in",
                                            "https://1nsharma-labs.github.io/1nsharma-labs/",
                                            "https://in.linkedin.com/in/amitsharmaakaaemydukaanmitra",
                                            "https://twitter.com/dukaanmitra"
                                        ],
                                        "aggregateRating": {
                                            "@type": "AggregateRating",
                                            "ratingValue": "4.9",
                                            "bestRating": "5",
                                            "reviewCount": "54"
                                        },
                                        "openingHoursSpecification": {
                                            "@type": "OpeningHoursSpecification",
                                            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                                            "opens": "09:00",
                                            "closes": "20:00"
                                        },
                                        "hasOfferCatalog": {
                                            "@type": "OfferCatalog",
                                            "name": "DukaanMitra Studio & Dukan Doctor Catalog",
                                            "itemListElement": [
                                                {
                                                    "@type": "Offer",
                                                    "name": "Dukan Doctor Daily Packing Kit",
                                                    "description": "Retail counter supplies and QR setup kit built for Indian kirana and MSME counters.",
                                                    "price": "1199",
                                                    "priceCurrency": "INR"
                                                },
                                                {
                                                    "@type": "Offer",
                                                    "name": "Dukan Doctor Counter Setup & Storefront",
                                                    "description": "Complete digital storefront starter with WhatsApp catalog and UPI QR ready for local discovery.",
                                                    "price": "1499",
                                                    "priceCurrency": "INR"
                                                },
                                                {
                                                    "@type": "Offer",
                                                    "name": "New Shop + MitraOS Kit",
                                                    "description": "Multi-page business platform, WhatsApp CRM ingress, GST-ready catalog, and GMB + AEO optimization.",
                                                    "price": "2499",
                                                    "priceCurrency": "INR"
                                                },
                                                {
                                                    "@type": "Offer",
                                                    "name": "DukaanMitra Munim Jewellery ERP (Frontier)",
                                                    "description": "Double-entry GST billing, Girvi ledger, live 24K/22K/18K gold & 999 silver rate storefront, and WhatsApp invoices.",
                                                    "price": "4999",
                                                    "priceCurrency": "INR"
                                                },
                                                {
                                                    "@type": "Offer",
                                                    "name": "Royal D2C Engine & Enterprise AI Stack",
                                                    "description": "Custom multi-brand D2C PWA with Supabase, Shiprocket/Delhivery, Mimik guided UI, and MCP AI workflows.",
                                                    "price": "12999",
                                                    "priceCurrency": "INR"
                                                }
                                            ]
                                        }
                                    }
                                ]
                            }),
                        }}
                    />
                </LanguageProvider>
            </body>
        </html>
    );
}
