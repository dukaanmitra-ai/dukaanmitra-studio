"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ExploreGateway() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            ref={ref}
            className="relative min-h-[85dvh] flex flex-col items-center justify-center overflow-hidden px-6 py-32"
        >
            {/* Radial glow backdrop */}
            <div
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                    background:
                        "radial-gradient(ellipse 80% 60% at 50% 100%, hsl(var(--accent) / 0.12) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 50% 80%, hsl(var(--primary) / 0.08) 0%, transparent 60%)",
                }}
            />

            {/* Animated grid lines */}
            <div
                className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)",
                    backgroundSize: "80px 80px",
                }}
            />

            {/* Floating particles */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    className="pointer-events-none absolute rounded-full"
                    style={{
                        width: (i % 3) * 1.5 + 2,
                        height: (i % 3) * 1.5 + 2,
                        left: `${10 + i * 11}%`,
                        top: `${20 + (i % 3) * 25}%`,
                        background: i % 2 === 0 ? "hsl(var(--accent))" : "hsl(var(--primary))",
                        opacity: 0.4,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.4, 0.8, 0.4],
                    }}
                    transition={{
                        duration: 3 + i * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.3,
                    }}
                />
            ))}

            {/* Content */}
            <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center gap-10">
                {/* Eyebrow */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="flex items-center gap-3"
                >
                    <span className="h-px w-12 bg-gradient-to-r from-transparent to-accent" />
                    <span className="text-accent text-xs font-bold uppercase tracking-[0.4em] font-display">
                        Ready to explore?
                    </span>
                    <span className="h-px w-12 bg-gradient-to-l from-transparent to-accent" />
                </motion.div>

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.15 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-[0.9] text-transparent bg-clip-text"
                    style={{
                        backgroundImage:
                            "linear-gradient(135deg, hsl(var(--foreground)) 0%, hsl(var(--primary)) 45%, hsl(var(--accent)) 100%)",
                    }}
                >
                    Enter the
                    <br />
                    <span className="italic">Studio</span>
                </motion.h2>

                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-lg md:text-xl text-muted-foreground font-body max-w-xl leading-relaxed"
                >
                    Explore DukaanMitra Studio — live Mimik interactive systems, Frontier Munim ERP,
                    and MitraOS storefronts for Bharat MSMEs.
                </motion.p>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    <Link
                        href="/explore/"
                        id="explore-dukaanmitra-btn"
                        className="group relative inline-flex items-center justify-center gap-4 px-10 py-5 text-base md:text-lg font-bold uppercase tracking-[0.2em] font-display rounded-full overflow-hidden transition-all duration-500 hover:scale-105 border border-primary/40 text-primary bg-primary/10 shadow-[0_0_40px_hsl(var(--primary)/0.14)]"
                    >
                        {/* Hover shimmer fill */}
                        <span
                            className="absolute inset-0 w-0 h-full transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:w-full rounded-full"
                            style={{
                                background:
                                    "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)",
                            }}
                        />

                        <span className="relative z-10 flex items-center gap-3 transition-colors duration-300 group-hover:text-primary-foreground">
                            Explore DukaanMitra
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-current transition-all duration-300 group-hover:border-primary-foreground group-hover:bg-background/15">
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </span>
                        </span>
                    </Link>
                </motion.div>

                {/* Scroll hint text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="text-muted-foreground/60 text-xs font-body tracking-widest uppercase"
                >
                    Modern Mercantile Systems · AEMY Intelligence Labs
                </motion.p>
            </div>

            {/* Bottom border glow */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </section>
    );
}
