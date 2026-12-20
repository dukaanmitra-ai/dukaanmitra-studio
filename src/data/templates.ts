import { Stethoscope, GraduationCap, Dumbbell, Component } from 'lucide-react'
import React from 'react'

export type Template = {
    id: string
    title: string
    description: string
    image: string
    gallery: string[]
    tags: string[]
    price: string
    features: string[]
    pages: number
    structure: 'Single Page' | 'Multi Page'
    type: 'Landing Page' | 'Full Website' | 'Dashboard' | 'E-commerce'
    cms: 'Static' | 'Dynamic (CMS)'
    liveUrl?: string
    repoUrl?: string
}

export type Sector = {
    id: string
    label: string
    icon: React.ElementType
    description: string
    color: string
}

export const sectors: Sector[] = [
    {
        id: 'msme-os',
        label: "MitraOS & Dukan Kits",
        icon: Component,
        description: "WhatsApp-first Retail OS, 18 SKUs & ₹1,199–₹2,499 Dukan Doctor starter kits",
        color: "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
    },
    {
        id: 'retail-erp',
        label: "Frontier Munim & ERPs",
        icon: GraduationCap,
        description: "Frontier Jewellery 24K/22K live-rate ERP, 3% GST double-entry ledger, AgencyOS & RestaurantOS",
        color: "bg-amber-500/10 text-amber-400 hover:bg-amber-500/20"
    },
    {
        id: 'client-stores',
        label: "Royal D2C & Client Sites",
        icon: Stethoscope,
        description: "Royal D2C Engine, TapSolar, PetsJanu, Banke Bihari Traders, Kanha Interiors & Tulika Salon",
        color: "bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20"
    },
    {
        id: 'ai-open-core',
        label: "1nsharma-labs AI Stack",
        icon: Dumbbell,
        description: "PromptArmor, TokenArmor, DroidArmor, SecretArmor, SlashGraph, OmniMCP & Mimik Demos",
        color: "bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
    }
]

export const allTemplates: Record<string, Template[]> = {
    'msme-os': [
        {
            id: 'mitra-os',
            title: "MitraOS & DukaanMitra Core",
            description: "4-layer modular Retail OS built for Tier-II/III dukandars: WhatsApp voice-note/image intent parser, TypeScript + Prisma orchestration, PostgreSQL + Redis ledger & BazaarSync.",
            image: '/images/systems/mitra-os.svg',
            gallery: ['/images/systems/mitra-os.svg'],
            tags: ["MitraOS","WhatsApp Ingress","Hindi + Hinglish","Dynamic","Dark"],
            price: "₹2,499",
            features: ["WhatsApp Business API Ingress","Deterministic Double-Entry Ledger","BazaarSync Offline Sync","Multi-Branch Store Console","UPI & Cash Reconciliation"],
            pages: 8,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)',
            liveUrl: "https://dukaanmitra.in",
            repoUrl: "https://github.com/dukaanmitra-ai/Dukaanmitra-Platform"
        },
        {
            id: 'dukan-doctor',
            title: "Dukan Doctor Starter Packs",
            description: "Cashflow engine for Kirana & local merchants featuring 18 curated SKUs and 3 ready-to-order Starter Kits: Daily Packing (₹1,199), Counter Setup (₹1,499) & New Shop (₹2,499).",
            image: '/images/systems/dukan-doctor.svg',
            gallery: ['/images/systems/dukan-doctor.svg'],
            tags: ["Dukan Doctor","18 SKUs","Starter Kits","Bold","Dynamic"],
            price: "₹1,199",
            features: ["18 Curated Shopkeeper SKUs","New Shop ₹2,499 Kit","Daily Packing ₹1,199 Kit","Counter Setup ₹1,499 Kit","1-Click WhatsApp Reorder & UPI"],
            pages: 6,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)',
            liveUrl: "https://dukaanmitra.in",
            repoUrl: "https://github.com/dukaanmitra-ai/Dukaanmitra-Platform"
        }
    ],
    'retail-erp': [
        {
            id: 'munim-erp',
            title: "Frontier · DukaanMitra Munim ERP",
            description: "Multi-tenant Jewellery ERP built in 1nsharma/frontier: GST billing, double-entry accounting, Girvi loan ledger, 24K/22K/18K gold & 999/925 silver live-rate storefront & dynamic UPI QR.",
            image: '/images/systems/munim-erp.svg',
            gallery: ['/images/systems/munim-erp.svg'],
            tags: ["Frontier","Munim ERP","Jewellery 24K/22K","3% GST","Dark"],
            price: "₹4,999",
            features: ["Live 24K/22K/18K Gold & 999 Silver Calc","Double-Entry Accounting & Girvi Ledger","Dynamic UPI QR Reconciliation","WhatsApp PDF Bill Dispatch","Multi-Tenant Showrooms & RBAC"],
            pages: 10,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)',
            liveUrl: "https://dukaanmitra.in/studio",
            repoUrl: "https://github.com/1nsharma/frontier"
        },
        {
            id: 'agency-rest-os',
            title: "AgencyOS, RestaurantOS & CourseOS",
            description: "Three modular MIT-licensed vertical engines built under @1nsharma-labs: AgencyOS (18% GST & UPI settlement), RestaurantOS (zero-commission QR menu & KDS), and CourseOS (in-browser code labs).",
            image: '/images/systems/agency-rest-os.svg',
            gallery: ['/images/systems/agency-rest-os.svg'],
            tags: ["AgencyOS","RestaurantOS","CourseOS","MIT Open-Source","Bold"],
            price: "₹1,499",
            features: ["AgencyOS Scope & 18% GST Invoice","RestaurantOS QR Menu & KDS Display","CourseOS Verifiable Certs & Labs","Direct UPI QR Settlement","Self-Hostable MIT Codebase"],
            pages: 9,
            structure: 'Multi Page',
            type: 'Dashboard',
            cms: 'Dynamic (CMS)',
            liveUrl: "https://github.com/1nsharma-labs",
            repoUrl: "https://github.com/1nsharma-labs/agency-os"
        }
    ],
    'client-stores': [
        {
            id: 'royal-d2c',
            title: "Royal D2C Engine (Multi-Brand Storefront)",
            description: "Built in 1nsharma/royal-d2c-engine: multi-brand D2C commerce engine with brand-separated catalogs, PWA storefront, pluggable storage/logistics connectors & stdio MCP server. First brand: Shubh Jewellers [Sample].",
            image: '/images/systems/royal-d2c.svg',
            gallery: ['/images/systems/royal-d2c.svg'],
            tags: ["Royal D2C","Client Storefront","PWA + MCP","Dark","Dynamic"],
            price: "₹4,999",
            features: ["Brand-Separated Catalogs & Assets","Upstash KV / Supabase Connectors","Shiprocket & Delhivery Courier Sync","AI Studio Admin Panel","Stdio MCP Server for Agents"],
            pages: 8,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)',
            liveUrl: "https://dukaanmitra.in/studio",
            repoUrl: "https://github.com/1nsharma/royal-d2c-engine"
        },
        {
            id: 'tap-solar',
            title: "TapSolar (Solar Hub & Wallet)",
            description: "Full-stack rooftop solar marketplace & P2P solar wallet engineered in Next.js + TypeScript with kW subsidy estimator, net-metering guide & EPC survey funnel.",
            image: '/images/systems/tap-solar.svg',
            gallery: ['/images/systems/tap-solar.svg'],
            tags: ["TapSolar","PM Surya Ghar","CleanTech","Professional","Clean"],
            price: "₹2,499",
            features: ["Interactive Subsidy Estimator","1kW–10kW System Configurator","DISCOM Net-Meter Workflow","Solar Wallet Energy Ledger","WhatsApp Roof Survey Booking"],
            pages: 7,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)',
            liveUrl: "https://dukaanmitra.in/studio",
            repoUrl: "https://github.com/1nsharma/solar-hub"
        },
        {
            id: 'pets-janu',
            title: "PetsJanu (Petsjanu.com)",
            description: "Built TypeScript D2C platform for pet owners featuring category filters, breed nutrition recommendations, autoship packs & direct WhatsApp vet/store assistance.",
            image: '/images/systems/pets-janu.svg',
            gallery: ['/images/systems/pets-janu.svg'],
            tags: ["PetsJanu","D2C Commerce","TypeScript","Colorful","Minimalist"],
            price: "₹2,499",
            features: ["Curated Pet Food & Care SKU Grid","Autoship Repeat Order Toggle","Express UPI & COD Checkout","Mobile-First Quick Cart","Verified Privacy Policy & Policy Pages"],
            pages: 6,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)',
            liveUrl: "https://petsjanu-com.vercel.app",
            repoUrl: "https://github.com/1nsharma/Petsjanu.com"
        },
        {
            id: 'banke-bihari',
            title: "Banke Bihari Traders",
            description: "Commercial wholesale trading portal built in TypeScript for regional suppliers: bulk order catalog, GST invoice proforma, distributor inquiry & WhatsApp dispatch updates.",
            image: '/images/systems/banke-bihari.svg',
            gallery: ['/images/systems/banke-bihari.svg'],
            tags: ["B2B Traders","Wholesale","GST Proforma","Professional","Clean"],
            price: "₹2,499",
            features: ["Bulk MOQ Product Matrix","Sample GSTIN Invoice Generator","Direct WhatsApp Rate Inquiry","Responsive Catalogue View","Regional UP/India SEO Schema"],
            pages: 5,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)',
            liveUrl: "https://bankebiharitraders-com-amit-sharmas-projects-51de50d7.vercel.app",
            repoUrl: "https://github.com/1nsharma/bankebiharitraders.com"
        },
        {
            id: 'kanha-interiors',
            title: "Kanha Construction & Interiors",
            description: "Bespoke web platform built for Kanha Construction & Interiors: residential/commercial showcase, 2BHK/3BHK floorplans, per-sq-ft cost guide & site visit booking.",
            image: '/images/systems/kanha-interiors.svg',
            gallery: ['/images/systems/kanha-interiors.svg'],
            tags: ["Kanha Interiors","Construction","Client Live","Elegant","Dark"],
            price: "₹2,499",
            features: ["Architectural Project Gallery","Material & Finish Spec Table","Site Consultation Funnel","Google Maps Visibility","Fast Edge Loading"],
            pages: 6,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Static',
            liveUrl: "https://kanha-construction-interiors.vercel.app",
            repoUrl: "https://github.com/1nsharma/Kanha-Construction-Interiors"
        },
        {
            id: 'tulika-salon',
            title: "Tulika Salon Studio",
            description: "Client system built specifically for local Google search visibility, bridal & grooming service menus, transparent rate cards & 1-tap WhatsApp chair booking.",
            image: '/images/systems/tulika-salon.svg',
            gallery: ['/images/systems/tulika-salon.svg'],
            tags: ["Tulika Salon","GMB Visibility","Booking","Elegant","Minimalist"],
            price: "₹1,499",
            features: ["Bridal & Styling Rate Matrix","WhatsApp Chair Appointment","Local Schema & GMB Integration","Mobile Lookbook Grid","Zero Maintenance Overhead"],
            pages: 4,
            structure: 'Multi Page',
            type: 'Landing Page',
            cms: 'Static',
            liveUrl: "https://tulika-pink.vercel.app",
            repoUrl: "https://github.com/1nsharma/Tulika-Saloon-Studio"
        }
    ],
    'ai-open-core': [
        {
            id: 'aemy-ai-suite',
            title: "1nsharma-labs AI & FinOps Suite",
            description: "AEMY Intelligence Labs open-core infrastructure built in Kanpur: sub-2ms LLM guardrails, Token FinOps gateway, autonomous Android ADB agent & 3D codebase intelligence graph.",
            image: '/images/systems/aemy-ai-suite.svg',
            gallery: ['/images/systems/aemy-ai-suite.svg'],
            tags: ["1nsharma-labs","PromptArmor","TokenArmor","DroidArmor","Dark"],
            price: "Open Core",
            features: ["PromptArmor Sub-2ms Firewall","TokenArmor Gemini/OpenAI Gateway","DroidArmor Fast Android ADB CLI","SlashGraph 3D Repo Map","SecretArmor & CloudPrune FinOps"],
            pages: 10,
            structure: 'Multi Page',
            type: 'Dashboard',
            cms: 'Static',
            liveUrl: "https://1nsharma-labs.github.io/1nsharma-labs/",
            repoUrl: "https://github.com/1nsharma-labs"
        }
    ]
}

export const getTemplateById = (id: string): Template | undefined => {
    for (const sector of Object.values(allTemplates)) {
        const found = sector.find(t => t.id === id)
        if (found) return found
    }
    return undefined
}
