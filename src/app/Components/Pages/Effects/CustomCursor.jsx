"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const rand = (a, b) => a + Math.random() * (b - a);

const PALETTE = ["#56af96", "#94E1D4", "#ae8fdb", "#6366f1", "#22d3ee"];
const pick = () => PALETTE[Math.floor(Math.random() * PALETTE.length)];

function sparkle(x, y) {
    const el = document.createElement("div");
    const s = rand(3, 6);
    el.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;background:${pick()};pointer-events:none;z-index:9998;`;
    document.body.appendChild(el);
    const a = el.animate(
        [
            { transform: "translate(-50%,-50%) scale(1)", opacity: 0.9 },
            { transform: `translate(calc(-50% + ${rand(-14, 14)}px), calc(-50% + ${rand(14, 30)}px)) scale(0)`, opacity: 0 },
        ],
        { duration: rand(500, 800), easing: "ease-out" }
    );
    a.onfinish = () => el.remove();
}

function ripple(x, y) {
    [0, 120].forEach((delay) => {
        const el = document.createElement("div");
        el.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:20px;height:20px;border-radius:50%;border:2px solid ${pick()};pointer-events:none;z-index:9998;`;
        document.body.appendChild(el);
        const a = el.animate(
            [
                { transform: "translate(-50%,-50%) scale(0.2)", opacity: 0.9 },
                { transform: "translate(-50%,-50%) scale(4.5)", opacity: 0 },
            ],
            { duration: 700, delay, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards" }
        );
        a.onfinish = () => el.remove();
    });
}

export default function CustomCursor() {
    const [enabled, setEnabled] = useState(false);
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const rx = useSpring(x, { stiffness: 170, damping: 18, mass: 0.5 });
    const ry = useSpring(y, { stiffness: 170, damping: 18, mass: 0.5 });
    const scale = useSpring(1, { stiffness: 300, damping: 20 });

    useEffect(() => {
        const fine = window.matchMedia("(pointer: fine)").matches;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!fine || reduce) return;
        setEnabled(true);
        document.documentElement.classList.add("has-custom-cursor");

        let lastX = 0, lastY = 0;
        const onMove = (e) => {
            x.set(e.clientX);
            y.set(e.clientY);
            if (Math.hypot(e.clientX - lastX, e.clientY - lastY) > 40) {
                lastX = e.clientX;
                lastY = e.clientY;
                sparkle(e.clientX, e.clientY);
            }
        };
        const onOver = (e) => {
            const t = e.target;
            if (t.closest?.("input,textarea")) scale.set(0);
            else if (t.closest?.("a,button,[role='button'],label,.cursor-pointer")) scale.set(2.3);
            else scale.set(1);
        };
        const onDown = (e) => {
            scale.set(0.7);
            ripple(e.clientX, e.clientY);
        };
        const onUp = () => scale.set(1);

        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerover", onOver, { passive: true });
        window.addEventListener("pointerdown", onDown, { passive: true });
        window.addEventListener("pointerup", onUp, { passive: true });
        return () => {
            document.documentElement.classList.remove("has-custom-cursor");
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerover", onOver);
            window.removeEventListener("pointerdown", onDown);
            window.removeEventListener("pointerup", onUp);
        };
    }, [x, y, scale]);

    if (!enabled) return null;

    return (
        <>
            <motion.div
                aria-hidden="true"
                className="fixed top-0 left-0 w-10 h-10 rounded-full border-2 border-white mix-blend-difference pointer-events-none z-[9999]"
                style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%", scale }}
            />
            <motion.div
                aria-hidden="true"
                className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[9999]"
                style={{
                    x,
                    y,
                    translateX: "-50%",
                    translateY: "-50%",
                    background: "conic-gradient(#ff3b3b,#ffe14d,#4ade80,#22d3ee,#6366f1,#d946ef,#ff3b3b)",
                }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
            />
        </>
    );
}