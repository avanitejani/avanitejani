"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";

const EMPTY = { name: "", email: "", message: "", website: "" }; // "website" = honeypot

export default function ContactModal({ open, onClose, isDarkMode }) {
    const [form, setForm] = useState(EMPTY);
    const [status, setStatus] = useState("idle"); // idle | sending | success | error
    const [errorMsg, setErrorMsg] = useState("");
    const [mounted, setMounted] = useState(false);
    const firstFieldRef = useRef(null);

    useEffect(() => setMounted(true), []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const t = setTimeout(() => firstFieldRef.current?.focus(), 150);
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
            clearTimeout(t);
        };
    }, [open, onClose]);

    useEffect(() => {
        if (open) return;
        const t = setTimeout(() => {
            setForm(EMPTY);
            setStatus("idle");
            setErrorMsg("");
        }, 300);
        return () => clearTimeout(t);
    }, [open]);

    const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        if (status === "sending") return;
        setStatus("sending");
        setErrorMsg("");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
            setStatus("success");
        } catch (err) {
            setErrorMsg(err.message);
            setStatus("error");
        }
    };

    const t = isDarkMode
        ? {
            card: "bg-[#2d1b36] border-purple-500/30 text-white",
            muted: "text-purple-100/70",
            input: "bg-[#1a0f21] border-purple-500/30 text-white placeholder-purple-200/40 focus:border-purple-400",
            btn: "bg-purple-500 hover:bg-purple-400 text-white",
            close: "text-purple-200 hover:bg-purple-500/20",
        }
        : {
            card: "bg-white border-gray-200 text-[#333]",
            muted: "text-gray-600",
            input: "bg-white border-gray-300 text-[#333] placeholder-gray-400 focus:border-[#56af96]",
            btn: "bg-[#56af96] hover:bg-[#469a83] text-white",
            close: "text-gray-500 hover:bg-gray-100",
        };

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={(e) => e.target === e.currentTarget && onClose()}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Send me an email"
                >
                    <motion.div
                        className={`relative w-full max-w-md max-h-[92vh] overflow-y-auto rounded-2xl border p-6 md:p-8 shadow-2xl ${t.card}`}
                        initial={{ opacity: 0, y: 30, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.96 }}
                        transition={{ duration: 0.25 }}
                    >
                        <button type="button" onClick={onClose} aria-label="Close"
                            className={`absolute top-3 right-3 w-9 h-9 rounded-full text-2xl leading-none transition-colors ${t.close}`}>
                            ×
                        </button>

                        {status === "success" ? (
                            <div className="text-center py-8">
                                <div className="text-5xl mb-4">✅</div>
                                <h3 className="text-2xl font-bold mb-2">Message sent!</h3>
                                <p className={`mb-6 ${t.muted}`}>Thanks for reaching out. I&apos;ll get back to you soon.</p>
                                <button type="button" onClick={onClose} className={`px-6 py-2.5 rounded-xl font-semibold transition-colors ${t.btn}`}>
                                    Close
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={submit} noValidate>
                                <h3 className="text-2xl font-bold mb-1">Pop me an email</h3>
                                <p className={`text-sm mb-5 ${t.muted}`}>Fill this in and it lands straight in my inbox.</p>

                                <label className="block text-sm font-semibold mb-1" htmlFor="cm-name">Your name</label>
                                <input ref={firstFieldRef} id="cm-name" name="name" type="text" required maxLength={100}
                                    value={form.name} onChange={update} autoComplete="name"
                                    className={`w-full mb-4 rounded-xl border-2 px-4 py-2.5 outline-none transition-colors ${t.input}`} />

                                <label className="block text-sm font-semibold mb-1" htmlFor="cm-email">Your email</label>
                                <input id="cm-email" name="email" type="email" required maxLength={200}
                                    value={form.email} onChange={update} autoComplete="email"
                                    className={`w-full mb-4 rounded-xl border-2 px-4 py-2.5 outline-none transition-colors ${t.input}`} />

                                <label className="block text-sm font-semibold mb-1" htmlFor="cm-message">Message</label>
                                <textarea id="cm-message" name="message" required rows={5} maxLength={3000}
                                    value={form.message} onChange={update}
                                    className={`w-full mb-4 rounded-xl border-2 px-4 py-2.5 outline-none resize-none transition-colors ${t.input}`} />

                                {/* Honeypot: bots fill it, humans never see it */}
                                <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
                                    <label htmlFor="cm-website">Website</label>
                                    <input id="cm-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
                                </div>

                                {status === "error" && (
                                    <p className="mb-4 text-sm font-semibold text-red-500" role="alert">{errorMsg}</p>
                                )}

                                <button type="submit" disabled={status === "sending"}
                                    className={`w-full py-3 rounded-xl font-bold transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${t.btn}`}>
                                    {status === "sending" ? "Sending..." : "Send message"}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}