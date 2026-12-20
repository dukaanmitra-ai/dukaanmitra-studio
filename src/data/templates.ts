import { Stethoscope, Flower, GraduationCap, Dumbbell, Component } from 'lucide-react'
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
        id: 'healthcare',
        label: "Clinics & PathLabs",
        icon: Stethoscope,
        description: "WhatsApp OPD booking, diagnostics portals & chemist GST counters",
        color: "bg-sky-500/10 text-sky-400 hover:bg-sky-500/20"
    },
    {
        id: 'yoga',
        label: "Salons & Wellness",
        icon: Flower,
        description: "Salons, yoga batches, Ayurveda retreats & chair slot booking",
        color: "bg-amber-500/10 text-amber-400 hover:bg-amber-500/20"
    },
    {
        id: 'school',
        label: "Coaching & CourseOS",
        icon: GraduationCap,
        description: "Coaching-Box fee ledgers, CourseOS code labs & K-12 admissions",
        color: "bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20"
    },
    {
        id: 'gym',
        label: "Gyms & Sports Turf",
        icon: Dumbbell,
        description: "Membership UPI passes, attendance desks & box cricket slot hubs",
        color: "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
    },
    {
        id: 'real-estate',
        label: "TapSolar & Property",
        icon: Component,
        description: "PM Surya Ghar solar calculators, builders & property lead CRMs",
        color: "bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20"
    },
    {
        id: 'restaurant',
        label: "RestaurantOS & Food",
        icon: Component,
        description: "Zero-commission QR menus, KDS, mithai pre-orders & cloud kitchens",
        color: "bg-orange-500/10 text-orange-400 hover:bg-orange-500/20"
    },
    {
        id: 'ecommerce',
        label: "Munim ERP & Storefronts",
        icon: Component,
        description: "Live Gold/Silver Jewellery ERP, Dukan Doctor kits & B2B BazaarSync",
        color: "bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25"
    },
    {
        id: 'portfolio',
        label: "AEMY AI & AgencyOS",
        icon: Component,
        description: "1nsharma-labs open-core tools, TokenArmor, SlashGraph & 18% GST ERP",
        color: "bg-teal-500/10 text-teal-400 hover:bg-teal-500/20"
    }
]

export const allTemplates: Record<string, Template[]> = {
    'healthcare': [
        {
            id: 'health-1',
            title: "DukaanMitra Clinic Desk",
            description: "WhatsApp OPD token booking, prescription PDF dispatch & UPI fee collection for tier-II/III clinics and doctors.",
            image: "/images/templates/healthcare/health1-1.png",
            gallery: ["/images/templates/healthcare/health1-1.png","/images/templates/healthcare/health1-2.png","/images/templates/healthcare/health1-3.png"],
            tags: ["WhatsApp OPD","Clinic OS","Hindi + English","Professional","Clean"],
            price: "₹1,499",
            features: ["WhatsApp Appointment Bot","Instant UPI Consultation QR","Google Maps GMB Pack","Prescription PDF Sender","Doctor Duty Roster"],
            pages: 5,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'health-2',
            title: "Swasthya PathLab Portal",
            description: "Diagnostic centre storefront with home sample collection booking, test rate card & encrypted WhatsApp report alerts.",
            image: "/images/templates/healthcare/health2-1.png",
            gallery: ["/images/templates/healthcare/health2-1.png","/images/templates/healthcare/health2-2.png","/images/templates/healthcare/health2-3.png","/images/templates/healthcare/health2-4.png"],
            tags: ["PathLab","Diagnostics","UPI QR","Minimalist","Clean"],
            price: "₹2,499",
            features: ["200+ Test Rate Card","Home Sample Pickup Slot","Report Status Tracker","WhatsApp PDF Dispatch","AEO Local Schema"],
            pages: 6,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'health-3',
            title: "AyurMitra Pharmacy POS",
            description: "Medical store & chemist counter billing kit with expiry batch alerts, GST bill export & refill reminders on WhatsApp.",
            image: "/images/templates/healthcare/health3-1.png",
            gallery: ["/images/templates/healthcare/health3-1.png","/images/templates/healthcare/health3-2.png"],
            tags: ["Chemist POS","GST Billing","Dukan Doctor","Dynamic","Bold"],
            price: "₹2,499",
            features: ["Batch & Expiry Tracker","12% / 5% GST Ready","WhatsApp Refill Ping","Counter Barcode Scan","UPI Reconciliation"],
            pages: 4,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'health-4',
            title: "Arogya Dental & Eye Care",
            description: "Specialty clinic landing system with treatment estimator, before/after gallery & 1-tap WhatsApp slot confirmation.",
            image: "/images/templates/healthcare/health4-1.png",
            gallery: ["/images/templates/healthcare/health4-1.png","/images/templates/healthcare/health4-2.png","/images/templates/healthcare/health4-3.png","/images/templates/healthcare/health4-4.png"],
            tags: ["Dental Studio","Tele-Care","Local SEO","Elegant","Professional"],
            price: "₹1,499",
            features: ["Treatment Cost Estimator","1-Tap WhatsApp Slot","Verified Patient Reviews","GMB Map Embed","0.6s Static Edge"],
            pages: 1,
            structure: 'Single Page',
            type: 'Landing Page',
            cms: 'Static'
        },
        {
            id: 'health-5',
            title: "MitraMed Telehealth Hub",
            description: "Multi-doctor hospital & polyclinic command center with department triage, tele-consult pass & insurance desk.",
            image: "/images/templates/healthcare/health5-1.png",
            gallery: ["/images/templates/healthcare/health5-1.png","/images/templates/healthcare/health5-2.png","/images/templates/healthcare/health5-3.png"],
            tags: ["Polyclinic","Telehealth","Enterprise","Dark","Professional"],
            price: "₹4,999",
            features: ["Department Triage Routing","OPD Queue Board","UPI + Razorpay Pass","Multilingual Hinglish UI","Automated GMB Sync"],
            pages: 12,
            structure: 'Multi Page',
            type: 'Dashboard',
            cms: 'Dynamic (CMS)'
        }
    ],
    'yoga': [
        {
            id: 'yoga-1',
            title: "Tulika Salon & Beauty OS",
            description: "Built for local salons & studios: bridal package showcase, chair slot booking on WhatsApp & service rate card.",
            image: "/images/templates/yoga/yoga1-1.png",
            gallery: ["/images/templates/yoga/yoga1-1.png","/images/templates/yoga/yoga1-1.webp","/images/templates/yoga/yoga1-2.png","/images/templates/yoga/yoga1-3.png","/images/templates/yoga/yoga1-4.png","/images/templates/yoga/yoga1-5.png"],
            tags: ["Salon Booking","Bridal Catalog","GMB SEO","Elegant","Minimalist"],
            price: "₹1,499",
            features: ["Chair Slot Reservation","Bridal & Festive Packs","WhatsApp Quote Builder","Instagram Reel Grid","Local Map Ranking"],
            pages: 4,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Static'
        },
        {
            id: 'yoga-2',
            title: "Prana Yoga & Meditation",
            description: "Morning/evening batch scheduler, monthly membership pass via UPI QR & retreat inquiry funnel.",
            image: "/images/templates/yoga/yoga2-1.png",
            gallery: ["/images/templates/yoga/yoga2-1.png","/images/templates/yoga/yoga2-2.png","/images/templates/yoga/yoga2-3.png","/images/templates/yoga/yoga2-4.png"],
            tags: ["Yoga Studio","Batch Passes","UPI Renewals","Clean","Minimalist"],
            price: "₹1,499",
            features: ["Batch Timetable","UPI Monthly Pass","Instructor Bios","Trial Class WhatsApp CTA","Calm Typography"],
            pages: 3,
            structure: 'Multi Page',
            type: 'Landing Page',
            cms: 'Static'
        },
        {
            id: 'yoga-3',
            title: "Veda Panchakarma Retreat",
            description: "Ayurvedic wellness & therapy center portal with dosha quiz, residential stay packages & direct booking.",
            image: "/images/templates/yoga/yoga3-1.png",
            gallery: ["/images/templates/yoga/yoga3-1.png","/images/templates/yoga/yoga3-2.png","/images/templates/yoga/yoga3-3.png","/images/templates/yoga/yoga3-4.png","/images/templates/yoga/yoga3-5.png","/images/templates/yoga/yoga3-6.png"],
            tags: ["Ayurveda","Wellness","D2C Retreats","Elegant","Colorful"],
            price: "₹2,499",
            features: ["Interactive Prakriti Quiz","Stay Package Catalog","Doctor Consult Funnel","Multilingual Copy","Fast Image Delivery"],
            pages: 8,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'yoga-4',
            title: "Niramaya Holistic Care",
            description: "Single-page high-converting wellness showcase for nutritionists, therapists & lifestyle coaches.",
            image: "/images/templates/yoga/yoga4-1.png",
            gallery: ["/images/templates/yoga/yoga4-1.png","/images/templates/yoga/yoga4-2.png","/images/templates/yoga/yoga4-3.png","/images/templates/yoga/yoga4-3.webp","/images/templates/yoga/yoga4-4.png"],
            tags: ["Coach Funnel","Wellness","Fast Load","Minimalist","Clean"],
            price: "₹1,199",
            features: ["1-on-1 Session Funnel","Client Transformation Log","WhatsApp Intake Form","Zero Bloat Bundle","Mobile First"],
            pages: 1,
            structure: 'Single Page',
            type: 'Landing Page',
            cms: 'Static'
        },
        {
            id: 'yoga-5',
            title: "Sattva Studio Membership",
            description: "Multi-branch studio platform with recurring Razorpay/UPI subscriptions, trainer roster & merchandise store.",
            image: "/images/templates/yoga/yoga5-1.png",
            gallery: ["/images/templates/yoga/yoga5-1.png","/images/templates/yoga/yoga5-2.png","/images/templates/yoga/yoga5-3.png","/images/templates/yoga/yoga5-4.png"],
            tags: ["Subscriptions","Wellness Store","Studio OS","Dynamic","Dark"],
            price: "₹4,999",
            features: ["Auto UPI Mandate UI","Merchandise Cart","Branch Selector","Class Capacity Tracker","Analytics Hooks"],
            pages: 9,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)'
        }
    ],
    'school': [
        {
            id: 'school-1',
            title: "Coaching-Box Batch OS",
            description: "Turnkey platform for coaching institutes: batch schedules, WhatsApp fee reminders, test series & topper wall.",
            image: "/images/templates/school/school1-1.png",
            gallery: ["/images/templates/school/school1-1.png","/images/templates/school/school1-1.webp","/images/templates/school/school1-2.png","/images/templates/school/school1-3.png"],
            tags: ["Coaching-Box","Fee Ledger","WhatsApp Alerts","Professional","Clean"],
            price: "₹2,499",
            features: ["Batch & Room Matrix","WhatsApp Fee Receipts","Result & Topper Showcase","Lead Enquiry CRM","PDF Notes Hub"],
            pages: 8,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'school-2',
            title: "CourseOS Interactive Lab",
            description: "AEMY CourseOS blueprint featuring live in-browser coding labs, invariant checks & verifiable digital certificates.",
            image: "/images/templates/school/school2-1.png",
            gallery: ["/images/templates/school/school2-1.png","/images/templates/school/school2-2.png","/images/templates/school/school2-3.png","/images/templates/school/school2-3.webp","/images/templates/school/school2-4.png"],
            tags: ["CourseOS","In-Browser Lab","Certificates","Dark","Dynamic"],
            price: "₹4,999",
            features: ["Interactive Code Runner","Verifiable Cert IDs","Cohort Progress Grid","Razorpay Cohort Pay","Dark Sovereign UI"],
            pages: 12,
            structure: 'Multi Page',
            type: 'Dashboard',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'school-3',
            title: "VidyaMitra School Portal",
            description: "K-12 school admission showcase with fee calculator, bus route finder, noticeboard & principal desk.",
            image: "/images/templates/school/school3-1.png",
            gallery: ["/images/templates/school/school3-1.png","/images/templates/school/school3-2.png","/images/templates/school/school3-3.png"],
            tags: ["K-12 School","Admissions","Fee Estimator","Professional","Colorful"],
            price: "₹2,499",
            features: ["Online Admission Form","Fee Structure Calc","Parent Circular Feed","Campus Tour Gallery","Kanpur/UP SEO"],
            pages: 7,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'school-4',
            title: "Gurukul Spoken & Skill Hub",
            description: "Rapid single-page landing funnel for computer centers, NEET/JEE tutors & spoken English academies.",
            image: "/images/templates/school/school4-1.png",
            gallery: ["/images/templates/school/school4-1.png","/images/templates/school/school4-2.png","/images/templates/school/school4-3.png","/images/templates/school/school4-4.png","/images/templates/school/school4-5.png"],
            tags: ["Skill Center","Demo Class","Low Cost","Minimalist","Bold"],
            price: "₹1,199",
            features: ["Free Demo Booking","Course Duration Table","WhatsApp Brochure Send","GMB Map Integration","Hinglish Copy Ready"],
            pages: 1,
            structure: 'Single Page',
            type: 'Landing Page',
            cms: 'Static'
        },
        {
            id: 'school-5',
            title: "AEMY Academy LMS",
            description: "Full-stack cohort management portal with video modules, mock test scorecards & mentor office hours.",
            image: "/images/templates/school/school5-1.png",
            gallery: ["/images/templates/school/school5-1.png","/images/templates/school/school5-2.png","/images/templates/school/school5-3.png"],
            tags: ["LMS","Cohort Portal","API Ready","Dynamic","Professional"],
            price: "₹4,999",
            features: ["Mock Test Engine","Doubt Ticket Desk","UPI Course Unlock","Mentor Timetable","Role-Based Access"],
            pages: 14,
            structure: 'Multi Page',
            type: 'Dashboard',
            cms: 'Dynamic (CMS)'
        }
    ],
    'gym': [
        {
            id: 'gym-1',
            title: "FitMitra Gym & UPI Desk",
            description: "Local gym & fitness club operating system with monthly plan comparison, PT booking & WhatsApp renewal nudges.",
            image: "/images/templates/gym/gym1-1.png",
            gallery: ["/images/templates/gym/gym1-1.png","/images/templates/gym/gym1-1.webp","/images/templates/gym/gym1-2.png","/images/templates/gym/gym1-3.png","/images/templates/gym/gym1-4.png"],
            tags: ["Gym OS","UPI Plans","WhatsApp Nudge","Dark","Bold"],
            price: "₹1,499",
            features: ["3-Tier Membership Cards","PT Transformation Reel","UPI Renewal QR","BMi & Goal Calc","Lead Capture Bar"],
            pages: 5,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Static'
        },
        {
            id: 'gym-2',
            title: "Akhada Strength & CrossFit",
            description: "High-energy dark obsidian showcase for strength boxes, WOD schedules & supplement starter packs.",
            image: "/images/templates/gym/gym2-1.png",
            gallery: ["/images/templates/gym/gym2-1.png","/images/templates/gym/gym2-2.png","/images/templates/gym/gym2-3.png","/images/templates/gym/gym2-4.png"],
            tags: ["CrossFit","WOD Schedule","Supplement Kit","Dark","Dynamic"],
            price: "₹2,499",
            features: ["Daily WOD Timetable","Coach Certification Cards","Day-Pass QR Checkout","Motion Hero","Instagram Sync"],
            pages: 6,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'gym-3',
            title: "Pulse Studio Attendance",
            description: "Member attendance dashboard, expiry alerts & trainer slot assignment tailored for neighbourhood gyms.",
            image: "/images/templates/gym/gym3-1.png",
            gallery: ["/images/templates/gym/gym3-1.png","/images/templates/gym/gym3-2.png","/images/templates/gym/gym3-2.webp","/images/templates/gym/gym3-3.png","/images/templates/gym/gym3-4.png"],
            tags: ["Attendance UI","Member CRM","Munim Sync","Professional","Dark"],
            price: "₹4,999",
            features: ["Check-In QR Scanner","Auto Expiry WhatsApp","Diet Chart PDF","UPI Ledger Export","Multi-Trainer View"],
            pages: 9,
            structure: 'Multi Page',
            type: 'Dashboard',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'gym-4',
            title: "Shakti Women's Fitness",
            description: "Clean single-page studio site built for aerobics, Zumba & women-only fitness hubs with trial booking.",
            image: "/images/templates/gym/gym4-1.png",
            gallery: ["/images/templates/gym/gym4-1.png","/images/templates/gym/gym4-2.png","/images/templates/gym/gym4-3.png","/images/templates/gym/gym4-4.png"],
            tags: ["Zumba Studio","Trial Pass","Mobile First","Minimalist","Clean"],
            price: "₹1,199",
            features: ["Ladies Batch Timings","WhatsApp Trial Pass","Safe Facility Highlights","GMB Reviews","Instant Load"],
            pages: 1,
            structure: 'Single Page',
            type: 'Landing Page',
            cms: 'Static'
        },
        {
            id: 'gym-5',
            title: "ProSport Turf & Box Cricket",
            description: "Hourly slot booking matrix for sports turfs, badminton courts & cricket nets with advance UPI split pay.",
            image: "/images/templates/gym/gym5-1.png",
            gallery: ["/images/templates/gym/gym5-1.png","/images/templates/gym/gym5-2.png","/images/templates/gym/gym5-3.png","/images/templates/gym/gym5-4.png"],
            tags: ["Turf Booking","Hourly Slots","UPI Split","Dynamic","Colorful"],
            price: "₹2,499",
            features: ["Live Court Slot Grid","Night Floodlight Pricing","Advance UPI Lock","WhatsApp Team Invite","Tournament Brackets"],
            pages: 5,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)'
        }
    ],
    'real-estate': [
        {
            id: 're-1',
            title: "TapSolar Rooftop Hub",
            description: "Built for PM Surya Ghar Yojana: instant kW subsidy calculator, panel ROI estimator & site survey booking on WhatsApp.",
            image: "/images/templates/real-estate/re1-1.png",
            gallery: ["/images/templates/real-estate/re1-1.png","/images/templates/real-estate/re1-1.webp","/images/templates/real-estate/re1-2.png","/images/templates/real-estate/re1-3.png","/images/templates/real-estate/re1-4.png","/images/templates/real-estate/re1-5.png"],
            tags: ["TapSolar","PM Surya Ghar","Subsidy Calc","Professional","Clean"],
            price: "₹2,499",
            features: ["Subsidy & EMI Calculator","1kW–10kW Kit Specs","Roof Survey WhatsApp","DISCOM Net-Meter Guide","Case Study Gallery"],
            pages: 6,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 're-2',
            title: "Kanha Construction & Interiors",
            description: "Architecture, turnkey construction & modular interior portfolio with per-sq-ft estimator and blueprint gallery.",
            image: "/images/templates/real-estate/re2-1.png",
            gallery: ["/images/templates/real-estate/re2-1.png","/images/templates/real-estate/re2-2.png","/images/templates/real-estate/re2-2.webp","/images/templates/real-estate/re2-3.png"],
            tags: ["Construction","Interiors","Cost Estimator","Elegant","Dark"],
            price: "₹2,499",
            features: ["Sq.Ft Construction Calc","2BHK/3BHK Floorplans","Material Spec Matrix","Site Visit Booking","Kanpur/Lucknow SEO"],
            pages: 8,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 're-3',
            title: "AwasMitra Property Desk",
            description: "Verified residential plots, flats & commercial shop listings with interactive EMI breakdown & WhatsApp broker routing.",
            image: "/images/templates/real-estate/re3-1.png",
            gallery: ["/images/templates/real-estate/re3-1.png","/images/templates/real-estate/re3-2.png","/images/templates/real-estate/re3-3.png","/images/templates/real-estate/re3-4.png"],
            tags: ["Property CRM","Plot Listings","EMI Calc","Professional","Minimalist"],
            price: "₹4,999",
            features: ["RERA Badge Display","Location Map Pin","Instant Brochure PDF","Home Loan EMI Tool","Lead CRM Webhook"],
            pages: 10,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 're-4',
            title: "Vastu Single-Project Launch",
            description: "High-impact single-page launch site for a new housing township or commercial plaza with pre-launch token CTA.",
            image: "/images/templates/real-estate/re4-1.png",
            gallery: ["/images/templates/real-estate/re4-1.png","/images/templates/real-estate/re4-2.png","/images/templates/real-estate/re4-3.png","/images/templates/real-estate/re4-4.png"],
            tags: ["Township Launch","Pre-Book","Brochure PDF","Bold","Dark"],
            price: "₹1,499",
            features: ["Amenities Spotlight","Downloadable Floorplan","WhatsApp Site Cab CTA","Pricing Tier Grid","Fast Mobile Render"],
            pages: 1,
            structure: 'Single Page',
            type: 'Landing Page',
            cms: 'Static'
        },
        {
            id: 're-5',
            title: "SolarWallet & P2P Telemetry",
            description: "Enterprise solar asset & energy credit dashboard for EPC installers managing commercial rooftop fleets.",
            image: "/images/templates/real-estate/re5-1.png",
            gallery: ["/images/templates/real-estate/re5-1.png","/images/templates/real-estate/re5-2.png","/images/templates/real-estate/re5-3.png","/images/templates/real-estate/re5-4.png","/images/templates/real-estate/re5-5.png"],
            tags: ["Solar Telemetry","EPC Portal","Dashboard","Dark","Dynamic"],
            price: "₹14,999",
            features: ["kWh Generation Graph","Inverter Health Alerts","Client Billing Export","Subsidy Status Tracker","API Telemetry"],
            pages: 12,
            structure: 'Multi Page',
            type: 'Dashboard',
            cms: 'Dynamic (CMS)'
        }
    ],
    'restaurant': [
        {
            id: 'rest-1',
            title: "RestaurantOS QR Menu & KDS",
            description: "Zero-commission restaurant & cafe OS: table QR ordering, kitchen display sync & direct UPI settlement.",
            image: "/images/templates/restaurant/rest1-1.png",
            gallery: ["/images/templates/restaurant/rest1-1.png","/images/templates/restaurant/rest1-2.png","/images/templates/restaurant/rest1-3.png","/images/templates/restaurant/rest1-4.png"],
            tags: ["RestaurantOS","Zero Commission","QR Menu","Dark","Bold"],
            price: "₹2,499",
            features: ["Zero Zomato/Swiggy Fee","Live Veg/Non-Veg Filter","Table QR Generator","Direct UPI Bill Split","WhatsApp Takeaway"],
            pages: 5,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'rest-2',
            title: "MithaiWala Festive Pre-Order",
            description: "Designed for sweet shops & bakeries: kg/box weight selector, corporate hamper quotes & GST counter bill.",
            image: "/images/templates/restaurant/rest2-1.png",
            gallery: ["/images/templates/restaurant/rest2-1.png","/images/templates/restaurant/rest2-2.png","/images/templates/restaurant/rest2-3.png"],
            tags: ["Mithai Shop","Bulk Hampers","UPI Cart","Colorful","Elegant"],
            price: "₹1,499",
            features: ["Weight Variant Picker","Diwali/Shaadi Bulk CTA","Self-Pickup Countdown","WhatsApp Order Slip","5% GST Billing"],
            pages: 4,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'rest-3',
            title: "ChaiTapri & Cloud Kitchen",
            description: "Fast single-page menu engineered for cloud kitchens and QSR outlets prioritizing repeat direct WhatsApp orders.",
            image: "/images/templates/restaurant/rest3-1.png",
            gallery: ["/images/templates/restaurant/rest3-1.png","/images/templates/restaurant/rest3-2.png","/images/templates/restaurant/rest3-3.png"],
            tags: ["Cloud Kitchen","QSR Combo","WhatsApp Cart","Dynamic","Bold"],
            price: "₹1,199",
            features: ["1-Tap Combo Add-Ons","Delivery Radius Checker","UPI QR at Doorstep","Repeat Order Link","GMB Food Menu Sync"],
            pages: 1,
            structure: 'Single Page',
            type: 'Landing Page',
            cms: 'Static'
        },
        {
            id: 'rest-4',
            title: "Bhojanalaya Family Dining",
            description: "Warm hospitality storefront with thali specials, party hall reservation form & verified local diner reviews.",
            image: "/images/templates/restaurant/rest4-1.png",
            gallery: ["/images/templates/restaurant/rest4-1.png","/images/templates/restaurant/rest4-2.png","/images/templates/restaurant/rest4-3.png","/images/templates/restaurant/rest4-4.png"],
            tags: ["Family Dining","Banquet Hall","Table Book","Elegant","Clean"],
            price: "₹1,499",
            features: ["Banquet Inquiry Desk","Special Thali Showcase","Google Map Directions","Pure Veg Badge","Fast Image Strip"],
            pages: 5,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Static'
        },
        {
            id: 'rest-5',
            title: "BakeHouse Custom Cake Studio",
            description: "Interactive flavour/tier cake configurator with advance 50% UPI booking & celebration photo gallery.",
            image: "/images/templates/restaurant/rest5-1.png",
            gallery: ["/images/templates/restaurant/rest5-1.png","/images/templates/restaurant/rest5-2.png","/images/templates/restaurant/rest5-3.png"],
            tags: ["Bakery","Custom Cakes","UPI Advance","Minimalist","Colorful"],
            price: "₹2,499",
            features: ["Tier & Flavour Builder","Message-on-Cake Input","Same-Day Slot Alert","WhatsApp Mockup Ping","Invoice Auto-PDF"],
            pages: 6,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)'
        }
    ],
    'ecommerce': [
        {
            id: 'ecom-1',
            title: "DukaanMitra Munim Jewellery ERP",
            description: "Flagship Kanpur/Unnao jeweller blueprint: live 24K/22K/18K gold & 999/925 silver rate calc, 3% GST double-entry ledger & dynamic UPI QR.",
            image: "/images/templates/ecommerce/ecom1-1.png",
            gallery: ["/images/templates/ecommerce/ecom1-1.png","/images/templates/ecommerce/ecom1-1.webp","/images/templates/ecommerce/ecom1-2.png","/images/templates/ecommerce/ecom1-3.png","/images/templates/ecommerce/ecom1-4.png"],
            tags: ["Munim ERP","Jewellery 24K/22K","3% GST Ledger","Dark","Elegant"],
            price: "₹4,999",
            features: ["Live Gold & Silver Calculator","Making + 3% GST Breakdown","Double-Entry & Girvi Ledger","Dynamic UPI QR Reconcile","OpenWA WhatsApp Invoice"],
            pages: 10,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'ecom-2',
            title: "Dukan Doctor Kirana & Starter Kit",
            description: "Showcase for Dukan Doctor 18 SKUs & 3 Starter Kits (New Shop ₹2,499, Daily Packing ₹1,199, Counter Setup ₹1,499) with instant WhatsApp reorder.",
            image: "/images/templates/ecommerce/ecom2-1.png",
            gallery: ["/images/templates/ecommerce/ecom2-1.png","/images/templates/ecommerce/ecom2-2.png","/images/templates/ecommerce/ecom2-3.png","/images/templates/ecommerce/ecom2-3.webp"],
            tags: ["Dukan Doctor","18 SKUs","Starter Kits","Bold","Dynamic"],
            price: "₹1,499",
            features: ["₹1,199 / ₹1,499 / ₹2,499 Kits","1-Click WhatsApp Reorder","Cash-on-Delivery & UPI","Voice-Note Order Ingress","Kirana Stock Alerts"],
            pages: 6,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'ecom-3',
            title: "BazaarSync Wholesale Portal",
            description: "B2B distributor catalogue with MOQ tier pricing, party-wise udhar khatabook & bulk GST proforma PDF export.",
            image: "/images/templates/ecommerce/ecom3-1.png",
            gallery: ["/images/templates/ecommerce/ecom3-1.png","/images/templates/ecommerce/ecom3-2.png","/images/templates/ecommerce/ecom3-3.png"],
            tags: ["B2B Wholesale","MOQ Pricing","BazaarSync","Professional","Clean"],
            price: "₹4,999",
            features: ["MOQ Slab Pricing","Party Udhar Statement","GSTIN Sample Validator","Bulk CSV Cart Import","WhatsApp Dispatch Alert"],
            pages: 9,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'ecom-4',
            title: "Vastra Bharat Ethnic D2C",
            description: "Direct-to-consumer apparel & handloom store built on royal-d2c-engine with size guide & Shiprocket tracking.",
            image: "/images/templates/ecommerce/ecom4-1.png",
            gallery: ["/images/templates/ecommerce/ecom4-1.png","/images/templates/ecommerce/ecom4-2.png","/images/templates/ecommerce/ecom4-3.png"],
            tags: ["D2C Apparel","Size Matrix","UPI Checkout","Elegant","Minimalist"],
            price: "₹2,499",
            features: ["Variant & Size Matrix","Prepaid UPI Discount","Tracking Webhook UI","Lookbook Carousel","COD Verification Ping"],
            pages: 7,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'ecom-5',
            title: "PetsJanu & Niche D2C Store",
            description: "Multi-category D2C storefront with subscription autoship packs, vet/expert WhatsApp help & fast mobile cart.",
            image: "/images/templates/ecommerce/ecom5-1.png",
            gallery: ["/images/templates/ecommerce/ecom5-1.png","/images/templates/ecommerce/ecom5-2.png","/images/templates/ecommerce/ecom5-3.png"],
            tags: ["Niche D2C","Autoship","WhatsApp Cart","Colorful","Dynamic"],
            price: "₹2,499",
            features: ["Monthly Autoship Toggle","Breed/Size Filter","Instant UPI Checkout","Verified Customer Photos","AEO Product Schema"],
            pages: 8,
            structure: 'Multi Page',
            type: 'E-commerce',
            cms: 'Dynamic (CMS)'
        }
    ],
    'portfolio': [
        {
            id: 'port-1',
            title: "AgencyOS 18% GST & Proposals",
            description: "Freelancer & dev-shop operating system: milestone Kanban, scope proposals, client onboarding & 18% GST UPI settlement.",
            image: "/images/templates/portfolio/port1-1.png",
            gallery: ["/images/templates/portfolio/port1-1.png","/images/templates/portfolio/port1-1.webp","/images/templates/portfolio/port1-2.png","/images/templates/portfolio/port1-3.png","/images/templates/portfolio/port1-4.png","/images/templates/portfolio/port1-5.png"],
            tags: ["AgencyOS","18% GST Invoice","UPI Escrow","Minimalist","Dark"],
            price: "₹1,499",
            features: ["Milestone Scope Builder","18% GST Auto-Invoice","Direct UPI Settlement","Client Portal Preview","MIT Open-Source Base"],
            pages: 5,
            structure: 'Multi Page',
            type: 'Dashboard',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'port-2',
            title: "1nsharma-labs Sovereign AI Hub",
            description: "Interactive 3D developer ecosystem showcase featuring SlashGraph, TokenArmor, PromptArmor, DroidArmor & OmniMCP.",
            image: "/images/templates/portfolio/port2-1.png",
            gallery: ["/images/templates/portfolio/port2-1.png","/images/templates/portfolio/port2-2.png","/images/templates/portfolio/port2-2.webp","/images/templates/portfolio/port2-3.png","/images/templates/portfolio/port2-4.png","/images/templates/portfolio/port2-5.png","/images/templates/portfolio/port2-6.png"],
            tags: ["1nsharma-labs","Open-Core AI","MCP Ready","Dark","Dynamic"],
            price: "₹2,499",
            features: ["npx / pip CLI Install Card","Android .apk & Web .io Links","Apache 2.0 + BSL 1.1 Badge","Sponsor Slot Engine","llms.txt & AEO"],
            pages: 8,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Static'
        },
        {
            id: 'port-3',
            title: "TokenArmor & PromptArmor Docs",
            description: "FinOps AI gateway & sub-2ms prompt injection firewall product landing with live cost-savings & guardrail simulator.",
            image: "/images/templates/portfolio/port3-1.png",
            gallery: ["/images/templates/portfolio/port3-1.png","/images/templates/portfolio/port3-2.png","/images/templates/portfolio/port3-3.png","/images/templates/portfolio/port3-4.png"],
            tags: ["TokenArmor","PromptArmor","AI Security","Dark","Bold"],
            price: "₹4,999",
            features: ["Sub-2ms Guardrail Demo","Token FinOps Calculator","SecretArmor Leak Check","OpenAI/Gemini Proxy","Docker Quickstart"],
            pages: 6,
            structure: 'Multi Page',
            type: 'Dashboard',
            cms: 'Static'
        },
        {
            id: 'port-4',
            title: "SlashGraph Architecture Map",
            description: "Interactive repository & URL intelligence graph visualizer built for engineering teams auditing complex codebases.",
            image: "/images/templates/portfolio/port4-1.png",
            gallery: ["/images/templates/portfolio/port4-1.png","/images/templates/portfolio/port4-2.png","/images/templates/portfolio/port4-3.png","/images/templates/portfolio/port4-4.png"],
            tags: ["SlashGraph","AST Graph","Repo Intel","Dark","Minimalist"],
            price: "₹4,999",
            features: ["AST + Mermaid Diagram","MCP Server Inspector","Zero-Retention Privacy","Export Architecture JSON","0.6s Interactive Graph"],
            pages: 4,
            structure: 'Multi Page',
            type: 'Dashboard',
            cms: 'Dynamic (CMS)'
        },
        {
            id: 'port-5',
            title: "AEMY Founder & MSME Identity",
            description: "Two-layer /0to99 Hinglish utility & /100 Sovereign AI hub crafted for builders, consultants & UDYAM-registered labs.",
            image: "/images/templates/portfolio/port5-1.png",
            gallery: ["/images/templates/portfolio/port5-1.png","/images/templates/portfolio/port5-2.png","/images/templates/portfolio/port5-3.png","/images/templates/portfolio/port5-4.png"],
            tags: ["AEMY Funnel","MSME Identity","GC-Made in India","Elegant","Dark"],
            price: "₹2,499",
            features: ["Dual Audience Funnel","Udyam Trust Verification","3-Second Magic Hero","WhatsApp + Email Router","Multilingual Support"],
            pages: 6,
            structure: 'Multi Page',
            type: 'Full Website',
            cms: 'Static'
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
