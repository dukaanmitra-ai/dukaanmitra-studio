"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import Magnetic from "./Magnetic";
import { ArrowRight, ScanLine } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { useNetwork } from "@/context/NetworkContext";

const box1Images = [
    "/images/systems/mitra-os.svg",
    "/images/systems/munim-erp.svg",
    "/images/systems/dukan-doctor.svg",
    "/images/systems/aemy-ai-suite.svg",
];

const box2Images = [
    "/images/systems/tap-solar.svg",
    "/images/systems/pets-janu.svg",
    "/images/systems/banke-bihari.svg",
    "/images/systems/kanha-interiors.svg",
];

const box4Images = [
    "/images/systems/tulika-salon.svg",
    "/images/systems/agency-rest-os.svg",
    "/images/systems/royal-d2c.svg",
    "/images/systems/mitra-os.svg",
];

const wordVariants = {
    initial: { opacity: 0, y: 28, skewY: 3, filter: "blur(8px)" },
    animate: (idx: number) => ({
        opacity: 1,
        y: 0,
        skewY: 0,
        filter: "blur(0px)",
        transition: {
            delay: idx * 0.075,
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1] as const,
        },
    }),
    exit: (idx: number) => ({
        opacity: 0,
        y: -24,
        skewY: -2,
        filter: "blur(6px)",
        transition: {
            delay: idx * 0.04,
            duration: 0.4,
            ease: [0.7, 0, 0.84, 0] as const,
        },
    }),
};

const HeroSection = () => {
    const { language } = useLanguage();
    const { effectiveDataSaver, isLowNetwork } = useNetwork();
    const sectionRef = useRef<HTMLElement>(null);
    const [slideIndex, setSlideIndex] = useState(0);
    const [tick, setTick] = useState(0);

    // Slideshow timer (paused on low network / data-saver)
    useEffect(() => {
        if (effectiveDataSaver || isLowNetwork) {
            setSlideIndex(0);
            return;
        }
        const interval = setInterval(() => {
            setSlideIndex((prev) => (prev + 1) % 4);
        }, 3200);
        return () => clearInterval(interval);
    }, [effectiveDataSaver, isLowNetwork]);

    // Kinetic typography cadence
    useEffect(() => {
        const interval = setInterval(() => {
            setTick((prev) => prev + 1);
        }, 3600);
        return () => clearInterval(interval);
    }, []);

    // Scroll fade + compositor parallax + cursor spotlight coordinates
    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        let rAF = 0;

        const handleScroll = () => {
            if (!rAF) {
                rAF = requestAnimationFrame(() => {
                    const y = window.scrollY;
                    if (y <= 500) {
                        const opacity = Math.max(0, 1 - y / 400);
                        el.style.setProperty("--hero-scroll", `${y}px`);
                        el.style.setProperty("--hero-opacity", `${opacity}`);
                        el.style.setProperty("--hero-pe", opacity === 0 ? "none" : "auto");
                    }
                    rAF = 0;
                });
            }
        };

        const handlePointer = (e: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            const px = ((e.clientX - rect.left) / rect.width) * 100;
            const py = ((e.clientY - rect.top) / rect.height) * 100;
            el.style.setProperty("--spot-x", `${px.toFixed(2)}%`);
            el.style.setProperty("--spot-y", `${py.toFixed(2)}%`);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        el.addEventListener("pointermove", handlePointer, { passive: true });
        return () => {
            window.removeEventListener("scroll", handleScroll);
            el.removeEventListener("pointermove", handlePointer);
            if (rAF) cancelAnimationFrame(rAF);
        };
    }, []);

    const fontStyles = [
        "font-sans font-black tracking-tighter uppercase",
        "font-serif italic font-light tracking-wide",
        "font-mono tracking-wider uppercase font-semibold",
        "font-serif font-extrabold uppercase tracking-tight",
    ];

    const getAlternates = (rowNum: number, index: number) => {
        switch (language) {
            case "hi":
                if (rowNum === 1) return index === 0 ? "अपनी दुकान" : "रिटेल ओएस";
                if (rowNum === 2) return index === 0 ? "अब बनेगी" : "भारत के";
                if (rowNum === 3) return index === 0 ? "डिजिटल" : "हर शहर";
                return index === 0 ? "ब्रांड।" : "के लिए।";
            case "es":
                if (rowNum === 1) return index === 0 ? "APNI DUKAAN" : "MITRA OS";
                if (rowNum === 2) return index === 0 ? "IMPULSA" : "CADA TIENDA";
                if (rowNum === 3) return index === 0 ? "COMERCIO" : "CON IA Y";
                return index === 0 ? "SIN FRENOS." : "AEMY LABS.";
            case "fr":
                if (rowNum === 1) return index === 0 ? "APNI DUKAAN" : "MITRA OS";
                if (rowNum === 2) return index === 0 ? "PROPULSE" : "CHAQUE";
                if (rowNum === 3) return index === 0 ? "VOTRE RÉSEAU" : "COMMERCE";
                return index === 0 ? "DIGITAL." : "EN LIGNE.";
            case "ja":
                if (rowNum === 1) return index === 0 ? "APNI DUKAAN" : "MITRA OS";
                if (rowNum === 2) return index === 0 ? "次世代の" : "小売OS";
                if (rowNum === 3) return index === 0 ? "店舗DXを" : "インドから";
                return index === 0 ? "加速する。" : "世界へ。";
            case "en":
            default:
                if (rowNum === 1) return index === 0 ? "APNI DUKAAN" : "RETAIL OS";
                if (rowNum === 2) return index === 0 ? "BUILT FOR" : "POWERED BY";
                if (rowNum === 3) return index === 0 ? "BHARAT'S" : "MITRA AI &";
                return index === 0 ? "GROWTH." : "AEMY LABS.";
        }
    };

    const getLineState = (lineNum: number) => {
        const alternateIndex = tick % 2;
        const fontIndex = tick % 4;
        return {
            text: getAlternates(lineNum, alternateIndex),
            fontClass: fontStyles[fontIndex],
            key: `${lineNum}-${tick}`,
        };
    };

    const lineState1 = getLineState(1);
    const lineState2 = getLineState(2);
    const lineState3 = getLineState(3);
    const lineState4 = getLineState(4);

    const slideshowStyle: React.CSSProperties = {
        transform: "translateY(var(--hero-scroll, 0px)) translateZ(0)",
        opacity: "var(--hero-opacity, 1)" as unknown as number,
        pointerEvents: "var(--hero-pe, auto)" as unknown as "auto" | "none",
    };

    const renderKineticRow = (
        state: { text: string; fontClass: string; key: string },
        alignClass: string,
        accentColor?: string
    ) => (
        <AnimatePresence mode="wait" initial={false}>
            <motion.span
                key={state.key}
                className={`absolute ${alignClass} flex items-center gap-[0.26em] origin-center transform-gpu text-white tracking-tighter text-[6.4vw] lg:text-[6.6vw] ${state.fontClass}`}
                style={{ lineHeight: "1", whiteSpace: "nowrap", color: accentColor }}
            >
                {state.text.split(" ").map((word, idx) => (
                    <motion.span
                        key={idx}
                        custom={idx}
                        variants={wordVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="inline-block"
                    >
                        {word}
                    </motion.span>
                ))}
            </motion.span>
        </AnimatePresence>
    );

    return (
        <section
            ref={sectionRef}
            id="home"
            className="relative w-full h-[100dvh] z-10 overflow-hidden flex flex-col items-center justify-center border-none py-10 px-4 md:px-8 select-none"
            style={{
                background:
                    "radial-gradient(620px circle at var(--spot-x, 50%) var(--spot-y, 45%), rgba(37, 211, 102, 0.12), rgba(197, 155, 87, 0.05) 38%, transparent 72%)",
            }}
        >
            <h1 className="sr-only">
                DukaanMitra Studio — Apni Dukaan Powered by MitraOS, Frontier Munim Jewellery ERP &amp; AEMY Intelligence Labs (Kanpur)
            </h1>

            {/* Subtle Orbital Horizon Halo */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute w-[540px] h-[540px] md:w-[760px] md:h-[760px] rounded-full border border-[#C59B57]/15"
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            >
                <span className="absolute -top-1.5 left-1/2 w-3 h-3 -translate-x-1/2 rounded-full bg-[#25D366] shadow-[0_0_16px_#25D366]" />
                <span className="absolute -bottom-1.5 left-1/2 w-2.5 h-2.5 -translate-x-1/2 rounded-full bg-[#C59B57] shadow-[0_0_14px_#C59B57]" />
            </motion.div>

            <div
                className="container mx-auto relative z-30 flex flex-col items-center justify-center h-full max-h-[74dvh] md:max-h-[82dvh] w-full max-w-6xl border-none pointer-events-none mix-blend-difference"
                style={{ mixBlendMode: "difference" }}
            >
                {/* Compact Identity Pill */}
                <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="hidden md:inline-flex items-center gap-2.5 px-4 py-1.5 mb-4 rounded-full border border-[#C59B57]/35 bg-[#060908]/75 backdrop-blur-md text-[11px] font-mono uppercase tracking-[0.2em] text-[#C59B57]"
                >
                    <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                    <span>DukaanMitra Studio · MitraOS · Munim ERP · Kanpur HQ</span>
                </motion.div>

                {/* 1. DESKTOP ONLY: 4-Row Kinetic Typography + Live Showcase Tiles */}
                <div className="hidden md:flex flex-col gap-3 sm:gap-5 md:gap-6 lg:gap-7 select-none my-auto w-full max-w-4xl px-8 text-white">
                    {/* Row 1 */}
                    <div className="flex items-center justify-between w-full pl-[4%] pr-[5%]">
                        <div className="relative h-[1.35em] flex items-center flex-1 justify-start z-20 mix-blend-difference">
                            {renderKineticRow(lineState1, "left-0")}
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.06, rotateY: -6, rotateX: 3 }}
                            transition={{ type: "spring", stiffness: 260, damping: 20 }}
                            className="relative aspect-[16/10] w-[24%] lg:w-[14vw] rounded-xl border border-[#C59B57]/35 overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.45)] bg-[#090D12] pointer-events-auto z-10 transform-gpu"
                            style={slideshowStyle}
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={box1Images[slideIndex]}
                                    initial={{ opacity: 0, scale: 1.06 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.96 }}
                                    transition={{ duration: 0.55, ease: "easeInOut" }}
                                    className="absolute inset-0 w-full h-full"
                                >
                                    <Image
                                        src={box1Images[slideIndex]}
                                        alt="DukaanMitra Core Operating Systems"
                                        fill
                                        unoptimized
                                        priority={slideIndex === 0}
                                        className="object-cover object-center"
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </motion.div>
                    </div>

                    {/* Row 2 */}
                    <div className="flex items-center justify-between w-full pl-[5%] pr-[4%] -mt-1">
                        <motion.div
                            whileHover={{ scale: 1.06, rotateY: 6, rotateX: 3 }}
                            transition={{ type: "spring", stiffness: 260, damping: 20 }}
                            className="relative aspect-[16/10] w-[24%] lg:w-[14vw] rounded-xl border border-[#25D366]/35 overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.45)] bg-[#090D12] pointer-events-auto z-10 transform-gpu"
                            style={slideshowStyle}
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={box2Images[slideIndex]}
                                    initial={{ opacity: 0, scale: 1.06 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.96 }}
                                    transition={{ duration: 0.55, ease: "easeInOut" }}
                                    className="absolute inset-0 w-full h-full"
                                >
                                    <Image
                                        src={box2Images[slideIndex]}
                                        alt="Bharat Client Commerce Deployments"
                                        fill
                                        unoptimized
                                        className="object-cover object-center"
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </motion.div>

                        <div className="relative h-[1.35em] flex items-center flex-1 justify-end z-20 mix-blend-difference">
                            {renderKineticRow(lineState2, "right-0")}
                        </div>
                    </div>

                    {/* Row 3 */}
                    <div className="flex items-center justify-center w-full">
                        <div className="relative h-[1.35em] flex items-center justify-center w-full z-20 mix-blend-difference">
                            {renderKineticRow(lineState3, "left-1/2 -translate-x-1/2")}
                        </div>
                    </div>

                    {/* Row 4 */}
                    <div className="flex items-center justify-between w-full pl-[5%] pr-[4%]">
                        <div className="relative h-[1.35em] flex items-center flex-1 justify-start z-20 mix-blend-difference">
                            {renderKineticRow(lineState4, "left-0")}
                        </div>

                        <div className="flex items-center gap-6 z-10">
                            <motion.div
                                whileHover={{ scale: 1.06, rotateY: -6 }}
                                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                                className="relative aspect-[16/10] w-[18%] lg:w-[11vw] rounded-xl border border-[#C59B57]/35 overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.45)] bg-[#090D12] pointer-events-auto z-10 transform-gpu"
                                style={slideshowStyle}
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={box4Images[slideIndex]}
                                        initial={{ opacity: 0, scale: 1.06 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.96 }}
                                        transition={{ duration: 0.55, ease: "easeInOut" }}
                                        className="absolute inset-0 w-full h-full"
                                    >
                                        <Image
                                            src={box4Images[slideIndex]}
                                            alt="DukaanMitra Sector BluePrints"
                                            fill
                                            unoptimized
                                            className="object-cover object-center"
                                        />
                                    </motion.div>
                                </AnimatePresence>
                            </motion.div>

                            <motion.svg
                                animate={{ y: [0, 8, 0] }}
                                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                                className="w-[4.5vw] h-[4.5vw] max-w-[64px] max-h-[64px] text-[#25D366] pointer-events-auto"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                            </motion.svg>
                        </div>
                    </div>
                </div>

                {/* 2. MOBILE ONLY: Structured Kinetic Editorial Grid */}
                <div className="flex md:hidden flex-col gap-4 select-none -mt-[14dvh] mb-[10dvh] w-full text-white px-2">
                    <div className="w-full flex justify-center pointer-events-auto">
                        <div
                            className="relative aspect-[16/10] w-[48vw] rounded-xl border border-[#C59B57]/35 overflow-hidden shadow-[0_10px_24px_rgba(0,0,0,0.35)] bg-[#090D12] transform-gpu z-10"
                            style={slideshowStyle}
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={box1Images[slideIndex]}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="absolute inset-0 w-full h-full"
                                >
                                    <Image
                                        src={box1Images[slideIndex]}
                                        alt="DukaanMitra Core Operating Systems"
                                        fill
                                        unoptimized
                                        className="object-cover object-center"
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="relative h-[1.25em] flex items-center justify-center z-20 mix-blend-difference text-center">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={lineState1.key}
                                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                                className={`absolute flex items-center gap-[0.25em] text-white tracking-tighter text-[8vw] ${lineState1.fontClass}`}
                                style={{ lineHeight: "1", whiteSpace: "nowrap" }}
                            >
                                {lineState1.text}
                            </motion.span>
                        </AnimatePresence>
                    </div>

                    <div className="flex items-center justify-between gap-2 w-full px-3">
                        <div className="relative h-[2.2em] flex-1 flex items-center justify-start z-20 mix-blend-difference">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={`m-${lineState2.key}`}
                                    initial={{ opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 12 }}
                                    transition={{ duration: 0.5 }}
                                    className={`absolute left-0 flex flex-col justify-center items-start text-white tracking-tighter text-[6.2vw] leading-tight ${lineState2.fontClass}`}
                                >
                                    <span>{lineState2.text}</span>
                                    <span className={lineState3.fontClass}>{lineState3.text}</span>
                                </motion.span>
                            </AnimatePresence>
                        </div>
                        <div className="pointer-events-auto shrink-0">
                            <div
                                className="relative aspect-[16/10] w-[36vw] rounded-lg border border-[#25D366]/30 overflow-hidden shadow-[0_10px_20px_rgba(0,0,0,0.25)] bg-[#090D12] transform-gpu z-10"
                                style={slideshowStyle}
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={box2Images[slideIndex]}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.5 }}
                                        className="absolute inset-0 w-full h-full"
                                    >
                                        <Image
                                            src={box2Images[slideIndex]}
                                            alt="Client Commerce Deployments"
                                            fill
                                            unoptimized
                                            className="object-cover object-center"
                                        />
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 w-full px-3">
                        <div className="pointer-events-auto shrink-0">
                            <div
                                className="relative aspect-[16/10] w-[32vw] rounded-lg border border-[#C59B57]/30 overflow-hidden shadow-[0_10px_20px_rgba(0,0,0,0.25)] bg-[#090D12] transform-gpu z-10"
                                style={slideshowStyle}
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={box4Images[slideIndex]}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.5 }}
                                        className="absolute inset-0 w-full h-full"
                                    >
                                        <Image
                                            src={box4Images[slideIndex]}
                                            alt="DukaanMitra Sector BluePrints"
                                            fill
                                            unoptimized
                                            className="object-cover object-center"
                                        />
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                        <div className="relative h-[2.2em] flex-1 flex items-center justify-end z-20 mix-blend-difference pr-2">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={lineState4.key}
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -14 }}
                                    transition={{ duration: 0.5 }}
                                    className={`absolute right-0 flex items-center gap-2 text-right text-white tracking-tighter text-[6.4vw] ${lineState4.fontClass}`}
                                    style={{ lineHeight: "1" }}
                                >
                                    <span>{lineState4.text}</span>
                                    <svg className="w-5 h-5 text-[#25D366] animate-bounce shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                    </svg>
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {/* Left Floating Circle CTA: AI ANALYZE */}
            <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-8 z-10 opacity-0 animate-fade-in animate-duration-1000" style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}>
                <Magnetic>
                    <Link
                        href="/ai-analyze"
                        className="group relative flex flex-col items-center justify-center text-center w-28 h-28 md:w-36 md:h-36 rounded-full transition-all duration-500 hover:scale-110"
                    >
                        <div className="absolute inset-0 rounded-full bg-background/10 backdrop-blur-3xl border border-[#C59B57]/35 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.3,1)] group-hover:scale-[10] group-hover:bg-white z-10" />
                        <span className="relative z-20 flex flex-col items-center justify-center gap-0.5 text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] leading-tight text-white transition-colors duration-500 group-hover:text-black">
                            <span>AI</span>
                            <span>ANALYZE</span>
                            <ScanLine className="w-3.5 h-3.5 md:w-4 md:h-4 mt-0.5 transition-all duration-500 group-hover:rotate-180 group-hover:text-black" />
                        </span>
                    </Link>
                </Magnetic>
            </div>

            {/* Right Floating Circle CTA: AI ONBOARD */}
            <div className="hidden md:block absolute top-1/2 -translate-y-1/2 right-8 z-10 opacity-0 animate-fade-in animate-duration-1000" style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}>
                <Magnetic>
                    <Link
                        href="/ai-onboard"
                        className="group relative flex flex-col items-center justify-center text-center w-28 h-28 md:w-36 md:h-36 rounded-full transition-all duration-500 hover:scale-110"
                    >
                        <div className="absolute inset-0 rounded-full bg-primary transition-all duration-700 ease-[cubic-bezier(0.25,1,0.3,1)] group-hover:scale-[10] group-hover:bg-white z-10" />
                        <span className="relative z-20 flex flex-col items-center justify-center gap-0.5 text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] leading-tight text-white transition-colors duration-500 group-hover:text-black">
                            <span>AI</span>
                            <span>ONBOARD</span>
                            <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 mt-0.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-black" />
                        </span>
                    </Link>
                </Magnetic>
            </div>

            {/* Mobile CTAs */}
            <div className="md:hidden absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 w-[90%] z-[100000]" style={{ bottom: "16dvh" }}>
                <Link href="/ai-analyze" className="w-[80%] text-center inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-full text-sm font-bold shadow-md">
                    AI ANALYZE
                </Link>
                <Link href="/ai-onboard" className="w-[80%] text-center inline-flex items-center justify-center gap-2 bg-background border border-primary/25 text-primary px-4 py-3 rounded-full text-sm font-bold shadow-md">
                    AI ONBOARD
                </Link>
            </div>
        </section>
    );
};

export default HeroSection;
