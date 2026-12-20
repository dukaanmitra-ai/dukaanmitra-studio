"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Instagram, Linkedin } from "lucide-react";
import XLogo from "@/components/icons/XLogo";

const navLinks = [
    { label: "Home",      href: "/" },
    { label: "About",     href: "/about" },
    { label: "Services",  href: "/services" },
    { label: "Catalogue", href: "/catalogue" },
    { label: "Templates", href: "/explore" },
    { label: "Pricing",   href: "/investment" },
    { label: "Contact",   href: "/contact" },
];

const socialLinks = [
    { icon: Instagram, href: "https://1nsharma-labs.github.io/1nsharma-labs/",              label: "AEMY Org Portal" },
    { icon: XLogo,     href: "https://github.com/1nsharma-labs",                          label: "GitHub 1nsharma-labs" },
    { icon: Linkedin,  href: "https://in.linkedin.com/in/amitsharmaakaaemydukaanmitra", label: "LinkedIn" },
];

export default function ImmersiveFooter() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let W = 0;
        let H = 0;
        let dpr = 1;
        let frameId = 0;
        let t = 0;

        const pointer = { x: 0.5, y: 0.45, active: false };
        const hubs = [
            { label: "KANPUR HQ", rx: 0.5, ry: 0.36, primary: true },
            { label: "MITRA OS", rx: 0.24, ry: 0.28 },
            { label: "MUNIM ERP", rx: 0.74, ry: 0.29 },
            { label: "DUKAN DOCTOR", rx: 0.16, ry: 0.48 },
            { label: "ROYAL D2C", rx: 0.82, ry: 0.49 },
            { label: "SLASHGRAPH", rx: 0.38, ry: 0.22 },
            { label: "OMNIMCP", rx: 0.62, ry: 0.22 },
            { label: "TAPSOLAR", rx: 0.32, ry: 0.52 },
            { label: "PETSJANU", rx: 0.68, ry: 0.53 },
        ];

        const resize = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            W = container.offsetWidth || window.innerWidth;
            H = container.offsetHeight || 680;
            canvas.width = W * dpr;
            canvas.height = H * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();

        const onMove = (e: PointerEvent) => {
            const rect = container.getBoundingClientRect();
            pointer.x = (e.clientX - rect.left) / (rect.width || 1);
            pointer.y = (e.clientY - rect.top) / (rect.height || 1);
            pointer.active = true;
        };
        const onLeave = () => { pointer.active = false; };
        container.addEventListener("pointermove", onMove, { passive: true });
        container.addEventListener("pointerleave", onLeave);

        const drawArchitecturalHorizon = () => {
            t += 0.012;
            ctx.clearRect(0, 0, W, H);

            const isDark = resolvedTheme !== "light";
            const horizonY = H * 0.56;
            const vanishX = W * 0.5 + (pointer.active ? (pointer.x - 0.5) * 70 : Math.sin(t * 0.4) * 24);

            // Soft Horizon Radial Glow
            const glow = ctx.createRadialGradient(vanishX, horizonY, 10, vanishX, horizonY, W * 0.55);
            glow.addColorStop(0, isDark ? "rgba(37, 211, 102, 0.14)" : "rgba(37, 211, 102, 0.12)");
            glow.addColorStop(0.45, isDark ? "rgba(197, 155, 87, 0.08)" : "rgba(197, 155, 87, 0.09)");
            glow.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, W, H);

            // Architectural Horizon Baseline
            ctx.strokeStyle = isDark ? "rgba(197, 155, 87, 0.28)" : "rgba(155, 118, 56, 0.25)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, horizonY);
            ctx.lineTo(W, horizonY);
            ctx.stroke();

            // Perspective Ground Rays converging to vanish point
            const rays = 18;
            for (let i = -rays; i <= rays; i++) {
                const spread = i / rays;
                const bottomX = vanishX + spread * W * 1.45;
                ctx.strokeStyle = isDark ? "rgba(197, 155, 87, 0.12)" : "rgba(155, 118, 56, 0.14)";
                ctx.beginPath();
                ctx.moveTo(vanishX, horizonY);
                ctx.lineTo(bottomX, H);
                ctx.stroke();
            }

            // Moving Perspective Depth Rings (scrolling smoothly toward viewer)
            const stripes = 11;
            for (let s = 0; s < stripes; s++) {
                const progress = ((s / stripes) + (t * 0.08) % (1 / stripes));
                const easeP = progress * progress;
                const y = horizonY + easeP * (H - horizonY);
                ctx.strokeStyle = isDark
                    ? `rgba(37, 211, 102, ${(0.05 + easeP * 0.14).toFixed(3)})`
                    : `rgba(22, 163, 74, ${(0.06 + easeP * 0.14).toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(W, y);
                ctx.stroke();
            }

            // Upper Architectural Signal Constellation
            const coords = hubs.map((h, i) => ({
                ...h,
                x: h.rx * W + Math.sin(t + i * 1.1) * 10,
                y: h.ry * H + Math.cos(t * 0.8 + i * 0.9) * 8,
            }));

            // Connect every hub to HQ + nearest neighbors
            const hq = coords[0];
            for (let i = 1; i < coords.length; i++) {
                const c = coords[i];
                const pulse = 0.25 + 0.2 * Math.sin(t * 2 + i);
                ctx.strokeStyle = isDark
                    ? `rgba(37, 211, 102, ${pulse.toFixed(3)})`
                    : `rgba(15, 118, 110, ${pulse.toFixed(3)})`;
                ctx.lineWidth = 1.15;
                ctx.beginPath();
                ctx.moveTo(hq.x, hq.y);
                ctx.quadraticCurveTo((hq.x + c.x) * 0.5, Math.min(hq.y, c.y) - 34, c.x, c.y);
                ctx.stroke();

                // Traveling signal dot along arc
                const pT = ((t * 0.35 + i * 0.17) % 1);
                const cx = (1 - pT) * (1 - pT) * hq.x + 2 * (1 - pT) * pT * ((hq.x + c.x) * 0.5) + pT * pT * c.x;
                const cy = (1 - pT) * (1 - pT) * hq.y + 2 * (1 - pT) * pT * (Math.min(hq.y, c.y) - 34) + pT * pT * c.y;
                ctx.fillStyle = "#C59B57";
                ctx.beginPath();
                ctx.arc(cx, cy, 2.2, 0, Math.PI * 2);
                ctx.fill();
            }

            // Render hub nodes + subtle telemetry labels
            ctx.font = "600 10px ui-monospace, monospace";
            ctx.textAlign = "center";
            coords.forEach((c) => {
                ctx.fillStyle = c.primary ? "#C59B57" : "#25D366";
                ctx.beginPath();
                ctx.arc(c.x, c.y, c.primary ? 4.5 : 3, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = isDark ? "rgba(250, 250, 250, 0.5)" : "rgba(15, 23, 42, 0.65)";
                ctx.fillText(c.label, c.x, c.y - 10);
            });

            frameId = requestAnimationFrame(drawArchitecturalHorizon);
        };

        drawArchitecturalHorizon();
        window.addEventListener("resize", resize);
        return () => {
            window.removeEventListener("resize", resize);
            container.removeEventListener("pointermove", onMove);
            container.removeEventListener("pointerleave", onLeave);
            cancelAnimationFrame(frameId);
        };
    }, [mounted, resolvedTheme]);

    return (
        <footer
            ref={containerRef}
            id="footer"
            className="relative w-full h-screen min-h-[680px] overflow-hidden bg-transparent select-none flex flex-col justify-between text-foreground/85"
        >
            {/* Modern Mercantile Architectural Horizon & Signal Mesh Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
                aria-hidden="true"
            />

            {/* Upper Header Row */}
            <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-12 md:pt-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <span className="w-8 h-8 rounded-lg border border-[#C59B57]/40 bg-[#0A0F0D]/90 flex items-center justify-center font-mono text-xs font-bold text-[#C59B57] group-hover:border-[#25D366] group-hover:text-[#25D366] transition-colors">
                        DM
                    </span>
                    <div className="flex flex-col leading-tight">
                        <span className="font-mono text-xs md:text-sm tracking-[0.22em] text-foreground/90 font-bold uppercase">
                            DUKAANMITRA STUDIO
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.14em] text-[#C59B57] uppercase">
                            AEMY INTELLIGENCE LABS · KANPUR
                        </span>
                    </div>
                </Link>

                <div className="flex items-center gap-4">
                    {socialLinks.map((s, idx) => (
                        <a
                            key={idx}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={s.label}
                            className="p-2 rounded-full border border-foreground/10 bg-background/10 text-foreground/60 hover:text-primary hover:border-primary/40 transition-colors duration-150"
                        >
                            <s.icon size={15} />
                        </a>
                    ))}
                </div>
            </div>

            {/* Lower Navigation & Entity Verification */}
            <div className="relative z-10 w-full max-w-6xl mx-auto px-6 mt-auto pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-16 flex flex-col items-center text-center">
                <div className="flex flex-wrap justify-center items-center gap-x-7 gap-y-3 text-xs md:text-sm tracking-[0.2em] font-mono font-bold text-foreground uppercase">
                    {navLinks.map((link, idx) => (
                        <Link key={idx} href={link.href} className="hover:text-primary transition-colors duration-150">
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="mt-4 flex flex-wrap justify-center items-center gap-x-3 gap-y-1.5 text-[11px] tracking-wider font-mono text-foreground/55 uppercase max-w-4xl mx-auto px-4">
                    <span className="text-[#C59B57]">Deploy Hubs:</span>
                    <Link href="/best-web-services-kanpur" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Kanpur</Link>
                    <span>·</span>
                    <Link href="/best-web-services-lucknow" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Lucknow</Link>
                    <span>·</span>
                    <Link href="/best-web-services-delhi-ncr" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Delhi NCR</Link>
                    <span>·</span>
                    <Link href="/best-web-services-noida" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Noida</Link>
                    <span>·</span>
                    <Link href="/best-web-services-bangalore" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Bangalore</Link>
                    <span>·</span>
                    <Link href="/best-web-services-pune" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Pune</Link>
                    <span>·</span>
                    <Link href="/best-web-services-chennai" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Chennai</Link>
                    <span>·</span>
                    <Link href="/web-development-agency-india" className="hover:text-primary transition-colors underline-offset-4 hover:underline">All India</Link>
                </div>

                <div className="mt-4 inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full border border-[#25D366]/25 bg-[#08100C]/80 text-[11px] font-mono tracking-widest text-emerald-300 uppercase">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>AEMY Intelligence Labs · UDYAM-UP-43-0216729 Verified</span>
                </div>

                <div className="w-24 h-[1px] bg-[#C59B57]/25 my-4" />

                <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs tracking-[0.18em] font-mono font-bold text-foreground/65 uppercase">
                    <span>&copy; {new Date().getFullYear()} DUKAANMITRA STUDIO</span>
                    <span>·</span>
                    <a href="https://dukaanmitra.in" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors duration-150">
                        DUKAANMITRA.IN
                    </a>
                    <span>·</span>
                    <a href="mailto:hello@dukaanmitra.in" className="hover:text-primary transition-colors duration-150">
                        HELLO@DUKAANMITRA.IN
                    </a>
                </div>

                <div className="mt-2.5 flex items-center gap-5 text-[11px] font-mono font-bold text-foreground/50 uppercase tracking-widest">
                    <Link href="/privacy" className="hover:text-primary transition-colors duration-150">Privacy</Link>
                    <span>|</span>
                    <Link href="/terms" className="hover:text-primary transition-colors duration-150">Terms</Link>
                    <span>|</span>
                    <Link href="/referral" className="hover:text-primary transition-colors duration-150">Referral</Link>
                </div>
            </div>
        </footer>
    );
}
