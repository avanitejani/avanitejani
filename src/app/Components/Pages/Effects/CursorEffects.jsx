"use client";

import { useEffect, useState } from "react";
import SplashCursor from "./SplashCursor";
import { useTheme } from "../../../../../ThemeContext";
// import { useTheme } from "../../../../ThemeContext";

export default function CursorEffects() {
    const { isDarkMode } = useTheme();
    const [cfg, setCfg] = useState(null);

    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const probe = document.createElement("canvas");
        const gl = probe.getContext("webgl2");
        const hasGL2 = !!gl;
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
        if (reduce || !hasGL2) return;

        const mobile = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
        setCfg({ quality: mobile ? "low" : "medium" });
    }, []);

    if (!cfg) return null;

    return (
        <SplashCursor
            rainbow
            colorSpeed={0.8}
            intensity={0.35}
            size={0.5}
            force={0.7}
            swirl={1.5}
            trail={0.45}
            momentum={1.4}
            glow={0}
            shading={0.4}
            clickSplash={false}
            intro={false}
            quality={cfg.quality}
            theme={isDarkMode ? "dark" : "light"}
            zIndex={50}
        />
    );
}