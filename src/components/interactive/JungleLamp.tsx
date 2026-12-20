"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

/**
 * DukaanMitra Mercantile Beacon Lantern (Design-Token Powered)
 */
export default function JungleLamp() {
    const [isOn, setIsOn] = useState(true);
    const lampRef = useRef<HTMLDivElement>(null);

    const swayProgress = useSpring(0, { stiffness: 60, damping: 12 });
    const rotation = useTransform(swayProgress, [-1, 1], [-4, 4]);

    useEffect(() => {
        let dir = 1;
        const interval = setInterval(() => {
            swayProgress.set(dir);
            dir *= -1;
        }, 2000);
        return () => clearInterval(interval);
    }, [swayProgress]);

    return (
        <div
            ref={lampRef}
            onClick={() => setIsOn((v) => !v)}
            className="relative flex flex-col items-center cursor-pointer select-none"
            title="Toggle DukaanMitra Beacon"
        >
            <motion.div style={{ rotate: rotation, transformOrigin: "top center" }} className="flex flex-col items-center">
                <div className="w-[2px] h-10 bg-border" />
                <div
                    className="w-12 h-14 rounded-2xl border-2 flex items-center justify-center transition-all duration-500"
                    style={{
                        backgroundColor: isOn ? "hsl(var(--card))" : "hsl(var(--muted))",
                        borderColor: isOn ? "hsl(var(--accent))" : "hsl(var(--border))",
                        boxShadow: isOn ? "0 0 28px hsl(var(--accent) / 0.45), 0 0 12px hsl(var(--primary) / 0.25)" : "none",
                    }}
                >
                    <span
                        className="w-4 h-4 rounded-full transition-all duration-300"
                        style={{
                            backgroundColor: isOn ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
                            boxShadow: isOn ? "0 0 14px hsl(var(--primary))" : "none",
                        }}
                    />
                </div>
            </motion.div>
        </div>
    );
}
