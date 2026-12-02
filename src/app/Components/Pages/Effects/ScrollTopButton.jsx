"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useTheme } from "../../../../../ThemeContext";
// import { useTheme } from "../../../../ThemeContext";

export default function ScrollTopButton() {
    const { isDarkMode } = useTheme();
    const { scrollY, scrollYProgress } = useScroll();
    const [show, setShow] = useState(false);
    useMotionValueEvent(scrollY, "change", (v) => setShow(v > 400));

    return (
        <AnimatePresence>
            {show && (
                <motion.button
                    type="button"
                    aria-label="Back to top"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    initial={{ opacity: 0, scale: 0.4, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.4, y: 40 }}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.9 }}
                    className={`fixed right-4 bottom-24 md:right-6 md:bottom-6 z-[90] w-14 h-14 rounded-full shadow-xl flex items-center justify-center ${isDarkMode ? "bg-[#2d1b36] text-white" : "bg-white text-[#333]"}`}
                >
                    <svg viewBox="0 0 56 56" className="absolute inset-0 w-full h-full -rotate-90">
                        <defs>
                            <linearGradient id="stb-grad" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#ff3b3b" />
                                <stop offset="35%" stopColor="#ffe14d" />
                                <stop offset="65%" stopColor="#22d3ee" />
                                <stop offset="100%" stopColor="#d946ef" />
                            </linearGradient>
                        </defs>
                        <circle cx="28" cy="28" r="25" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="3" />
                        <motion.circle cx="28" cy="28" r="25" fill="none" stroke="url(#stb-grad)" strokeWidth="3" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
                    </svg>
                    <span className="text-xl leading-none">↑</span>
                </motion.button>
            )}
        </AnimatePresence>
    );
}