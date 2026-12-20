"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Store, Layers, Globe2, CheckCircle2, Sparkles } from "lucide-react";
import ConsultationForm from "@/components/ConsultationForm";
import NextPageButton from "@/components/NextPageButton";

const steps = [
    {
        id: "01",
        title: "Connect Dukaan & Catalog",
        description:
            "Share your store category, GSTIN, or SKU list on WhatsApp. Pick a Dukan Doctor starter kit or Munim blueprint tailored for your sector.",
        icon: Store,
    },
    {
        id: "02",
        title: "Assemble OS & Live Rates",
        description:
            "We configure MitraOS WhatsApp CRM, live 24K/22K gold & 999 silver rate tables, dynamic UPI QR pay, and double-entry GST khata.",
        icon: Layers,
    },
    {
        id: "03",
        title: "Go Live Across Bharat",
        description:
            "Launch on your own domain with Google Maps AEO, playable product walkthroughs, and 24x7 automated WhatsApp invoicing.",
        icon: Globe2,
    },
];

// Step 1: 3D WhatsApp & Dukaan Signal Matrix (Theme-Aware Light/Dark)
const Step1Visual = () => (
    <div className="studio-3d-stage w-full">
        <div className="studio-3d-card relative w-full aspect-[16/10] max-h-[290px] flex flex-col justify-between bg-card/95 border border-border rounded-2xl overflow-hidden p-5">
            <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    WHATSAPP INGRESS: ACTIVE
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-accent">
                    DUKAN DOCTOR · 18 SKUS
                </span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-auto py-3">
                {[
                    { tag: "KIT 01", name: "Daily Packing", price: "₹1,199" },
                    { tag: "KIT 02", name: "Counter Setup", price: "₹1,499" },
                    { tag: "KIT 03", name: "MitraOS Full", price: "₹2,499" },
                ].map((item) => (
                    <motion.div
                        key={item.tag}
                        whileHover={{ y: -3, scale: 1.02 }}
                        className="rounded-xl border border-border bg-muted/50 p-3 flex flex-col justify-between"
                    >
                        <span className="font-mono text-[9px] font-bold text-accent uppercase">{item.tag}</span>
                        <span className="font-display text-xs md:text-sm font-bold text-foreground mt-1">{item.name}</span>
                        <span className="font-mono text-xs font-black text-primary mt-2">{item.price}</span>
                    </motion.div>
                ))}
            </div>

            <div className="flex items-center justify-between border-t border-border pt-2.5 font-mono text-[10px] text-muted-foreground">
                <span>HINGLISH VOICE / IMAGE PARSER</span>
                <span className="text-primary font-bold">CATALOG READY ✓</span>
            </div>
        </div>
    </div>
);

// Step 2: 3D Isometric OS & Jewellery ERP Architecture Stack
const Step2Visual = () => (
    <div className="studio-3d-stage w-full">
        <div className="studio-3d-card relative w-full aspect-[16/10] max-h-[290px] flex flex-col justify-between bg-card/95 border border-border rounded-2xl overflow-hidden p-5">
            <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                    MUNIM CORE · 4 SERVICES
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
                    24K / 22K / 999 LIVE
                </span>
            </div>

            <div className="flex flex-col gap-2 my-auto py-2">
                {[
                    { svc: "munim-core", detail: "Double-Entry Khata · 3% GST & Girvi Ledger", badge: "100% INVARIANT" },
                    { svc: "munim-storefront", detail: "Live Bullion Rate Calculator & Catalogue", badge: "REAL-TIME" },
                    { svc: "munim-pay + wa", detail: "Dynamic UPI QR Reconcile · WhatsApp Invoice", badge: "ZERO COMMISSION" },
                ].map((layer, i) => (
                    <motion.div
                        key={layer.svc}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-border bg-muted/45"
                    >
                        <div className="min-w-0">
                            <div className="font-mono text-[11px] font-bold text-foreground">{layer.svc}</div>
                            <div className="text-[11px] text-muted-foreground truncate">{layer.detail}</div>
                        </div>
                        <span className="shrink-0 font-mono text-[9px] font-bold px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25">
                            {layer.badge}
                        </span>
                    </motion.div>
                ))}
            </div>

            <div className="flex items-center justify-between border-t border-border pt-2.5 font-mono text-[10px] text-muted-foreground">
                <span className="text-accent font-bold">UPI RECONCILE: AUTO</span>
                <span className="text-primary font-bold">DOUBLE-ENTRY: 100%</span>
            </div>
        </div>
    </div>
);

// Step 3: Bharat Commerce Launch & AEO Orbit
const Step3Visual = () => (
    <div className="studio-3d-stage w-full">
        <div className="studio-3d-card relative w-full aspect-[16/10] max-h-[290px] flex flex-col justify-between bg-card/95 border border-border rounded-2xl overflow-hidden p-5">
            <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                    <Sparkles className="w-3 h-3" />
                    AEO · GMB 3-PACK · PWA
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-accent">
                    KANPUR → ALL BHARAT
                </span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-auto py-3">
                {[
                    { city: "Shubh & Frontier", role: "Bullion Live-Rate ERP" },
                    { city: "Royal D2C Engine", role: "Shiprocket + Native MCP" },
                    { city: "TapSolar & PetsJanu", role: "Storefront + WhatsApp Cart" },
                    { city: "Kanpur / Unnao AEO", role: "Google Maps + Search Graph" },
                ].map((node) => (
                    <div
                        key={node.city}
                        className="rounded-xl border border-border bg-muted/45 px-3 py-2.5 flex items-start gap-2"
                    >
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <div className="min-w-0">
                            <div className="text-xs font-bold text-foreground truncate">{node.city}</div>
                            <div className="text-[10px] text-muted-foreground truncate">{node.role}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex items-center justify-between border-t border-border pt-2.5 font-mono text-[10px] text-muted-foreground">
                <span className="text-foreground font-semibold">WHATSAPP BILLING: 24x7</span>
                <span className="text-primary font-bold">PLATFORM FEE: 0%</span>
            </div>
        </div>
    </div>
);

export default function InteractiveSetupSection() {
    const [activeStep, setActiveStep] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % steps.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [activeStep]);

    const handleSelectStep = (index: number) => {
        setActiveStep(index);
    };

    return (
        <section className="relative w-full pt-8 pb-4 z-20">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-8 md:mb-10"
                >
                    <span className="text-primary font-display font-bold text-xs tracking-[0.35em] uppercase">
                        DukaanMitra Studio Workflow
                    </span>
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-black tracking-normal text-foreground uppercase leading-[1.25] mt-3">
                        Deploy Your <span className="text-primary italic">Stack</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[340px] mb-8">
                    <div className="lg:col-span-5 space-y-3">
                        {steps.map((step, idx) => {
                            const isActive = activeStep === idx;
                            return (
                                <div
                                    key={step.id}
                                    onClick={() => handleSelectStep(idx)}
                                    className={`group cursor-pointer p-4 rounded-xl border transition-all duration-300 relative overflow-hidden backdrop-blur-md ${
                                        isActive
                                            ? "border-primary/50 bg-card shadow-lg"
                                            : "border-border bg-card/65 hover:border-primary/30 hover:bg-card"
                                    }`}
                                >
                                    {isActive && (
                                        <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.06] to-transparent pointer-events-none" />
                                    )}
                                    <div className="flex items-start gap-4 relative z-10">
                                        <div className="relative shrink-0 flex items-center justify-center">
                                            <span
                                                className={`text-2xl font-display font-black leading-none transition-colors duration-300 ${
                                                    isActive ? "text-primary" : "text-muted-foreground/50"
                                                }`}
                                            >
                                                {step.id}
                                            </span>
                                            {isActive && (
                                                <span className="absolute -top-1 -right-1.5 w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <h3
                                                className={`text-base font-display font-bold uppercase tracking-wider transition-colors duration-300 ${
                                                    isActive ? "text-foreground" : "text-foreground/75"
                                                }`}
                                            >
                                                {step.title}
                                            </h3>

                                            <AnimatePresence initial={false}>
                                                {isActive && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                                        animate={{ height: "auto", opacity: 1, marginTop: 8 }}
                                                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                                        className="overflow-hidden"
                                                    >
                                                        <p className="text-sm text-muted-foreground leading-relaxed font-normal">
                                                            {step.description}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>

                                            <div className="mt-4 w-full h-1 bg-muted rounded-full overflow-hidden">
                                                {isActive ? (
                                                    <motion.div
                                                        key={activeStep}
                                                        className="h-full bg-primary"
                                                        initial={{ width: "0%" }}
                                                        animate={{ width: "100%" }}
                                                        transition={{ duration: 5, ease: "linear" }}
                                                    />
                                                ) : (
                                                    <div className="h-full bg-transparent w-0" />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="lg:col-span-7 relative flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeStep}
                                initial={{ opacity: 0, scale: 0.98, y: -12 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.98, y: 12 }}
                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                className="w-full"
                            >
                                {activeStep === 0 && <Step1Visual />}
                                {activeStep === 1 && <Step2Visual />}
                                {activeStep === 2 && <Step3Visual />}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <div className="relative z-20 -mt-4 mb-4 flex flex-col items-center">
                <NextPageButton
                    href="/investment"
                    label="PRICING"
                    className="h-[120px] md:h-[140px]"
                />
                <div className="h-6 flex items-center justify-center mt-2 mb-4">
                    <span className="text-[10px] sm:text-xs md:text-sm font-display tracking-[0.2em] text-primary font-black uppercase text-center select-none pointer-events-none whitespace-nowrap">
                        DUKAN DOCTOR KITS FROM ₹1,199 · MUNIM ERP FROM ₹4,999
                    </span>
                </div>
            </div>

            <div className="container mx-auto px-6 max-w-6xl mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="studio-3d-card p-8 md:p-10 rounded-2xl border border-border bg-card/90 flex flex-col justify-between h-full"
                    >
                        <div className="flex-1">
                            <span className="text-[10px] font-display font-bold tracking-[0.3em] uppercase text-primary">
                                Partner &amp; Referral Desk
                            </span>
                            <h3 className="text-2xl md:text-3xl font-display font-black text-foreground uppercase tracking-tight mt-3">
                                Refer <span className="text-primary italic">&amp;</span> Earn
                            </h3>
                            <p className="text-muted-foreground text-sm mt-4 leading-relaxed">
                                Connect jewellers, clinics, or D2C founders with DukaanMitra Studio &amp; unlock mutual project benefits.
                            </p>
                            <ul className="mt-8 space-y-4">
                                {[
                                    "Share business category & founder WhatsApp details",
                                    "Receive bespoke storefront & Munim ERP scope in 24h",
                                    "Friend saves on launch, partner earns verified payout",
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4">
                                        <span className="w-6 h-6 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center text-xs text-primary font-bold shrink-0 mt-0.5">
                                            {i + 1}
                                        </span>
                                        <span className="text-sm text-foreground/85 leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="mt-8">
                            <Link
                                href="/referral"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 bg-primary text-primary-foreground text-sm font-display font-bold uppercase tracking-widest hover:bg-primary/90 transition-all duration-300 rounded-full shadow-md"
                            >
                                Open Partner Desk
                                <ArrowRight size={14} />
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                        className="studio-3d-card p-8 md:p-10 rounded-2xl border border-border bg-card/90 flex flex-col justify-between h-full"
                    >
                        <div className="flex-1">
                            <span className="text-[10px] font-display font-bold tracking-[0.3em] uppercase text-accent">
                                Direct Kanpur Engineering Desk
                            </span>
                            <h3 className="text-2xl md:text-3xl font-display font-black text-foreground uppercase tracking-tight mt-3">
                                Ready to <span className="text-primary italic">Build?</span>
                            </h3>
                            <p className="text-muted-foreground text-sm mt-4 leading-relaxed mb-8">
                                Launch your DukaanMitra storefront, Jewellery ERP, or AI automation flow this week.
                            </p>
                        </div>
                        <div className="mt-auto">
                            <ConsultationForm />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
