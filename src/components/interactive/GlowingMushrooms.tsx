"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";

interface LedgerPillar {
    x: number;
    h: number;
    tokenVar: string;
}

const PILLARS: LedgerPillar[] = [
    { x: 45,  h: 44, tokenVar: "--primary" },
    { x: 115, h: 62, tokenVar: "--accent" },
    { x: 185, h: 38, tokenVar: "--primary" },
    { x: 255, h: 56, tokenVar: "--accent" },
    { x: 325, h: 48, tokenVar: "--primary" },
];

export default function GlowingMushrooms() {
    const [litIndex, setLitIndex] = useState<number | null>(1);

    const handleClick = useCallback(() => {
        setLitIndex((prev) => (prev === null ? 0 : (prev + 1) % PILLARS.length));
    }, []);

    return (
        <div
            onClick={handleClick}
            className="relative flex flex-col items-center justify-center cursor-pointer select-none py-6"
            title="Click to pulse MitraOS telemetry bars"
        >
            <svg viewBox="0 0 390 95" className="w-full max-w-md h-24 overflow-visible">
                <line x1="20" y1="80" x2="370" y2="80" stroke="hsl(var(--border))" strokeWidth="1.5" />
                {PILLARS.map((p, idx) => {
                    const active = litIndex === idx;
                    return (
                        <g key={p.x} onMouseEnter={() => setLitIndex(idx)}>
                            <motion.rect
                                x={p.x}
                                y={80 - p.h}
                                width="28"
                                height={p.h}
                                rx="8"
                                fill={active ? `hsl(var(${p.tokenVar}))` : `hsl(var(${p.tokenVar}) / 0.28)`}
                                stroke={`hsl(var(${p.tokenVar}))`}
                                strokeWidth={active ? 2 : 1}
                                animate={{
                                    scaleY: active ? [1, 1.08, 1] : 1,
                                    opacity: active ? 1 : 0.75,
                                }}
                                transition={{ duration: 0.5 }}
                                style={{
                                    transformOrigin: `${p.x + 14}px 80px`,
                                    filter: active ? `drop-shadow(0 0 12px hsl(var(${p.tokenVar}) / 0.6))` : "none",
                                }}
                            />
                        </g>
                    );
                })}
            </svg>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mt-1">
                MitraOS Ledger Telemetry · Tap to Pulse
            </span>
        </div>
    );
}
