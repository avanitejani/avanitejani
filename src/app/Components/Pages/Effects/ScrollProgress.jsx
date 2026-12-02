"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });

    return (
        <motion.div
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 h-[6px] z-[90] pointer-events-none"
            style={{
                scaleX,
                transformOrigin: "0% 50%",
                background: "linear-gradient(90deg,#ff3b3b,#ff9f1c,#ffe14d,#4ade80,#22d3ee,#6366f1,#d946ef)",
                boxShadow: "0 0 14px rgba(217,70,239,0.7)",
            }}
        />
    );
}