// "use client";
// import React, { useEffect, useId, useState } from "react";
// import { LOGO } from "./logoStrokes";

// /*
//   Handwriting logo.
//   - The real PNG is revealed through a mask whose strokes are "drawn" one after
//     another (pure CSS animation, no JS per frame): first the A arch, then
//     "vani tejani" is written left -> right, then the i / j dots pop in.
//   - Plays ONCE: on the first visit and after a page refresh. Going to another
//     page and coming back (client-side) shows the finished logo with no replay.
//   - When the writing is done the plain PNG fades in over the mask, so the final
//     logo is pixel-identical to /img/Aavanitejani2.png.
//   - prefers-reduced-motion: the finished logo is shown straight away.
// */

// let logoPlayed = false; // module scope: resets on refresh, survives route changes

// const START = 0.15; // small delay before the pen touches the paper (seconds)

// const CSS = `
// @keyframes alogo-draw { from { stroke-dashoffset: var(--o); } to { stroke-dashoffset: 0; } }
// @keyframes alogo-pop  { from { opacity: 0; transform: scale(.2); } to { opacity: 1; transform: scale(1); } }
// @keyframes alogo-fin  { from { opacity: 0; } to { opacity: 1; } }
// .alogo-s   { fill: none; stroke: #fff; stroke-linecap: round; stroke-linejoin: round;
//              animation: alogo-draw var(--d) linear var(--t) both; }
// .alogo-dot { fill: #fff; transform-box: fill-box; transform-origin: center;
//              animation: alogo-pop .28s cubic-bezier(.34,1.56,.64,1) var(--t) both; }
// .alogo-fin { opacity: 0; animation: alogo-fin .5s ease var(--t) forwards; }
// @media (prefers-reduced-motion: reduce) {
//   .alogo-s, .alogo-dot { animation: none; }
//   .alogo-fin { animation: none; opacity: 1; }
// }`;

// const AnimatedLogo = ({ className = "", src = "/img/Aavanitejani2.png", alt = "Avani Tejani" }) => {
//     const [animate] = useState(() => !logoPlayed);
//     useEffect(() => {
//         logoPlayed = true;
//     }, []);

//     const uid = useId().replace(/:/g, "");
//     const maskId = `alogo-mask-${uid}`;
//     const { W, H, arch, strokes, dots, end } = LOGO;

//     const img = (props) => (
//         <image href={src} x="0" y="0" width={W} height={H} preserveAspectRatio="xMidYMid meet" {...props} />
//     );

//     return (
//         <svg
//             xmlns="http://www.w3.org/2000/svg"
//             viewBox={`0 0 ${W} ${H}`}
//             role="img"
//             aria-label={alt}
//             className={className}
//             style={{ aspectRatio: `${W} / ${H}` }}
//         >
//             {animate ? (
//                 <>
//                     <style>{CSS}</style>
//                     <defs>
//                         <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
//                             {[...arch, ...strokes].map((s, i) => (
//                                 <path
//                                     key={i}
//                                     className="alogo-s"
//                                     d={s.d}
//                                     strokeWidth={s.w}
//                                     style={{
//                                         strokeDasharray: `${s.len} ${s.len + 10}`,
//                                         "--o": s.len + 5,
//                                         "--d": `${s.dur}s`,
//                                         "--t": `${(s.delay + START).toFixed(2)}s`,
//                                     }}
//                                 />
//                             ))}
//                             {dots.map((d, i) => (
//                                 <circle
//                                     key={`d${i}`}
//                                     className="alogo-dot"
//                                     cx={d.cx}
//                                     cy={d.cy}
//                                     r={d.r}
//                                     style={{ "--t": `${(d.delay + START).toFixed(2)}s` }}
//                                 />
//                             ))}
//                         </mask>
//                     </defs>
//                     {/* the logo, revealed by the pen strokes */}
//                     {img({ mask: `url(#${maskId})` })}
//                     {/* once writing is finished, the untouched PNG fades in on top */}
//                     {img({ className: "alogo-fin", style: { "--t": `${(end + START + 0.05).toFixed(2)}s` } })}
//                 </>
//             ) : (
//                 img({})
//             )}
//         </svg>
//     );
// };

// export default AnimatedLogo;

"use client";
import React, { useEffect, useId, useState } from "react";
import { LOGO } from "./logoStrokes";

/*
  Handwriting logo (pure vector, no PNG needed).
  - The logo is drawn as 4 colour layers, so it can be recoloured for light / dark
    mode and stays sharp + clearly visible on every background and screen size.
  - It is revealed by a mask of pen strokes (CSS animation, no JS per frame):
    first the A arch, then "vani tejani" is written left -> right, then the dots pop in.
  - Plays ONCE: on the first visit and after a refresh. Going to another page and
    coming back (client-side) shows the finished logo with no replay.
  - prefers-reduced-motion: the finished logo is shown straight away.
*/

let logoPlayed = false; // module scope: resets on refresh, survives route changes

const START = 0.15; // small pause before the pen touches the paper (seconds)

const CSS = `
/* ---- colours ---------------------------------------------------------- */
/* light mode: deep tones, readable on the green page + on the mint panel   */
.alogo { --pale:#d4efe4; --sage:#173a2f; --terra:#7a3320; --purple:#44287f; }
/* dark mode: light tones, readable on the dark purple page                  */
.alogo[data-dark="true"] { --pale:#d3e6d8; --sage:#a8cdb3; --terra:#e8a58b; --purple:#c9a8ff; }
/* light mode on wide screens: the logo sits fully on the pale mint panel    */
@media (min-width: 1200px) {
  .alogo[data-dark="false"] { --pale:#8fb5a2; --sage:#46705c; --terra:#a1523a; --purple:#7747b8; }
}
.alogo-pale   { fill: var(--pale);   transition: fill .8s ease; }
.alogo-sage   { fill: var(--sage);   transition: fill .8s ease; }
.alogo-terra  { fill: var(--terra);  transition: fill .8s ease; }
.alogo-purple { fill: var(--purple); transition: fill .8s ease; }

/* ---- writing animation ------------------------------------------------- */
@keyframes alogo-draw { from { stroke-dashoffset: var(--o); } to { stroke-dashoffset: 0; } }
@keyframes alogo-pop  { from { opacity: 0; transform: scale(.2); } to { opacity: 1; transform: scale(1); } }
@keyframes alogo-fin  { from { opacity: 0; } to { opacity: 1; } }
.alogo-s   { fill: none; stroke: #fff; stroke-linecap: round; stroke-linejoin: round;
             animation: alogo-draw var(--d) linear var(--t) both; }
.alogo-dot { fill: #fff; transform-box: fill-box; transform-origin: center;
             animation: alogo-pop .28s cubic-bezier(.34,1.56,.64,1) var(--t) both; }
.alogo-fin { opacity: 0; animation: alogo-fin .5s ease var(--t) forwards; }
@media (prefers-reduced-motion: reduce) {
  .alogo-s, .alogo-dot { animation: none; }
  .alogo-fin { animation: none; opacity: 1; }
}`;

const Art = () => (
    <>
        <path className="alogo-pale" d={LOGO.ART.pale} fillRule="evenodd" />
        <path className="alogo-sage" d={LOGO.ART.sage} fillRule="evenodd" />
        <path className="alogo-terra" d={LOGO.ART.terra} fillRule="evenodd" />
        <path className="alogo-purple" d={LOGO.ART.purple} fillRule="evenodd" />
    </>
);

const AnimatedLogo = ({ className = "", isDarkMode = false, alt = "Avani Tejani" }) => {
    const [animate] = useState(() => !logoPlayed);
    useEffect(() => {
        logoPlayed = true;
    }, []);

    const uid = useId().replace(/:/g, "");
    const maskId = `alogo-mask-${uid}`;
    const artId = `alogo-art-${uid}`;
    const { W, H, arch, strokes, dots, end } = LOGO;

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={alt}
            data-dark={isDarkMode ? "true" : "false"}
            className={`alogo ${className}`}
            style={{ aspectRatio: `${W} / ${H}` }}
        >
            <style>{CSS}</style>
            {animate ? (
                <>
                    <defs>
                        <g id={artId}>
                            <Art />
                        </g>
                        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
                            {[...arch, ...strokes].map((s, i) => (
                                <path
                                    key={i}
                                    className="alogo-s"
                                    d={s.d}
                                    strokeWidth={s.w}
                                    style={{
                                        strokeDasharray: `${s.len} ${s.len + 10}`,
                                        "--o": s.len + 5,
                                        "--d": `${s.dur}s`,
                                        "--t": `${(s.delay + START).toFixed(2)}s`,
                                    }}
                                />
                            ))}
                            {dots.map((d, i) => (
                                <circle
                                    key={`d${i}`}
                                    className="alogo-dot"
                                    cx={d.cx}
                                    cy={d.cy}
                                    r={d.r}
                                    style={{ "--t": `${(d.delay + START).toFixed(2)}s` }}
                                />
                            ))}
                        </mask>
                    </defs>
                    {/* the logo, revealed by the pen strokes */}
                    <use href={`#${artId}`} mask={`url(#${maskId})`} />
                    {/* when the writing is finished the complete logo fades in on top (fills any tiny gaps) */}
                    <use href={`#${artId}`} className="alogo-fin" style={{ "--t": `${(end + START + 0.05).toFixed(2)}s` }} />
                </>
            ) : (
                <Art />
            )}
        </svg>
    );
};

export default AnimatedLogo;
