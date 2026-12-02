"use client";

import { motion } from "framer-motion";

export default function AnimatedText({ text, by = "char", delay = 0, stagger = 0.05, className = "" }) {
    const words = text.split(" ").map((w) => (by === "char" ? Array.from(w) : [w]));
    const offsets = [];
    words.reduce((acc, units) => {
        offsets.push(acc);
        return acc + units.length;
    }, 0);

    return (
        <span className={className} aria-label={text}>
            {words.map((units, wi) => (
                <span key={wi} aria-hidden="true" style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                    {units.map((u, ui) => (
                        <span
                            key={ui}
                            style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.22em", marginBottom: "-0.22em" }}
                        >
                            <motion.span
                                style={{ display: "inline-block" }}
                                initial={{ y: "115%", rotate: 10 }}
                                whileInView={{ y: 0, rotate: 0 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.75, delay: delay + (offsets[wi] + ui) * stagger, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {u}
                            </motion.span>
                        </span>
                    ))}
                    {wi < words.length - 1 ? "\u00A0" : ""}
                </span>
            ))}
        </span>
    );
}