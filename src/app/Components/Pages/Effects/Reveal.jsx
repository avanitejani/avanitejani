"use client";

import { motion } from "framer-motion";

// from = "up" | "left" | "right" | "zoom" | "flip"
const FROM = {
    up: { y: 90 },
    left: { x: -140 },
    right: { x: 140 },
    zoom: { scale: 0.82, y: 40 },
    flip: { rotateX: 35, y: 80, scale: 0.95 },
};

export default function Reveal({ children, from = "up", delay = 0, once = true, className = "" }) {
    return (
        <div style={{ perspective: 1200 }}>
            <motion.div
                className={className}
                initial={{ opacity: 0, ...FROM[from] }}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotateX: 0 }}
                viewport={{ once, amount: "some", margin: "0px 0px -80px 0px" }}
                transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
            >
                {children}
            </motion.div>
        </div>
    );
}