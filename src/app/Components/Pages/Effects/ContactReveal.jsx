"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ContactReveal({ children }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.1"] });
    const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.6 });

    const clipPath = useTransform(p, [0, 1], ["circle(0% at 50% 100%)", "circle(160% at 50% 100%)"]);
    const scale = useTransform(p, [0, 1], [0.82, 1]);
    const y = useTransform(p, [0, 1], [140, 0]);
    const rotateX = useTransform(p, [0, 1], [20, 0]);

    return (
        <div ref={ref} style={{ perspective: 1400 }}>
            <motion.div style={{ clipPath, scale, y, rotateX, transformOrigin: "50% 100%" }}>
                {children}
            </motion.div>
        </div>
    );
}