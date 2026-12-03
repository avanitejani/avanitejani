"use client";

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
    X, ChevronLeft, ChevronRight, LayoutGrid, ZoomIn, ZoomOut, Maximize, Minimize,
    ExternalLink, ImageOff, PanelRightClose, PanelRightOpen, Clock, PlayCircle,
} from "lucide-react";


const MIN_ZOOM = 0.5;
const MAX_ZOOM = 5;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* =====================================================================
   VIEWER: ek screenshot ko clear dikhata hai
   - normal image  -> poori fit
   - lambi image (full landing page) -> width fit + upar-neeche scroll
   - zoom: + / - buttons, Ctrl+scroll (ya trackpad pinch), double-click, 1:1
   - mouse se drag karke pan, scroll indicator
   ===================================================================== */
function Viewer({ shot, modePref, onModePref, isDarkMode }) {
    const boxRef = useRef(null);
    const anchor = useRef(null);
    const drag = useRef(null);

    const [box, setBox] = useState({ w: 0, h: 0 });
    const [nat, setNat] = useState(null);
    const [failed, setFailed] = useState(false);
    const [zoom, setZoom] = useState(1);
    const [progress, setProgress] = useState(0);
    const [overflowY, setOverflowY] = useState(false);

    // stage ka size track karo
    useEffect(() => {
        const el = boxRef.current;
        if (!el) return;
        const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const tall = nat ? nat.h / nat.w > 1.7 : false;
    const mode = modePref ?? (tall ? "width" : "contain");

    // image ki base width (zoom 1 par)
    let baseW = 0;
    if (nat && box.w) {
        const fit = mode === "width" ? box.w : Math.min(box.w, (box.h * nat.w) / nat.h);
        baseW = Math.min(fit, nat.w); // natural size se zyada upscale nahi (blur se bachne ke liye)
    }
    const renderedW = baseW * zoom;
    const percent = nat && renderedW ? Math.round((renderedW / nat.w) * 100) : 100;

    // zoom karte waqt cursor wala point jagah par rahe
    const zoomTo = useCallback(
        (next, cx, cy) => {
            const el = boxRef.current;
            next = clamp(next, MIN_ZOOM, MAX_ZOOM);
            if (!el || next === zoom) return;
            const r = el.getBoundingClientRect();
            const px = cx == null ? r.width / 2 : cx - r.left;
            const py = cy == null ? r.height / 2 : cy - r.top;
            anchor.current = { px, py, ox: el.scrollLeft + px, oy: el.scrollTop + py, ratio: next / zoom };
            setZoom(next);
        },
        [zoom]
    );

    useLayoutEffect(() => {
        const a = anchor.current;
        const el = boxRef.current;
        if (!a || !el) return;
        el.scrollLeft = a.ox * a.ratio - a.px;
        el.scrollTop = a.oy * a.ratio - a.py;
        anchor.current = null;
    }, [zoom]);

    // Ctrl/Cmd + scroll (trackpad pinch bhi) = zoom. Normal scroll = page scroll.
    useEffect(() => {
        const el = boxRef.current;
        if (!el) return;
        const onWheel = (e) => {
            if (!(e.ctrlKey || e.metaKey)) return;
            e.preventDefault();
            zoomTo(zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12), e.clientX, e.clientY);
        };
        el.addEventListener("wheel", onWheel, { passive: false });
        return () => el.removeEventListener("wheel", onWheel);
    }, [zoom, zoomTo]);

    const actualSize = () => nat && baseW && zoomTo(nat.w / baseW);
    const resetZoom = () => {
        anchor.current = null;
        setZoom(1);
        if (boxRef.current) boxRef.current.scrollTo({ top: 0, left: 0 });
    };

    // keyboard: + - 0 f
    useEffect(() => {
        const onKey = (e) => {
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (e.key === "+" || e.key === "=") zoomTo(zoom * 1.25);
            else if (e.key === "-") zoomTo(zoom / 1.25);
            else if (e.key === "0") resetZoom();
            else if (e.key === "f" || e.key === "F") onModePref(mode === "width" ? "contain" : "width");
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    // scroll indicator
    const onScroll = () => {
        const el = boxRef.current;
        if (!el) return;
        const max = el.scrollHeight - el.clientHeight;
        setOverflowY(max > 4);
        setProgress(max > 0 ? el.scrollTop / max : 0);
    };
    useEffect(onScroll, [renderedW, box.h]);

    // mouse drag = pan (touch me normal scroll chalta hai)
    const onPointerDown = (e) => {
        const el = boxRef.current;
        if (e.pointerType !== "mouse" || e.button !== 0 || !el) return;
        if (el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1) return;
        drag.current = { x: e.clientX, y: e.clientY, sl: el.scrollLeft, st: el.scrollTop };
        el.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e) => {
        const d = drag.current;
        const el = boxRef.current;
        if (!d || !el) return;
        el.scrollLeft = d.sl - (e.clientX - d.x);
        el.scrollTop = d.st - (e.clientY - d.y);
    };
    const endDrag = () => (drag.current = null);

    const btn = `h-9 min-w-9 px-2 rounded-lg flex items-center justify-center text-xs font-bold transition-colors
    ${isDarkMode ? "hover:bg-white/15" : "hover:bg-white/20"}`;
    const active = "bg-white/25";

    return (
        <div className="relative w-full h-full">
            {/* scroll area */}
            <div
                ref={boxRef}
                onScroll={onScroll}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onDoubleClick={(e) => (zoom > 1.01 ? resetZoom() : zoomTo(2.2, e.clientX, e.clientY))}
                className="absolute inset-0 overflow-auto flex"
                style={{ touchAction: "pan-x pan-y", padding: "8px 8px 56px" }}
            >
                {failed ? (
                    <div className={`m-auto flex flex-col items-center gap-3 px-6 text-center font-mono text-xs ${isDarkMode ? "text-white/50" : "text-black/50"}`}>
                        <ImageOff size={36} />
                        <span>Stay Tuned</span>
                        <code className="px-3 py-1 rounded-lg border border-gray-400/40 break-all">public{shot.src}</code>
                    </div>
                ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={shot.src}
                        alt={shot.title}
                        draggable={false}
                        onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
                        onError={() => setFailed(true)}
                        className="m-auto shrink-0 select-none rounded-md shadow-2xl"
                        style={
                            nat && baseW
                                ? { width: renderedW, height: "auto", maxWidth: "none" }
                                : { maxWidth: "100%", maxHeight: "100%", opacity: 0 }
                        }
                    />
                )}
            </div>

            {/* loading */}
            {!nat && !failed && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className={`font-mono text-xs animate-pulse ${isDarkMode ? "text-white/50" : "text-black/50"}`}>Loading...</span>
                </div>
            )}

            {/* vertical scroll indicator (lambi image ke liye) */}
            {overflowY && (
                <div className="absolute right-1.5 top-3 bottom-16 w-1 rounded-full bg-black/20 pointer-events-none">
                    <div
                        className="absolute left-0 w-full h-10 rounded-full bg-white/80 shadow"
                        style={{ top: `calc(${progress * 100}% - ${progress * 40}px)` }}
                    />
                </div>
            )}

            {/* toolbar */}
            {!failed && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-0.5 p-1 rounded-xl bg-black/70 backdrop-blur-md text-white shadow-xl max-w-[96%] overflow-x-auto">
                    <button onClick={() => onModePref("contain")} className={`${btn} ${mode === "contain" ? active : ""}`} title="Poori image dikhao (F)">
                        Fit
                    </button>
                    <button onClick={() => onModePref("width")} className={`${btn} ${mode === "width" ? active : ""}`} title="Width fit, neeche scroll karo (F)">
                        Width
                    </button>
                    <span className="w-px h-5 bg-white/20 mx-1" />
                    <button onClick={() => zoomTo(zoom / 1.25)} className={btn} aria-label="Zoom out" title="Zoom out (-)">
                        <ZoomOut size={16} />
                    </button>
                    <span className="w-12 text-center font-mono text-[11px]">{percent}%</span>
                    <button onClick={() => zoomTo(zoom * 1.25)} className={btn} aria-label="Zoom in" title="Zoom in (+)">
                        <ZoomIn size={16} />
                    </button>
                    <button onClick={actualSize} className={btn} title="Asli size 100%">
                        1:1
                    </button>
                    <button onClick={resetZoom} className={btn} title="Reset (0)">
                        Reset
                    </button>
                    <span className="w-px h-5 bg-white/20 mx-1" />
                    <a href={shot.src} target="_blank" rel="noreferrer" className={btn} aria-label="Open original image" title="Original image naye tab me">
                        <ExternalLink size={16} />
                    </a>
                </div>
            )}
        </div>
    );
}

/* =====================================================================
   GALLERY POPUP
   ===================================================================== */
const isVid = (s) => s?.type === "video";

/* Video player: autoplay (muted) + loop, controls se unmute/pause/seek */
function VideoPlayer({ shot, isDarkMode }) {
    const [failed, setFailed] = useState(false);
    if (failed) {
        return (
            <div className={`w-full h-full flex flex-col items-center justify-center gap-3 font-mono text-xs ${isDarkMode ? "text-white/50" : "text-black/50"}`}>
                <ImageOff size={36} />
                <span>Video not found</span>
                <code className="px-3 py-1 rounded-lg border border-gray-400/40 break-all">{shot.src}</code>
            </div>
        );
    }
    return (
        <div className="w-full h-full flex items-center justify-center bg-black">
            <video
                key={shot.src}
                src={shot.src}
                poster={shot.poster || undefined}
                controls
                controlsList="nodownload"
                playsInline
                autoPlay
                muted
                loop
                preload="metadata"
                onError={() => setFailed(true)}
                className="max-w-full max-h-full"
            />
        </div>
    );
}

/* Thumbnail: image ho to image, video ho to poster + play icon */
function Thumb({ s, imgClass = "" }) {
    if (isVid(s) && !s.poster) {
        return (
            <div className="w-full h-full bg-black flex items-center justify-center">
                <PlayCircle size={24} className="text-white/80" />
            </div>
        );
    }
    return (
        <div className="relative w-full h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={isVid(s) ? s.poster : s.src}
                alt=""
                loading="lazy"
                draggable={false}
                onError={(e) => (e.currentTarget.style.opacity = 0)}
                className={`w-full h-full object-cover object-top ${imgClass}`}
            />
            {isVid(s) && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <PlayCircle size={24} className="text-white" />
                </span>
            )}
        </div>
    );
}


const stageVariants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
};

export default function ProjectGallery({ project, startIndex = 0, onClose, isDarkMode }) {
    const shots = project.screens;
    const total = shots.length;
    const Icon = project.icon;

    const [index, setIndex] = useState(clamp(startIndex, 0, Math.max(total - 1, 0)));
    const [dir, setDir] = useState(1);
    const [view, setView] = useState("slides"); // slides | grid
    const [group, setGroup] = useState("All");
    const [modePref, setModePref] = useState(null); // null = auto (lambi image = width)
    const [panelOpen, setPanelOpen] = useState(true);
    const [isFs, setIsFs] = useState(false);
    const [fsOk, setFsOk] = useState(false);

    const dialogRef = useRef(null);
    const thumbRefs = useRef([]);
    const shot = shots[index];

    const step = useCallback(
        (d) => {
            if (!total) return;
            setDir(d);
            setIndex((i) => (i + d + total) % total);
        },
        [total]
    );
    const jump = (n) => {
        setDir(n > index ? 1 : -1);
        setIndex(n);
        setView("slides");
    };

    const groups = useMemo(() => ["All", ...new Set(shots.map((s) => s.group).filter(Boolean))], [shots]);
    const gridList = useMemo(
        () => shots.map((s, i) => ({ ...s, i })).filter((s) => group === "All" || s.group === group),
        [shots, group]
    );

    const toggleFs = () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else dialogRef.current?.requestFullscreen?.();
    };

    // keyboard + scroll lock + fullscreen state
    useEffect(() => {
        setFsOk(!!document.fullscreenEnabled);
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowRight") step(1);
            else if (e.key === "ArrowLeft") step(-1);
            else if (e.key === "g" || e.key === "G") setView((v) => (v === "grid" ? "slides" : "grid"));
        };
        const onFs = () => setIsFs(!!document.fullscreenElement);
        window.addEventListener("keydown", onKey);
        document.addEventListener("fullscreenchange", onFs);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.removeEventListener("fullscreenchange", onFs);
            document.body.style.overflow = prev;
            if (document.fullscreenElement) document.exitFullscreen?.();
        };
    }, [onClose, step]);

    // active thumbnail dikhta rahe + aas-paas ki images preload
    useEffect(() => {
        thumbRefs.current[index]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        [index + 1, index - 1].forEach((n) => {
            const s = shots[(n + total) % total];
            // if (s) new Image().src = s.src;
            if (s && !isVid(s)) new Image().src = s.src;
        });
    }, [index, shots, total]);

    const t = isDarkMode
        ? {
            shell: "bg-[#160d1d] border-white/10 text-white",
            line: "border-white/10",
            sub: "text-purple-100/70",
            stage: "bg-[#0d0714]",
            ghost: "hover:bg-white/10",
            chip: "bg-white/5 border-white/10 text-white/60",
            chipOn: "bg-[#ae8fdb] border-[#ae8fdb] text-white",
            accent: "#ae8fdb",
        }
        : {
            shell: "bg-white border-black/10 text-gray-900",
            line: "border-black/10",
            sub: "text-gray-600",
            stage: "bg-gray-100",
            ghost: "hover:bg-black/5",
            chip: "bg-black/5 border-black/5 text-black/60",
            chipOn: "bg-[#467b6c] border-[#467b6c] text-white",
            accent: "#467b6c",
        };

    return createPortal(
        <motion.div
            className="fixed inset-0 z-[1000] flex items-center justify-center p-2 md:p-6 bg-black/75 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
            <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={`${project.title} screenshots`}
                initial={{ opacity: 0, scale: 0.94, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 20 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                data-native-cursor={isFs ? "" : undefined}
                className={`relative flex flex-col w-full overflow-hidden border shadow-2xl ${isFs ? "h-screen max-w-none rounded-none" : "max-w-[1500px] h-[95dvh] md:h-[92vh] rounded-2xl md:rounded-3xl"} ${t.shell}`}
            >
                {/* ---------- header ---------- */}
                <div className={`flex items-center gap-3 px-4 md:px-6 py-3 border-b ${t.line}`}>
                    <span className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center" style={{ background: `${t.accent}22`, color: t.accent }}>
                        <Icon size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                        <h3 className="font-black tracking-tight truncate text-base md:text-lg">{project.title}</h3>
                        <p className="font-mono text-[11px] opacity-60 truncate">
                            {project.tag} · {total} screens
                        </p>
                    </div>

                    {total > 1 && (
                        <button
                            onClick={() => setView((v) => (v === "grid" ? "slides" : "grid"))}
                            className={`h-9 px-3 rounded-lg border flex items-center gap-2 text-xs font-bold transition-colors ${t.line} ${t.ghost}`}
                            title="Saari screens ek saath (G)"
                        >
                            <LayoutGrid size={15} />
                            <span className="hidden sm:inline">{view === "grid" ? "Slider" : "All screens"}</span>
                        </button>
                    )}
                    {view === "slides" && (
                        <button
                            onClick={() => setPanelOpen((v) => !v)}
                            className={`hidden md:flex h-9 w-9 rounded-lg border items-center justify-center transition-colors ${t.line} ${t.ghost}`}
                            aria-label="Toggle details"
                            title="Details dikhao / chhupao"
                        >
                            {panelOpen ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
                        </button>
                    )}
                    {fsOk && (
                        <button
                            onClick={toggleFs}
                            className={`hidden sm:flex h-9 w-9 rounded-lg border items-center justify-center transition-colors ${t.line} ${t.ghost}`}
                            aria-label="Fullscreen"
                            title="Fullscreen"
                        >
                            {isFs ? <Minimize size={16} /> : <Maximize size={16} />}
                        </button>
                    )}
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        className={`h-9 w-9 rounded-lg border flex items-center justify-center transition-colors ${t.line} ${t.ghost}`}
                    >
                        <X size={17} />
                    </button>
                </div>

                {/* progress */}
                {total > 0 && (
                    <div className={`h-[3px] w-full ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}>
                        <motion.div
                            className="h-full"
                            style={{ background: t.accent }}
                            animate={{ width: `${((index + 1) / total) * 100}%` }}
                            transition={{ duration: 0.4 }}
                        />
                    </div>
                )}

                {/* ---------- body ---------- */}
                {total === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center gap-3 p-8 text-center">
                        <ImageOff size={36} className="opacity-40" />
                        <p className={`text-sm ${t.sub}`}>Is project ke screenshots jaldi aa rahe hain.</p>
                    </div>
                ) : view === "grid" ? (
                    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
                        {groups.length > 2 && (
                            <div className="flex flex-wrap gap-2 mb-5">
                                {groups.map((g) => (
                                    <button
                                        key={g}
                                        onClick={() => setGroup(g)}
                                        className={`px-3 py-1.5 rounded-full border text-[11px] font-bold transition-colors ${group === g ? t.chipOn : t.chip}`}
                                    >
                                        {g}
                                    </button>
                                ))}
                            </div>
                        )}
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
                            {gridList.map((s, n) => (
                                <motion.button
                                    key={s.src}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: Math.min(n * 0.03, 0.4) }}
                                    onClick={() => jump(s.i)}
                                    className={`group text-left rounded-xl overflow-hidden border transition-all hover:-translate-y-1 hover:shadow-xl ${t.line} ${s.i === index ? "ring-2" : ""}`}
                                    style={s.i === index ? { "--tw-ring-color": t.accent } : undefined}
                                >
                                    {/* <div className={`aspect-[4/3] overflow-hidden ${t.stage}`}>
                                        
                                        <img
                                            src={s.src}
                                            alt={s.title}
                                            loading="lazy"
                                            draggable={false}
                                            onError={(e) => (e.currentTarget.style.opacity = 0)}
                                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div> */}
                                    <div className={`aspect-[4/3] overflow-hidden ${t.stage}`}>
                                        <Thumb s={s} imgClass="transition-transform duration-500 group-hover:scale-105" />
                                    </div>
                                    <div className="p-2.5">
                                        <p className="text-xs font-bold truncate">{s.title}</p>
                                        <p className="font-mono text-[10px] opacity-50 truncate">
                                            #{s.i + 1}
                                            {s.group ? ` · ${s.group}` : ""}
                                        </p>
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="flex-1 min-h-0 flex flex-col md:flex-row">
                            {/* stage */}
                            <div className={`relative flex-1 min-h-0 min-w-0 ${t.stage}`}>
                                <AnimatePresence mode="wait" custom={dir} initial={false}>
                                    <motion.div
                                        key={shot.src}
                                        custom={dir}
                                        variants={stageVariants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{ duration: 0.25, ease: "easeOut" }}
                                        className="absolute inset-0"
                                    >
                                                {/* <Viewer shot={shot} modePref={modePref} onModePref={setModePref} isDarkMode={isDarkMode} /> */}
                                                {isVid(shot) ? (
                                                    <VideoPlayer shot={shot} isDarkMode={isDarkMode} />
                                                ) : (
                                                    <Viewer shot={shot} modePref={modePref} onModePref={setModePref} isDarkMode={isDarkMode} />
                                                )}
                                    </motion.div>
                                </AnimatePresence>

                                {total > 1 && (
                                    <>
                                        <button
                                            onClick={() => step(-1)}
                                            aria-label="Previous screenshot"
                                            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 text-white flex items-center justify-center hover:bg-black/80 transition"
                                        >
                                            <ChevronLeft size={20} />
                                        </button>
                                        <button
                                            onClick={() => step(1)}
                                            aria-label="Next screenshot"
                                            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 text-white flex items-center justify-center hover:bg-black/80 transition"
                                        >
                                            <ChevronRight size={20} />
                                        </button>
                                    </>
                                )}

                                <span className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-black/60 text-white font-mono text-[11px]">
                                    {index + 1} / {total}
                                </span>
                            </div>

                            {/* details */}
                            <AnimatePresence initial={false}>
                                {panelOpen && (
                                    <motion.aside
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className={`md:w-[340px] shrink-0 max-h-[36%] md:max-h-none overflow-y-auto p-5 md:p-6 border-t md:border-t-0 md:border-l ${t.line}`}
                                    >
                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={shot.src}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                {shot.group && (
                                                    <span className="inline-block mb-2 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest" style={{ background: `${t.accent}22`, color: t.accent }}>
                                                        {shot.group}
                                                    </span>
                                                )}
                                                <p className="font-mono text-[11px] opacity-50 mb-1">Screen {index + 1}</p>
                                                <h4 className="text-xl font-black tracking-tight mb-2">{shot.title}</h4>
                                                {shot.desc ? (
                                                    <p className={`text-sm leading-relaxed ${t.sub}`}>{shot.desc}</p>
                                                ) : (
                                                    <p className={`text-xs italic opacity-40`}>Is screen ki detail data/projects.js me add kar sakte ho.</p>
                                                )}
                                            </motion.div>
                                        </AnimatePresence>

                                        <div className={`h-px w-full my-5 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />

                                        <p className={`text-sm leading-relaxed mb-4 ${t.sub}`}>{project.summary}</p>
                                        <div className="flex flex-wrap gap-2 mb-5">
                                            {project.tech.map((x) => (
                                                <span key={x} className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-wider border ${t.chip}`}>
                                                    {x}
                                                </span>
                                            ))}
                                        </div>

                                        {project.liveUrl ? (
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest text-white"
                                                style={{ background: t.accent }}
                                            >
                                                <ExternalLink size={14} /> Live demo
                                            </a>
                                        ) : (
                                            // <span className="inline-flex items-center gap-1.5 font-mono text-[11px] opacity-50">
                                            //     <Clock size={12} /> Live demo coming soon
                                                        // </span>
                                                        ""
                                        )}

                                        <p className="hidden md:block mt-6 font-mono text-[10px] leading-relaxed opacity-40">
                                            ← → slide · G all screens · F fit/width · + − zoom · Ctrl+scroll zoom · double-click zoom · Esc close
                                        </p>
                                    </motion.aside>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* thumbnails (20+ screenshots ke liye scrollable) */}
                        {total > 1 && (
                            <div className={`flex gap-2 overflow-x-auto px-4 py-3 border-t ${t.line}`}>
                                {shots.map((s, i) => (
                                    <button
                                        key={s.src}
                                        ref={(el) => {
                                            thumbRefs.current[i] = el;
                                        }}
                                        onClick={() => jump(i)}
                                        aria-label={`Go to ${s.title}`}
                                        title={s.title}
                                        className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${t.stage}
                      ${i === index ? "opacity-100 scale-100" : "opacity-50 hover:opacity-90 scale-95"}`}
                                        style={{ borderColor: i === index ? t.accent : "transparent" }}
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        {/* <img
                                            src={s.src}
                                            alt=""
                                            loading="lazy"
                                            draggable={false}
                                            onError={(e) => (e.currentTarget.style.opacity = 0)}
                                            className="w-full h-full object-cover object-top"
                                        /> */}
                                        <Thumb s={s} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </motion.div>
        </motion.div>,
        document.body
    );
}