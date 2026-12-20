"use client";

import { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

/**
 * DukaanMitra Mercantile Ledger Beacon (Design-Token Driven)
 */
export default function LuminaSprout() {
    const [isHovered, setIsHovered] = useState(false);
    const [isBlinking, setIsBlinking] = useState(false);
    const controls = useAnimation();

    useEffect(() => {
        controls.start({
            y: [0, -8, 0],
            transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        });
    }, [controls]);

    useEffect(() => {
        const interval = setInterval(() => {
            if (Math.random() > 0.35) {
                setIsBlinking(true);
                setTimeout(() => setIsBlinking(false), 140);
            }
        }, 3200);
        return () => clearInterval(interval);
    }, []);

    return (
        <div
            className="relative w-40 h-40 flex items-center justify-center cursor-pointer select-none"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Mercantile Gold & Mint Token Halo */}
            <motion.div
                className="absolute w-24 h-24 rounded-full blur-xl pointer-events-none"
                style={{ backgroundColor: "hsl(var(--accent) / 0.22)" }}
                animate={{
                    scale: isHovered ? [1, 1.35, 1.15] : [1, 1.12, 1],
                    opacity: isHovered ? 0.9 : 0.45,
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div animate={controls} className="w-full h-full flex items-center justify-center relative z-10">
                <svg viewBox="0 0 150 150" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Top Munim Crown Signal */}
                    <motion.path
                        d="M52 44 L75 24 L98 44"
                        stroke="hsl(var(--accent))"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        animate={{ y: isHovered ? -3 : 0 }}
                    />
                    <motion.circle
                        cx="75"
                        cy="20"
                        r="4.5"
                        fill="hsl(var(--primary))"
                        animate={{ scale: isHovered ? [1, 1.4, 1] : 1 }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                    />

                    {/* Obsidian Storefront Prism Body */}
                    <rect
                        x="38"
                        y="48"
                        width="74"
                        height="68"
                        rx="20"
                        fill="hsl(var(--card))"
                        stroke="hsl(var(--accent))"
                        strokeWidth="2.5"
                    />
                    <rect
                        x="45"
                        y="55"
                        width="60"
                        height="54"
                        rx="14"
                        fill="hsl(var(--background))"
                        stroke="hsl(var(--border))"
                        strokeWidth="1"
                    />

                    {/* Expressive LED Eyes */}
                    <motion.rect
                        x="56"
                        y="74"
                        width="10"
                        height={isBlinking ? 2 : 11}
                        rx="4"
                        fill="hsl(var(--primary))"
                    />
                    <motion.rect
                        x="84"
                        y="74"
                        width="10"
                        height={isBlinking ? 2 : 11}
                        rx="4"
                        fill="hsl(var(--primary))"
                    />

                    {/* Smile / Ledger Dash */}
                    <path
                        d={isHovered ? "M62 96 Q75 104 88 96" : "M64 96 H86"}
                        stroke="hsl(var(--accent))"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />
                </svg>
            </motion.div>
        </div>
    );
}
