"use client";

import React from "react";

/**
 * DukaanMitra Modern Mercantile Background (Ledger Grid, Ink & Gold/Mint Depth Orbs)
 */
const JungleBackground = () => {
    return (
        <div className="fixed inset-0 w-full h-dvh -z-[100] overflow-hidden pointer-events-none select-none">
            {/* Base Surface: Paper White (Light) / Mercantile Ink (Dark) */}
            <div className="fixed inset-0 w-full h-dvh transition-colors duration-700 bg-[#FAFAFA] dark:bg-[#040507]" />

            {/* Precision Ledger Grid */}
            <div
                className="fixed inset-0 opacity-[0.045] dark:opacity-[0.08] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(to right, rgba(197, 155, 87, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(197, 155, 87, 0.35) 1px, transparent 1px)`,
                    backgroundSize: "44px 44px",
                }}
            />

            {/* Subtle Mercantile Gold & WhatsApp Mint Ambient Blooms */}
            <div className="fixed inset-0 w-full h-full pointer-events-none">
                <div
                    className="absolute -top-[12%] left-[12%] w-[520px] sm:w-[820px] h-[420px]
                    bg-[#C59B57]/12 dark:bg-[#C59B57]/14 rounded-full blur-3xl md:blur-[140px] animate-float-slow transform-gpu"
                />
                <div
                    className="absolute bottom-[-12%] right-[-8%] w-[420px] sm:w-[680px] h-[420px]
                    bg-[#25D366]/10 dark:bg-[#25D366]/12 rounded-full blur-3xl md:blur-[150px] animate-float-reverse transform-gpu"
                />
                {/* Classic Double Khata Margin Rule */}
                <div className="hidden md:block absolute left-[5%] top-0 bottom-0 w-px bg-[#C59B57]/15" />
                <div className="hidden md:block absolute left-[5.35%] top-0 bottom-0 w-px bg-[#C59B57]/10" />
            </div>

            <style>{`
                @keyframes float-slow {
                    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
                    50% { transform: translate3d(30px, -25px, 0) scale(1.06); }
                }
                @keyframes float-reverse {
                    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
                    50% { transform: translate3d(-28px, 24px, 0) scale(1.05); }
                }
                .animate-float-slow { animation: float-slow 20s ease-in-out infinite; }
                .animate-float-reverse { animation: float-reverse 22s ease-in-out infinite; }
                @media (prefers-reduced-motion: reduce) {
                    .animate-float-slow, .animate-float-reverse { animation: none !important; }
                }
            `}</style>
        </div>
    );
};

export default JungleBackground;
