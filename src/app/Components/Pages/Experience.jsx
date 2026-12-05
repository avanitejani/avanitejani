


// // // // "use client";
// // // // import React, { useRef } from "react";
// // // // import { motion, useScroll, useSpring } from "framer-motion";
// // // // import { Briefcase, Activity, Cpu, Database, Layout } from "lucide-react";

// // // // const Experience = ({ isDarkMode }) => {
// // // //   const containerRef = useRef(null);
// // // //   const { scrollYProgress } = useScroll({
// // // //     target: containerRef,
// // // //     offset: ["start end", "end start"],
// // // //   });

// // // //   const scaleY = useSpring(scrollYProgress, {
// // // //     stiffness: 100,
// // // //     damping: 30,
// // // //   });

// // // //   const projectMilestones = [
// // // //     {
// // // //       title: "Medical Management Ecosystem",
// // // //       period: "Project Alpha",
// // // //       icon: <Activity size={20} />,
// // // //       details: "Architected a full-scale medical portal. Integrated DICOM imaging viewers and high-performance data tables for patient records and invoice tracking.",
// // // //       tech: ["Next.js", "DICOM.js", "Data Tables", "API Integration"],
// // // //       color: "#6fdcbf"
// // // //     },
// // // //     {
// // // //       title: "AI Conversational Interfaces",
// // // //       period: "Project Beta",
// // // //       icon: <Cpu size={20} />,
// // // //       details: "Developed sleek, real-time chatbot UIs with specialized message actions and instant response streaming. Focused on ultra-low latency frontend performance.",
// // // //       tech: ["Framer Motion", "Socket.io", "GSAP", "AI-UX"],
// // // //       color: "#ae8fdb"
// // // //     },
// // // //     {
// // // //       title: "Web3 & Blockchain Dashboards",
// // // //       period: "Project Gamma",
// // // //       icon: <Database size={20} />,
// // // //       details: "Built decentralized finance (DeFi) interfaces. Engineered reusable component libraries that reduced development time by 40% across internal projects.",
// // // //       tech: ["React", "Tailwind CSS", "Ant Design", "Web3.js"],
// // // //       color: "#ff9f43"
// // // //     },
// // // //     {
// // // //       title: "Enterprise Core Library",
// // // //       period: "Architecture",
// // // //       icon: <Layout size={20} />,
// // // //       details: "Designed and maintained the company's internal UI framework. Standardized design tokens and implemented global state management patterns.",
// // // //       tech: ["Context API", "TypeScript", "Clean Architecture"],
// // // //       color: "#56af96"
// // // //     }
// // // //   ];

// // // //   return (
// // // //     <section
// // // //       id="experience"
// // // //       ref={containerRef}
// // // //       className={`relative py-32 px-6 transition-colors duration-1000 overflow-hidden ${isDarkMode ? "bg-[#0b0612]" : "bg-[#f8fafc]"}`}
// // // //     >
// // // //       {/* --- BACKGROUND ACCENTS --- */}
// // // //       <div className="absolute inset-0 pointer-events-none">
// // // //         <div className={`absolute top-0 left-0 w-full h-full opacity-10 ${isDarkMode ? "bg-[radial-gradient(#ae8fdb_1px,transparent_1px)]" : "bg-[radial-gradient(#467b6c_1px,transparent_1px)]"}`} style={{ backgroundSize: '40px 40px' }} />
// // // //       </div>

// // // //       <div className="max-w-6xl mx-auto relative z-10">
// // // //         {/* --- HEADER --- */}
// // // //         <div className="mb-24 flex flex-col items-center md:items-start">
// // // //           <motion.div
// // // //             initial={{ opacity: 0, x: -50 }}
// // // //             whileInView={{ opacity: 1, x: 0 }}
// // // //             viewport={{ once: true }}
// // // //           >
// // // //             <div className="flex items-center gap-4 mb-4">
// // // //               <span className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border
// // // //                                 ${isDarkMode ? "text-[#6fdcbf] border-[#6fdcbf]/30 bg-[#6fdcbf]/5" : "text-[#467b6c] border-[#467b6c]/30 bg-[#467b6c]/5"}`}>
// // // //                 1.0_Company_Tenure
// // // //               </span>
// // // //               <div className={`h-[1px] w-24 ${isDarkMode ? "bg-white/20" : "bg-black/10"}`} />
// // // //             </div>
// // // //             <h2 className={`text-6xl md:text-8xl font-black tracking-tighter ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}>
// // // //               Blockchain<span className={isDarkMode ? "text-[#ae8fdb]" : "text-[#56af96]"}>Dev.</span>
// // // //             </h2>
// // // //             <p className={`text-xl mt-4 font-mono opacity-50 ${isDarkMode ? "text-white" : "text-black"}`}>
// // // //               &gt; Senior Frontend Developer | 2024 - Present
// // // //             </p>
// // // //           </motion.div>
// // // //         </div>

// // // //         {/* --- THE PROJECT RAIL --- */}
// // // //         <div className="relative">
// // // //           {/* The Rail Line */}
// // // //           <div className="absolute left-[24px] md:left-[30px] top-0 bottom-0 w-[2px] bg-gray-500/10">
// // // //             <motion.div
// // // //               style={{ scaleY }}
// // // //               className={`w-full h-full origin-top rounded-full ${isDarkMode ? "bg-[#ae8fdb]" : "bg-[#467b6c]"}`}
// // // //             />
// // // //           </div>

// // // //           <div className="space-y-16">
// // // //             {projectMilestones.map((project, index) => (
// // // //               <motion.div
// // // //                 key={index}
// // // //                 initial={{ opacity: 0, x: -30 }}
// // // //                 whileInView={{ opacity: 1, x: 0 }}
// // // //                 viewport={{ once: true, margin: "-100px" }}
// // // //                 transition={{ duration: 0.8, delay: index * 0.1 }}
// // // //                 className="relative pl-16 md:pl-24"
// // // //               >
// // // //                 {/* THE NODE */}
// // // //                 <div className="absolute left-0 top-0 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center z-20">
// // // //                   <div className={`absolute inset-0 rounded-2xl rotate-45 border-2 transition-transform duration-500 group-hover:rotate-90
// // // //                                         ${isDarkMode ? "bg-[#160d1d] border-[#ae8fdb]/50" : "bg-white border-[#467b6c]/50"}`} />
// // // //                   <div className={`relative z-10 ${isDarkMode ? "text-[#6fdcbf]" : "text-[#467b6c]"}`}>
// // // //                     {project.icon}
// // // //                   </div>
// // // //                 </div>

// // // //                 {/* THE PROJECT CARD */}
// // // //                 <div className={`p-8 rounded-[2rem] border backdrop-blur-xl transition-all duration-500 group max-w-3xl
// // // //                                     ${isDarkMode
// // // //                     ? "bg-white/5 border-white/5 hover:border-purple-500/30 shadow-2xl"
// // // //                     : "bg-white border-black/5 hover:border-teal-500/30 shadow-xl"}`}>

// // // //                   <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
// // // //                     <h3 className={`text-2xl md:text-3xl font-black tracking-tight ${isDarkMode ? "text-white" : "text-gray-900"}`}>
// // // //                       {project.title}
// // // //                     </h3>
// // // //                     <span className={`font-mono text-[10px] font-bold px-3 py-1 rounded-lg border
// // // //                                             ${isDarkMode ? "border-purple-500/30 text-purple-400" : "border-teal-500/30 text-teal-700"}`}>
// // // //                       {project.period}
// // // //                     </span>
// // // //                   </div>

// // // //                   <p className={`text-lg leading-relaxed mb-8 opacity-70 ${isDarkMode ? "text-purple-100" : "text-gray-600"}`}>
// // // //                     {project.details}
// // // //                   </p>

// // // //                   {/* TECH HUB */}
// // // //                   <div className="flex flex-wrap gap-2">
// // // //                     {project.tech.map((t, i) => (
// // // //                       <span
// // // //                         key={i}
// // // //                         className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all
// // // //                                                     ${isDarkMode
// // // //                             ? "bg-white/5 border-white/10 text-white/50 group-hover:text-[#6fdcbf]"
// // // //                             : "bg-black/5 border-black/5 text-black/50 group-hover:text-[#467b6c]"}`}
// // // //                       >
// // // //                         {t}
// // // //                       </span>
// // // //                     ))}
// // // //                   </div>

// // // //                   {/* Ghost Numbering */}
// // // //                   <div className={`absolute -bottom-4 -right-2 text-9xl font-black opacity-[0.03] pointer-events-none ${isDarkMode ? "text-white" : "text-black"}`}>
// // // //                     {index + 1}
// // // //                   </div>
// // // //                 </div>
// // // //               </motion.div>
// // // //             ))}
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {/* --- TERMINAL FOOTER --- */}
// // // //       <div className="max-w-6xl mx-auto mt-24 px-6 opacity-30">
// // // //         <div className={`h-[1px] w-full mb-8 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />
// // // //         <div className="flex flex-col md:flex-row justify-between font-mono text-[10px] gap-4">
// // // //           <p>&gt; TOTAL_DEPLOYMENTS: 42</p>
// // // //           <p>&gt; REPOSITORY: GITHUB.COM/AVANITEJANI</p>
// // // //           <p>&gt; STATUS: CONTINUOUS_GROWTH</p>
// // // //         </div>
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // };

// // // // export default Experience;


// // // "use client";
// // // import React, { useRef } from "react";
// // // import { motion, useScroll, useSpring } from "framer-motion";
// // // import { Briefcase, Activity, Cpu, Database, Layout } from "lucide-react";
// // // import { useTheme } from "../../../../ThemeContext";
// // // // import { useTheme } from "@/context/ThemeContext"; // Global Theme Hook import kiya

// // // const Experience = () => { // Prop se isDarkMode hata diya gaya hai

// // //   // Global Theme Connection
// // //   const { isDarkMode } = useTheme();

// // //   const containerRef = useRef(null);
// // //   const { scrollYProgress } = useScroll({
// // //     target: containerRef,
// // //     offset: ["start end", "end start"],
// // //   });

// // //   const scaleY = useSpring(scrollYProgress, {
// // //     stiffness: 100,
// // //     damping: 30,
// // //   });

// // //   const projectMilestones = [
// // //     {
// // //       title: "Medical Management Ecosystem",
// // //       period: "Project Alpha",
// // //       icon: <Activity size={20} />,
// // //       details: "Architected a full-scale medical portal. Integrated DICOM imaging viewers and high-performance data tables for patient records and invoice tracking.",
// // //       tech: ["Next.js", "DICOM.js", "Data Tables", "API Integration"],
// // //       color: "#6fdcbf"
// // //     },
// // //     {
// // //       title: "AI Conversational Interfaces",
// // //       period: "Project Beta",
// // //       icon: <Cpu size={20} />,
// // //       details: "Developed sleek, real-time chatbot UIs with specialized message actions and instant response streaming. Focused on ultra-low latency frontend performance.",
// // //       tech: ["Framer Motion", "Socket.io", "GSAP", "AI-UX"],
// // //       color: "#ae8fdb"
// // //     },
// // //     {
// // //       title: "Web3 & Blockchain Dashboards",
// // //       period: "Project Gamma",
// // //       icon: <Database size={20} />,
// // //       details: "Built decentralized finance (DeFi) interfaces. Engineered reusable component libraries that reduced development time by 40% across internal projects.",
// // //       tech: ["React", "Tailwind CSS", "Ant Design", "Web3.js"],
// // //       color: "#ff9f43"
// // //     },
// // //     {
// // //       title: "Enterprise Core Library",
// // //       period: "Architecture",
// // //       icon: <Layout size={20} />,
// // //       details: "Designed and maintained the company's internal UI framework. Standardized design tokens and implemented global state management patterns.",
// // //       tech: ["Context API", "TypeScript", "Clean Architecture"],
// // //       color: "#56af96"
// // //     }
// // //   ];

// // //   return (
// // //     <section
// // //       id="experience"
// // //       ref={containerRef}
// // //       className={`relative py-32 px-6 transition-colors duration-1000 overflow-hidden ${isDarkMode ? "bg-[#0b0612]" : "bg-[#f8fafc]"}`}
// // //     >
// // //       {/* --- BACKGROUND ACCENTS --- */}
// // //       <div className="absolute inset-0 pointer-events-none">
// // //         <div className={`absolute top-0 left-0 w-full h-full opacity-10 ${isDarkMode ? "bg-[radial-gradient(#ae8fdb_1px,transparent_1px)]" : "bg-[radial-gradient(#467b6c_1px,transparent_1px)]"}`} style={{ backgroundSize: '40px 40px' }} />
// // //       </div>

// // //       <div className="max-w-6xl mx-auto relative z-10">
// // //         {/* --- HEADER --- */}
// // //         <div className="mb-24 flex flex-col items-center md:items-start">
// // //           <motion.div
// // //             initial={{ opacity: 0, x: -50 }}
// // //             whileInView={{ opacity: 1, x: 0 }}
// // //             viewport={{ once: true }}
// // //           >
// // //             <div className="flex items-center gap-4 mb-4">
// // //               <span className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border
// // //                                 ${isDarkMode ? "text-[#6fdcbf] border-[#6fdcbf]/30 bg-[#6fdcbf]/5" : "text-[#467b6c] border-[#467b6c]/30 bg-[#467b6c]/5"}`}>
// // //                 1.0_Company_Tenure
// // //               </span>
// // //               <div className={`h-[1px] w-24 ${isDarkMode ? "bg-white/20" : "bg-black/10"}`} />
// // //             </div>
// // //             <h2 className={`text-6xl md:text-8xl font-black tracking-tighter ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}>
// // //               Blockchain<span className={isDarkMode ? "text-[#ae8fdb]" : "text-[#56af96]"}>Dev.</span>
// // //             </h2>
// // //             <p className={`text-xl mt-4 font-mono opacity-50 ${isDarkMode ? "text-white" : "text-black"}`}>
// // //               &gt; Frontend Developer | 2024 - Present
// // //             </p>
// // //           </motion.div>
// // //         </div>

// // //         {/* --- THE PROJECT RAIL --- */}
// // //         <div className="relative">
// // //           {/* The Rail Line */}
// // //           <div className="absolute left-[24px] md:left-[30px] top-0 bottom-0 w-[2px] bg-gray-500/10">
// // //             <motion.div
// // //               style={{ scaleY }}
// // //               className={`w-full h-full origin-top rounded-full ${isDarkMode ? "bg-[#ae8fdb]" : "bg-[#467b6c]"}`}
// // //             />
// // //           </div>

// // //           <div className="space-y-16">
// // //             {projectMilestones.map((project, index) => (
// // //               <motion.div
// // //                 key={index}
// // //                 initial={{ opacity: 0, x: -30 }}
// // //                 whileInView={{ opacity: 1, x: 0 }}
// // //                 viewport={{ once: true, margin: "-100px" }}
// // //                 transition={{ duration: 0.8, delay: index * 0.1 }}
// // //                 className="relative pl-16 md:pl-24"
// // //               >
// // //                 {/* THE NODE */}
// // //                 <div className="absolute left-0 top-0 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center z-20">
// // //                   <div className={`absolute inset-0 rounded-2xl rotate-45 border-2 transition-transform duration-500 group-hover:rotate-90
// // //                                         ${isDarkMode ? "bg-[#160d1d] border-[#ae8fdb]/50" : "bg-white border-[#467b6c]/50"}`} />
// // //                   <div className={`relative z-10 ${isDarkMode ? "text-[#6fdcbf]" : "text-[#467b6c]"}`}>
// // //                     {project.icon}
// // //                   </div>
// // //                 </div>

// // //                 {/* THE PROJECT CARD */}
// // //                 <div className={`p-8 rounded-[2rem] border backdrop-blur-xl transition-all duration-500 group max-w-3xl
// // //                                     ${isDarkMode
// // //                     ? "bg-white/5 border-white/5 hover:border-purple-500/30 shadow-2xl"
// // //                     : "bg-white border-black/5 hover:border-teal-500/30 shadow-xl"}`}>

// // //                   <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
// // //                     <h3 className={`text-2xl md:text-3xl font-black tracking-tight ${isDarkMode ? "text-white" : "text-gray-900"}`}>
// // //                       {project.title}
// // //                     </h3>
// // //                     <span className={`font-mono text-[10px] font-bold px-3 py-1 rounded-lg border
// // //                                             ${isDarkMode ? "border-purple-500/30 text-purple-400" : "border-teal-500/30 text-teal-700"}`}>
// // //                       {project.period}
// // //                     </span>
// // //                   </div>

// // //                   <p className={`text-lg leading-relaxed mb-8 opacity-70 ${isDarkMode ? "text-purple-100" : "text-gray-600"}`}>
// // //                     {project.details}
// // //                   </p>

// // //                   {/* TECH HUB */}
// // //                   <div className="flex flex-wrap gap-2">
// // //                     {project.tech.map((t, i) => (
// // //                       <span
// // //                         key={i}
// // //                         className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all
// // //                                                     ${isDarkMode
// // //                             ? "bg-white/5 border-white/10 text-white/50 group-hover:text-[#6fdcbf]"
// // //                             : "bg-black/5 border-black/5 text-black/50 group-hover:text-[#467b6c]"}`}
// // //                       >
// // //                         {t}
// // //                       </span>
// // //                     ))}
// // //                   </div>

// // //                   {/* Ghost Numbering */}
// // //                   <div className={`absolute -bottom-4 -right-2 text-9xl font-black opacity-[0.03] pointer-events-none ${isDarkMode ? "text-white" : "text-black"}`}>
// // //                     {index + 1}
// // //                   </div>
// // //                 </div>
// // //               </motion.div>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* --- TERMINAL FOOTER --- */}
// // //       <div className="max-w-6xl mx-auto mt-24 px-6 opacity-30">
// // //         <div className={`h-[1px] w-full mb-8 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />
// // //         <div className="flex flex-col md:flex-row justify-between font-mono text-[10px] gap-4">
// // //           <p>&gt; TOTAL_DEPLOYMENTS: 42</p>
// // //           <p>&gt; REPOSITORY: GITHUB.COM/AVANITEJANI</p>
// // //           <p>&gt; STATUS: CONTINUOUS_GROWTH</p>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // };

// // // export default Experience;



// // "use client";
// // import React, { useRef, useState, useEffect, useCallback } from "react";
// // import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
// // import {
// //   Activity, Cpu, Layout, HeartPulse, ScanLine, X, ChevronLeft, ChevronRight, Images, ImageOff,
// // } from "lucide-react";
// // import { useTheme } from "../../../../ThemeContext";

// // /* =====================================================================
// //    SCREENSHOTS KAISE MANAGE KARNE HAI (20+ screenshots ke liye)
// //    ---------------------------------------------------------------------
// //    Folder structure (Next.js `public` folder me):

// //    public/projects/nutrition/01-dashboard.png
// //    public/projects/nutrition/02-meal-plan.png
// //    public/projects/medical/01-patients.png
// //    ...

// //    Neeche `shots("folder", [ [file, title, description], ... ])` me bas
// //    ek line add karo - naya screenshot slider me aa jayega.
// //    Image file na mile to placeholder dikhega, page crash nahi hoga.
// //    ===================================================================== */

// // const shots = (folder, list) =>
// //   list.map(([file, title, desc]) => ({
// //     src: `/projects/${folder}/${file}`,
// //     title,
// //     desc,
// //   }));

// // const projects = [
// //   {
// //     id: "nutrition",
// //     title: "Nutrition & Wellness",
// //     tag: "Health App",
// //     icon: <HeartPulse size={20} />,
// //     summary:
// //       "Wellness platform for tracking meals, calories and daily health goals with clean charts and personalised plans.",
// //     tech: ["Next.js", "Tailwind CSS", "Charts", "REST API"],
// //     screens: shots("nutrition", [
// //       ["01-dashboard.png", "Daily Dashboard", "Calories, water and macro progress in one glance."],
// //       ["02-meal-plan.png", "Meal Planner", "Weekly plan with swap and add options."],
// //       ["03-progress.png", "Progress Charts", "Weight and habit trends over time."],
// //     ]),
// //   },
// //   {
// //     id: "medical",
// //     title: "Medical & Invoice Management System",
// //     tag: "Healthcare Portal",
// //     icon: <Activity size={20} />,
// //     summary:
// //       "Full-scale medical portal for patient records, appointments and invoice tracking with high-performance data tables.",
// //     tech: ["Next.js", "Ant Design", "Data Tables", "API Integration"],
// //     screens: shots("medical", [
// //       ["01-patients.png", "Patient Records", "Searchable, filterable table with server-side pagination."],
// //       ["02-invoice.png", "Invoice Tracking", "Create, status-track and export invoices."],
// //       ["03-appointments.png", "Appointments", "Doctor-wise schedule and status."],
// //     ]),
// //   },
// //   {
// //     id: "ai-chat",
// //     title: "AI Conversational Interfaces",
// //     tag: "AI / Real-time",
// //     icon: <Cpu size={20} />,
// //     summary:
// //       "Real-time chatbot UIs with streaming responses and message actions, tuned for very low frontend latency.",
// //     tech: ["Framer Motion", "Socket.io", "GSAP", "AI-UX"],
// //     screens: shots("ai-chat", [
// //       ["01-chat.png", "Chat Window", "Streaming responses with typing state."],
// //       ["02-actions.png", "Message Actions", "Copy, regenerate and feedback on each reply."],
// //     ]),
// //   },
// //   {
// //     id: "dicom",
// //     title: "DICOM Viewer",
// //     tag: "Medical Imaging",
// //     icon: <ScanLine size={20} />,
// //     summary:
// //       "Browser-based DICOM imaging viewer with zoom, pan, window/level and multi-series support.",
// //     tech: ["DICOM.js", "Cornerstone", "React", "Canvas"],
// //     screens: shots("dicom", [
// //       ["01-viewer.png", "Main Viewer", "Scan view with zoom, pan and window/level tools."],
// //       ["02-series.png", "Series Panel", "Switch between studies and series."],
// //     ]),
// //   },
// //   {
// //     id: "landing",
// //     title: "Landing Page UI",
// //     tag: "Marketing / UI",
// //     icon: <Layout size={20} />,
// //     summary:
// //       "Responsive, animated landing pages with reusable sections, design tokens and smooth scroll interactions.",
// //     tech: ["React", "Tailwind CSS", "Framer Motion", "TypeScript"],
// //     screens: shots("landing", [
// //       ["01-hero.png", "Hero Section", "Animated hero with primary call-to-action."],
// //       ["02-features.png", "Features", "Responsive feature grid."],
// //     ]),
// //   },
// // ];

// // /* ---------------- Image with graceful fallback ---------------- */
// // const ShotImage = ({ src, alt, isDarkMode }) => {
// //   const [failed, setFailed] = useState(false);
// //   if (failed) {
// //     return (
// //       <div className={`w-full h-full flex flex-col items-center justify-center gap-3 font-mono text-xs
// //         ${isDarkMode ? "text-white/40" : "text-black/40"}`}>
// //         <ImageOff size={32} />
// //         <span>Add screenshot at</span>
// //         <span className="px-3 py-1 rounded-lg border border-current/30 break-all text-center">{src}</span>
// //       </div>
// //     );
// //   }
// //   return (
// //     <img
// //       src={src}
// //       alt={alt}
// //       draggable={false}
// //       onError={() => setFailed(true)}
// //       className="w-full h-full object-contain select-none"
// //     />
// //   );
// // };

// // /* ---------------- Popup slider ---------------- */
// // const slideVariants = {
// //   enter: (d) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
// //   center: { x: 0, opacity: 1 },
// //   exit: (d) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
// // };

// // const ProjectModal = ({ project, onClose, isDarkMode }) => {
// //   const [[index, dir], setPage] = useState([0, 0]);
// //   const thumbRefs = useRef([]);
// //   const total = project.screens.length;
// //   const current = project.screens[index];

// //   const paginate = useCallback(
// //     (d) => setPage(([i]) => [(i + d + total) % total, d]),
// //     [total]
// //   );
// //   const goTo = (n) => setPage(([i]) => [n, n > i ? 1 : -1]);

// //   // keyboard + body scroll lock
// //   useEffect(() => {
// //     const onKey = (e) => {
// //       if (e.key === "Escape") onClose();
// //       if (e.key === "ArrowRight") paginate(1);
// //       if (e.key === "ArrowLeft") paginate(-1);
// //     };
// //     window.addEventListener("keydown", onKey);
// //     const prev = document.body.style.overflow;
// //     document.body.style.overflow = "hidden";
// //     return () => {
// //       window.removeEventListener("keydown", onKey);
// //       document.body.style.overflow = prev;
// //     };
// //   }, [onClose, paginate]);

// //   // active thumbnail ko view me rakho
// //   useEffect(() => {
// //     thumbRefs.current[index]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
// //   }, [index]);

// //   const txt = isDarkMode ? "text-white" : "text-gray-900";
// //   const sub = isDarkMode ? "text-purple-100/70" : "text-gray-600";
// //   const accent = isDarkMode ? "#ae8fdb" : "#467b6c";

// //   return (
// //     <motion.div
// //       className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-8 bg-black/70 backdrop-blur-md"
// //       initial={{ opacity: 0 }}
// //       animate={{ opacity: 1 }}
// //       exit={{ opacity: 0 }}
// //       onClick={onClose}
// //     >
// //       <motion.div
// //         role="dialog"
// //         aria-modal="true"
// //         aria-label={project.title}
// //         onClick={(e) => e.stopPropagation()}
// //         initial={{ opacity: 0, scale: 0.92, y: 40 }}
// //         animate={{ opacity: 1, scale: 1, y: 0 }}
// //         exit={{ opacity: 0, scale: 0.95, y: 20 }}
// //         transition={{ type: "spring", stiffness: 260, damping: 26 }}
// //         className={`relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-[2rem] border shadow-2xl
// //           ${isDarkMode ? "bg-[#160d1d] border-white/10" : "bg-white border-black/10"}`}
// //       >
// //         {/* close */}
// //         <button
// //           onClick={onClose}
// //           aria-label="Close"
// //           className={`absolute top-4 right-4 z-30 w-10 h-10 rounded-full flex items-center justify-center border transition-colors
// //             ${isDarkMode ? "bg-white/10 border-white/10 text-white hover:bg-white/20" : "bg-black/5 border-black/10 text-black hover:bg-black/10"}`}
// //         >
// //           <X size={18} />
// //         </button>

// //         <div className="grid lg:grid-cols-[1.7fr_1fr]">
// //           {/* LEFT: slider */}
// //           <div className="p-4 md:p-6 min-w-0">
// //             <div
// //               className={`relative aspect-[16/10] rounded-2xl overflow-hidden border
// //                 ${isDarkMode ? "bg-black/40 border-white/10" : "bg-gray-100 border-black/5"}`}
// //             >
// //               <AnimatePresence initial={false} custom={dir} mode="popLayout">
// //                 <motion.div
// //                   key={current.src}
// //                   custom={dir}
// //                   variants={slideVariants}
// //                   initial="enter"
// //                   animate="center"
// //                   exit="exit"
// //                   transition={{ duration: 0.35, ease: "easeOut" }}
// //                   drag="x"
// //                   dragConstraints={{ left: 0, right: 0 }}
// //                   dragElastic={0.3}
// //                   onDragEnd={(_, info) => {
// //                     if (info.offset.x < -80) paginate(1);
// //                     else if (info.offset.x > 80) paginate(-1);
// //                   }}
// //                   className="absolute inset-0 cursor-grab active:cursor-grabbing"
// //                 >
// //                   <ShotImage src={current.src} alt={current.title} isDarkMode={isDarkMode} />
// //                 </motion.div>
// //               </AnimatePresence>

// //               {total > 1 && (
// //                 <>
// //                   <button
// //                     onClick={() => paginate(-1)}
// //                     aria-label="Previous screenshot"
// //                     className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition"
// //                   >
// //                     <ChevronLeft size={20} />
// //                   </button>
// //                   <button
// //                     onClick={() => paginate(1)}
// //                     aria-label="Next screenshot"
// //                     className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition"
// //                   >
// //                     <ChevronRight size={20} />
// //                   </button>
// //                 </>
// //               )}

// //               <span className="absolute bottom-3 right-3 z-10 px-3 py-1 rounded-full bg-black/60 text-white font-mono text-[11px]">
// //                 {index + 1} / {total}
// //               </span>
// //             </div>

// //             {/* thumbnails - 20+ screenshots ke liye scrollable */}
// //             {total > 1 && (
// //               <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
// //                 {project.screens.map((s, i) => (
// //                   <button
// //                     key={s.src}
// //                     ref={(el) => (thumbRefs.current[i] = el)}
// //                     onClick={() => goTo(i)}
// //                     aria-label={`Go to ${s.title}`}
// //                     className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all
// //                       ${i === index ? "opacity-100 scale-100" : "opacity-50 hover:opacity-80 scale-95"}
// //                       ${isDarkMode ? "bg-black/40" : "bg-gray-100"}`}
// //                     style={{ borderColor: i === index ? accent : "transparent" }}
// //                   >
// //                     <img
// //                       src={s.src}
// //                       alt=""
// //                       loading="lazy"
// //                       draggable={false}
// //                       onError={(e) => (e.currentTarget.style.visibility = "hidden")}
// //                       className="w-full h-full object-cover"
// //                     />
// //                   </button>
// //                 ))}
// //               </div>
// //             )}
// //           </div>

// //           {/* RIGHT: details */}
// //           <div className={`p-6 md:p-8 lg:pl-2 flex flex-col min-w-0`}>
// //             <span className="font-mono text-[11px] font-bold mb-3" style={{ color: accent }}>
// //               {project.tag}
// //             </span>
// //             <h3 className={`text-2xl md:text-3xl font-black tracking-tight mb-3 pr-10 ${txt}`}>{project.title}</h3>
// //             <p className={`text-sm leading-relaxed mb-6 ${sub}`}>{project.summary}</p>

// //             <div className={`h-px w-full mb-6 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />

// //             <AnimatePresence mode="wait">
// //               <motion.div
// //                 key={current.src}
// //                 initial={{ opacity: 0, y: 10 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 exit={{ opacity: 0, y: -10 }}
// //                 transition={{ duration: 0.25 }}
// //                 className="mb-6"
// //               >
// //                 <p className={`text-xs font-mono mb-1 opacity-50 ${txt}`}>Screen {index + 1}</p>
// //                 <h4 className={`text-lg font-bold mb-2 ${txt}`}>{current.title}</h4>
// //                 <p className={`text-sm leading-relaxed ${sub}`}>{current.desc}</p>
// //               </motion.div>
// //             </AnimatePresence>

// //             <div className="flex flex-wrap gap-2 mt-auto">
// //               {project.tech.map((t) => (
// //                 <span
// //                   key={t}
// //                   className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-wider border
// //                     ${isDarkMode ? "bg-white/5 border-white/10 text-white/60" : "bg-black/5 border-black/5 text-black/60"}`}
// //                 >
// //                   {t}
// //                 </span>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </motion.div>
// //     </motion.div>
// //   );
// // };

// // /* ---------------- Section ---------------- */
// // const Experience = () => {
// //   const { isDarkMode } = useTheme();
// //   const [active, setActive] = useState(null); // selected project

// //   const containerRef = useRef(null);
// //   const { scrollYProgress } = useScroll({
// //     target: containerRef,
// //     offset: ["start end", "end start"],
// //   });
// //   const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

// //   const totalScreens = projects.reduce((n, p) => n + p.screens.length, 0);

// //   return (
// //     <section
// //       id="experience"
// //       ref={containerRef}
// //       className={`relative py-32 px-6 transition-colors duration-1000 overflow-hidden ${isDarkMode ? "bg-[#0b0612]" : "bg-[#f8fafc]"}`}
// //     >
// //       {/* background dots */}
// //       <div className="absolute inset-0 pointer-events-none">
// //         <div
// //           className={`absolute top-0 left-0 w-full h-full opacity-10 ${isDarkMode ? "bg-[radial-gradient(#ae8fdb_1px,transparent_1px)]" : "bg-[radial-gradient(#467b6c_1px,transparent_1px)]"}`}
// //           style={{ backgroundSize: "40px 40px" }}
// //         />
// //       </div>

// //       <div className="max-w-6xl mx-auto relative z-10">
// //         {/* header */}
// //         <div className="mb-24 flex flex-col items-center md:items-start">
// //           <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
// //             <div className="flex items-center gap-4 mb-4">
// //               <span
// //                 className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border
// //                   ${isDarkMode ? "text-[#6fdcbf] border-[#6fdcbf]/30 bg-[#6fdcbf]/5" : "text-[#467b6c] border-[#467b6c]/30 bg-[#467b6c]/5"}`}
// //               >
// //                 1.0_Company_Tenure
// //               </span>
// //               <div className={`h-[1px] w-24 ${isDarkMode ? "bg-white/20" : "bg-black/10"}`} />
// //             </div>
// //             <h2 className={`text-6xl md:text-8xl font-black tracking-tighter ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}>
// //               Blockchain<span className={isDarkMode ? "text-[#ae8fdb]" : "text-[#56af96]"}>Dev.</span>
// //             </h2>
// //             <p className={`text-xl mt-4 font-mono opacity-50 ${isDarkMode ? "text-white" : "text-black"}`}>
// //               &gt; Frontend Developer | 2024 - Present
// //             </p>
// //           </motion.div>
// //         </div>

// //         {/* project rail */}
// //         <div className="relative">
// //           <div className="absolute left-[24px] md:left-[30px] top-0 bottom-0 w-[2px] bg-gray-500/10">
// //             <motion.div
// //               style={{ scaleY }}
// //               className={`w-full h-full origin-top rounded-full ${isDarkMode ? "bg-[#ae8fdb]" : "bg-[#467b6c]"}`}
// //             />
// //           </div>

// //           <div className="space-y-16">
// //             {projects.map((project, index) => (
// //               <motion.div
// //                 key={project.id}
// //                 initial={{ opacity: 0, x: -30 }}
// //                 whileInView={{ opacity: 1, x: 0 }}
// //                 viewport={{ once: true, margin: "-100px" }}
// //                 transition={{ duration: 0.8, delay: index * 0.1 }}
// //                 className="relative pl-16 md:pl-24"
// //               >
// //                 {/* node */}
// //                 <div className="absolute left-0 top-0 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center z-20">
// //                   <div
// //                     className={`absolute inset-0 rounded-2xl rotate-45 border-2 transition-transform duration-500
// //                       ${isDarkMode ? "bg-[#160d1d] border-[#ae8fdb]/50" : "bg-white border-[#467b6c]/50"}`}
// //                   />
// //                   <div className={`relative z-10 ${isDarkMode ? "text-[#6fdcbf]" : "text-[#467b6c]"}`}>{project.icon}</div>
// //                 </div>

// //                 {/* card (clickable) */}
// //                 <motion.div
// //                   role="button"
// //                   tabIndex={0}
// //                   aria-label={`Open ${project.title} screenshots`}
// //                   onClick={() => setActive(project)}
// //                   onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(project))}
// //                   whileHover={{ y: -6 }}
// //                   whileTap={{ scale: 0.985 }}
// //                   className={`relative overflow-hidden p-8 rounded-[2rem] border backdrop-blur-xl transition-colors duration-500 group max-w-3xl cursor-pointer outline-none
// //                     focus-visible:ring-2 ${isDarkMode ? "focus-visible:ring-[#ae8fdb]" : "focus-visible:ring-[#467b6c]"}
// //                     ${isDarkMode
// //                       ? "bg-white/5 border-white/5 hover:border-purple-500/40 shadow-2xl"
// //                       : "bg-white border-black/5 hover:border-teal-500/40 shadow-xl"}`}
// //                 >
// //                   <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
// //                     <h3 className={`text-2xl md:text-3xl font-black tracking-tight ${isDarkMode ? "text-white" : "text-gray-900"}`}>
// //                       {project.title}
// //                     </h3>
// //                     <span
// //                       className={`self-start font-mono text-[10px] font-bold px-3 py-1 rounded-lg border whitespace-nowrap
// //                         ${isDarkMode ? "border-purple-500/30 text-purple-400" : "border-teal-500/30 text-teal-700"}`}
// //                     >
// //                       {project.tag}
// //                     </span>
// //                   </div>

// //                   <p className={`text-lg leading-relaxed mb-6 opacity-70 ${isDarkMode ? "text-purple-100" : "text-gray-600"}`}>
// //                     {project.summary}
// //                   </p>

// //                   <div className="flex flex-wrap gap-2 mb-6">
// //                     {project.tech.map((t) => (
// //                       <span
// //                         key={t}
// //                         className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all
// //                           ${isDarkMode
// //                             ? "bg-white/5 border-white/10 text-white/50 group-hover:text-[#6fdcbf]"
// //                             : "bg-black/5 border-black/5 text-black/50 group-hover:text-[#467b6c]"}`}
// //                       >
// //                         {t}
// //                       </span>
// //                     ))}
// //                   </div>

// //                   {/* open-slider hint */}
// //                   <div className={`inline-flex items-center gap-2 text-sm font-bold ${isDarkMode ? "text-[#6fdcbf]" : "text-[#467b6c]"}`}>
// //                     <Images size={16} />
// //                     <span>View {project.screens.length} screens</span>
// //                     <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
// //                   </div>

// //                   {/* ghost number */}
// //                   <div
// //                     className={`absolute -bottom-4 right-0 text-9xl font-black opacity-[0.03] pointer-events-none ${isDarkMode ? "text-white" : "text-black"}`}
// //                   >
// //                     {index + 1}
// //                   </div>
// //                 </motion.div>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>

// //       {/* footer */}
// //       <div className={`max-w-6xl mx-auto mt-24 px-6 opacity-30 ${isDarkMode ? "text-white" : "text-black"}`}>
// //         <div className={`h-[1px] w-full mb-8 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />
// //         <div className="flex flex-col md:flex-row justify-between font-mono text-[10px] gap-4">
// //           <p>&gt; PROJECTS: {projects.length}</p>
// //           <p>&gt; SCREENS_DOCUMENTED: {totalScreens}</p>
// //           <p>&gt; REPOSITORY: GITHUB.COM/AVANITEJANI</p>
// //         </div>
// //       </div>

// //       {/* popup slider */}
// //       <AnimatePresence>
// //         {active && (
// //           <ProjectModal key={active.id} project={active} isDarkMode={isDarkMode} onClose={() => setActive(null)} />
// //         )}
// //       </AnimatePresence>
// //     </section>
// //   );
// // };

// // export default Experience;

// "use client";
// import React, { useRef, useState } from "react";
// import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
// import { ChevronRight, Images, ImageOff, Clock } from "lucide-react";
// import { useTheme } from "../../../../ThemeContext";
// import { projects } from "../../data/projects";
// import ProjectGallery from "./ProjectGallery";

// /* Card ke andar browser-window jaisa preview.
//    Lambi (full landing page) image ho to hover par upar se neeche apne aap scroll hoti hai. */
// const CoverPreview = ({ src, label, isDarkMode }) => {
//   const [failed, setFailed] = useState(false);
//   return (
//     <div
//       className={`rounded-xl overflow-hidden border shadow-lg transition-shadow duration-500 group-hover:shadow-2xl
//         ${isDarkMode ? "border-white/10 bg-[#0d0714]" : "border-black/10 bg-white"}`}
//     >
//       {/* fake browser bar */}
//       <div className={`flex items-center gap-1.5 px-3 py-2 ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}>
//         <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
//         <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
//         <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
//         <span className={`ml-2 flex-1 truncate rounded-md px-2 py-0.5 font-mono text-[9px] ${isDarkMode ? "bg-white/5 text-white/40" : "bg-black/5 text-black/40"}`}>
//           {label}
//         </span>
//       </div>
//       <div className="relative h-44 md:h-56 overflow-hidden">
//         {failed ? (
//           <div className={`w-full h-full flex flex-col items-center justify-center gap-2 font-mono text-[10px] ${isDarkMode ? "text-white/40" : "text-black/40"}`}>
//             <ImageOff size={24} />
//             <span>Stay Tuned</span>
//           </div>
//         ) : (
//           // eslint-disable-next-line @next/next/no-img-element
//           <img
//             src={src}
//             alt=""
//             loading="lazy"
//             draggable={false}
//             onError={() => setFailed(true)}
//             className="w-full h-full object-cover object-top transition-[object-position] duration-[7000ms] ease-in-out group-hover:object-bottom"
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// const Experience = () => {
//   const { isDarkMode } = useTheme();
//   const [active, setActive] = useState(null); // { project, index }

//   const containerRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start end", "end start"],
//   });
//   const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

//   const totalScreens = projects.reduce((n, p) => n + p.screens.length, 0);
//   const open = (project, index = 0) => setActive({ project, index });

//   return (
//     <section
//       id="experience"
//       ref={containerRef}
//       className={`relative py-32 px-6 transition-colors duration-1000 overflow-hidden ${isDarkMode ? "bg-[#0b0612]" : "bg-[#f8fafc]"}`}
//     >
//       {/* background dots */}
//       <div className="absolute inset-0 pointer-events-none">
//         <div
//           className={`absolute top-0 left-0 w-full h-full opacity-10 ${isDarkMode ? "bg-[radial-gradient(#ae8fdb_1px,transparent_1px)]" : "bg-[radial-gradient(#467b6c_1px,transparent_1px)]"}`}
//           style={{ backgroundSize: "40px 40px" }}
//         />
//       </div>

//       <div className="max-w-6xl mx-auto relative z-10">
//         {/* header */}
//         <div className="mb-24 flex flex-col items-center md:items-start">
//           <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
//             <div className="flex items-center gap-4 mb-4">
//               <span
//                 className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border
//                   ${isDarkMode ? "text-[#6fdcbf] border-[#6fdcbf]/30 bg-[#6fdcbf]/5" : "text-[#467b6c] border-[#467b6c]/30 bg-[#467b6c]/5"}`}
//               >
//                 1.0_Company_Tenure
//               </span>
//               <div className={`h-[1px] w-24 ${isDarkMode ? "bg-white/20" : "bg-black/10"}`} />
//             </div>
//             <h2 className={`text-6xl md:text-8xl font-black tracking-tighter ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}>
//               Blockchain<span className={isDarkMode ? "text-[#ae8fdb]" : "text-[#56af96]"}>Dev.</span>
//             </h2>
//             <p className={`text-xl mt-4 font-mono opacity-50 ${isDarkMode ? "text-white" : "text-black"}`}>
//               &gt; Frontend Developer | 2024 - Present
//             </p>
//           </motion.div>
//         </div>

//         {/* project rail */}
//         <div className="relative">
//           <div className="absolute left-[24px] md:left-[30px] top-0 bottom-0 w-[2px] bg-gray-500/10">
//             <motion.div
//               style={{ scaleY }}
//               className={`w-full h-full origin-top rounded-full ${isDarkMode ? "bg-[#ae8fdb]" : "bg-[#467b6c]"}`}
//             />
//           </div>

//           <div className="space-y-16">
//             {projects.map((project, index) => {
//               const Icon = project.icon;
//               const total = project.screens.length;
//               const cover = project.cover || project.screens[0]?.src;
//               return (
//                 <motion.div
//                   key={project.id}
//                   initial={{ opacity: 0, x: -30 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true, margin: "-100px" }}
//                   transition={{ duration: 0.8, delay: index * 0.1 }}
//                   className="relative pl-16 md:pl-24"
//                 >
//                   {/* node */}
//                   <div className="absolute left-0 top-0 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center z-20">
//                     <div
//                       className={`absolute inset-0 rounded-2xl rotate-45 border-2 transition-transform duration-500
//                         ${isDarkMode ? "bg-[#160d1d] border-[#ae8fdb]/50" : "bg-white border-[#467b6c]/50"}`}
//                     />
//                     <div className={`relative z-10 ${isDarkMode ? "text-[#6fdcbf]" : "text-[#467b6c]"}`}>
//                       <Icon size={20} />
//                     </div>
//                   </div>

//                   {/* card (click = popup slider) */}
//                   <motion.div
//                     role="button"
//                     tabIndex={0}
//                     aria-label={`Open ${project.title} screenshots`}
//                     onClick={() => open(project, 0)}
//                     onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open(project, 0))}
//                     whileHover={{ y: -6 }}
//                     whileTap={{ scale: 0.99 }}
//                     className={`relative overflow-hidden p-6 md:p-8 rounded-[2rem] border backdrop-blur-xl transition-colors duration-500 group max-w-5xl cursor-pointer outline-none
//                       focus-visible:ring-2 ${isDarkMode ? "focus-visible:ring-[#ae8fdb]" : "focus-visible:ring-[#467b6c]"}
//                       ${isDarkMode
//                         ? "bg-white/5 border-white/5 hover:border-purple-500/40 shadow-2xl"
//                         : "bg-white border-black/5 hover:border-teal-500/40 shadow-xl"}`}
//                   >
//                     <div className="relative z-10 flex flex-col-reverse md:flex-row gap-8 md:items-center">
//                       {/* text */}
//                       <div className="flex-1 min-w-0">
//                         <span
//                           className={`inline-block mb-3 font-mono text-[10px] font-bold px-3 py-1 rounded-lg border whitespace-nowrap
//                             ${isDarkMode ? "border-purple-500/30 text-purple-400" : "border-teal-500/30 text-teal-700"}`}
//                         >
//                           {project.tag}
//                         </span>
//                         <h3 className={`text-2xl md:text-3xl font-black tracking-tight mb-4 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
//                           {project.title}
//                         </h3>
//                         <p className={`text-base md:text-lg leading-relaxed mb-6 opacity-70 ${isDarkMode ? "text-purple-100" : "text-gray-600"}`}>
//                           {project.summary}
//                         </p>

//                         <div className="flex flex-wrap gap-2 mb-6">
//                           {project.tech.map((t) => (
//                             <span
//                               key={t}
//                               className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all
//                                 ${isDarkMode
//                                   ? "bg-white/5 border-white/10 text-white/50 group-hover:text-[#6fdcbf]"
//                                   : "bg-black/5 border-black/5 text-black/50 group-hover:text-[#467b6c]"}`}
//                             >
//                               {t}
//                             </span>
//                           ))}
//                         </div>

//                         <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
//                           <span className={`inline-flex items-center gap-2 text-sm font-bold ${isDarkMode ? "text-[#6fdcbf]" : "text-[#467b6c]"}`}>
//                             <Images size={16} />
//                             {total ? `View ${total} screens` : "Screenshots coming soon"}
//                             <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
//                           </span>
//                           {/* {!project.liveUrl && (
//                             <span className="inline-flex items-center gap-1.5 font-mono text-[11px] opacity-40">
//                               <Clock size={12} /> Live demo coming soon
//                             </span>
//                           )} */}
//                         </div>
//                       </div>

//                       {/* preview */}
//                       {cover && (
//                         <div className="md:w-[42%] shrink-0">
//                           <CoverPreview src={cover} label={`${project.id}.preview`} isDarkMode={isDarkMode} />
//                         </div>
//                       )}
//                     </div>

//                     {/* ghost number */}
//                     <div
//                       className={`absolute -bottom-4 right-0 text-9xl font-black opacity-[0.03] pointer-events-none ${isDarkMode ? "text-white" : "text-black"}`}
//                     >
//                       {index + 1}
//                     </div>
//                   </motion.div>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       {/* footer */}
//       <div className={`max-w-6xl mx-auto mt-24 px-6 opacity-30 ${isDarkMode ? "text-white" : "text-black"}`}>
//         <div className={`h-[1px] w-full mb-8 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />
//         <div className="flex flex-col md:flex-row justify-between font-mono text-[10px] gap-4">
//           <p>&gt; PROJECTS: {projects.length}</p>
//           <p>&gt; SCREENS_DOCUMENTED: {totalScreens}</p>
//           <p>&gt; REPOSITORY: GITHUB.COM/AVANITEJANI</p>
//         </div>
//       </div>

//       {/* popup slider (portal -> document.body, isliye Reveal/overflow se clip nahi hota) */}
//       <AnimatePresence>
//         {active && (
//           <ProjectGallery
//             key={active.project.id}
//             project={active.project}
//             startIndex={active.index}
//             isDarkMode={isDarkMode}
//             onClose={() => setActive(null)}
//           />
//         )}
//       </AnimatePresence>
//     </section>
//   );
// };

// export default Experience;


// "use client";
// import React, { useRef, useState } from "react";
// import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
// import { ChevronRight, Images, ImageOff } from "lucide-react";
// import { useTheme } from "../../../../ThemeContext";
// import { projects } from "../../data/projects";
// import ProjectGallery from "./ProjectGallery";

// /* Card ke andar browser-window jaisa preview.
//    Desktop par hover karne se lambi image upar se neeche scroll hoti hai. */
// const CoverPreview = ({ src, label, isDarkMode }) => {
//   const [failed, setFailed] = useState(false);
//   return (
//     <div
//       className={`w-full rounded-xl overflow-hidden border shadow-lg transition-shadow duration-500 group-hover:shadow-2xl
//         ${isDarkMode ? "border-white/10 bg-[#0d0714]" : "border-black/10 bg-white"}`}
//     >
//       {/* fake browser bar */}
//       <div className={`flex items-center gap-1.5 px-3 py-2 ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}>
//         <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
//         <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
//         <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
//         <span className={`ml-2 flex-1 min-w-0 truncate rounded-md px-2 py-0.5 font-mono text-[9px] ${isDarkMode ? "bg-white/5 text-white/40" : "bg-black/5 text-black/40"}`}>
//           {label}
//         </span>
//       </div>
//       <div className="relative h-40 sm:h-52 lg:h-56 overflow-hidden">
//         {failed ? (
//           <div className={`w-full h-full flex flex-col items-center justify-center gap-2 font-mono text-[10px] ${isDarkMode ? "text-white/40" : "text-black/40"}`}>
//             <ImageOff size={24} />
//             <span>Stay Tuned</span>
//           </div>
//         ) : (
//           // eslint-disable-next-line @next/next/no-img-element
//           <img
//             src={src}
//             alt=""
//             loading="lazy"
//             draggable={false}
//             onError={() => setFailed(true)}
//             className="w-full h-full object-cover object-top transition-[object-position] duration-[7000ms] ease-in-out lg:group-hover:object-bottom"
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// const Experience = () => {
//   const { isDarkMode } = useTheme();
//   const [active, setActive] = useState(null); // { project, index }

//   const containerRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start end", "end start"],
//   });
//   const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

//   const totalScreens = projects.reduce((n, p) => n + p.screens.length, 0);
//   const open = (project, index = 0) => setActive({ project, index });

//   return (
//     <section
//       id="experience"
//       ref={containerRef}
//       className={`relative py-20 md:py-32 px-4 sm:px-6 transition-colors duration-1000 overflow-hidden ${isDarkMode ? "bg-[#0b0612]" : "bg-[#f8fafc]"}`}
//     >
//       {/* background dots */}
//       <div className="absolute inset-0 pointer-events-none">
//         <div
//           className={`absolute top-0 left-0 w-full h-full opacity-10 ${isDarkMode ? "bg-[radial-gradient(#ae8fdb_1px,transparent_1px)]" : "bg-[radial-gradient(#467b6c_1px,transparent_1px)]"}`}
//           style={{ backgroundSize: "40px 40px" }}
//         />
//       </div>

//       <div className="max-w-6xl mx-auto relative z-10">
//         {/* header */}
//         <div className="mb-14 md:mb-24 flex flex-col items-start">
//           <motion.div
//             className="w-full"
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//           >
//             <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4">
//               <span
//                 className={`px-3 md:px-4 py-1 rounded-full text-[9px] md:text-[10px] font-black tracking-widest uppercase border
//                   ${isDarkMode ? "text-[#6fdcbf] border-[#6fdcbf]/30 bg-[#6fdcbf]/5" : "text-[#467b6c] border-[#467b6c]/30 bg-[#467b6c]/5"}`}
//               >
//                 1.0_Company_Tenure
//               </span>
//               <div className={`h-[1px] w-12 sm:w-24 ${isDarkMode ? "bg-white/20" : "bg-black/10"}`} />
//             </div>
//             <h2 className={`text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.05] break-words ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}>
//               Blockchain<span className={isDarkMode ? "text-[#ae8fdb]" : "text-[#56af96]"}>Dev.</span>
//             </h2>
//             <p className={`text-sm sm:text-lg md:text-xl mt-3 md:mt-4 font-mono opacity-50 ${isDarkMode ? "text-white" : "text-black"}`}>
//               &gt; Frontend Developer | 2024 - Present
//             </p>
//           </motion.div>
//         </div>

//         {/* project rail */}
//         <div className="relative">
//           <div className="absolute left-[19px] md:left-[31px] top-0 bottom-0 w-[2px] bg-gray-500/10">
//             <motion.div
//               style={{ scaleY }}
//               className={`w-full h-full origin-top rounded-full ${isDarkMode ? "bg-[#ae8fdb]" : "bg-[#467b6c]"}`}
//             />
//           </div>

//           <div className="space-y-10 md:space-y-16">
//             {projects.map((project, index) => {
//               const Icon = project.icon;
//               const total = project.screens.length;
//               const cover = project.cover || project.screens[0]?.src;
//               return (
//                 <motion.div
//                   key={project.id}
//                   initial={{ opacity: 0, x: -20 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true, margin: "-60px" }}
//                   transition={{ duration: 0.7, delay: index * 0.08 }}
//                   className="relative pl-12 sm:pl-16 md:pl-24"
//                 >
//                   {/* node */}
//                   <div className="absolute left-0 top-0 w-10 h-10 md:w-16 md:h-16 flex items-center justify-center z-20">
//                     <div
//                       className={`absolute inset-0 rounded-xl md:rounded-2xl rotate-45 border-2 transition-transform duration-500
//                         ${isDarkMode ? "bg-[#160d1d] border-[#ae8fdb]/50" : "bg-white border-[#467b6c]/50"}`}
//                     />
//                     <div className={`relative z-10 ${isDarkMode ? "text-[#6fdcbf]" : "text-[#467b6c]"}`}>
//                       <Icon className="w-[18px] h-[18px] md:w-5 md:h-5" />
//                     </div>
//                   </div>

//                   {/* card (click = popup slider) */}
//                   <motion.div
//                     role="button"
//                     tabIndex={0}
//                     aria-label={`Open ${project.title} screenshots`}
//                     onClick={() => open(project, 0)}
//                     onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open(project, 0))}
//                     whileHover={{ y: -6 }}
//                     whileTap={{ scale: 0.99 }}
//                     className={`relative overflow-hidden p-4 sm:p-6 md:p-8 rounded-2xl md:rounded-[2rem] border backdrop-blur-xl transition-colors duration-500 group max-w-5xl cursor-pointer outline-none
//                       [-webkit-tap-highlight-color:transparent]
//                       focus-visible:ring-2 ${isDarkMode ? "focus-visible:ring-[#ae8fdb]" : "focus-visible:ring-[#467b6c]"}
//                       ${isDarkMode
//                         ? "bg-white/5 border-white/5 hover:border-purple-500/40 shadow-2xl"
//                         : "bg-white border-black/5 hover:border-teal-500/40 shadow-xl"}`}
//                   >
//                     {/* mobile/tablet: preview upar, text neeche. Desktop (lg): text left, preview right */}
//                     <div className="relative z-10 flex flex-col-reverse lg:flex-row gap-5 lg:gap-8 lg:items-center">
//                       {/* text */}
//                       <div className="flex-1 min-w-0">
//                         <span
//                           className={`inline-block mb-3 font-mono text-[10px] font-bold px-3 py-1 rounded-lg border
//                             ${isDarkMode ? "border-purple-500/30 text-purple-400" : "border-teal-500/30 text-teal-700"}`}
//                         >
//                           {project.tag}
//                         </span>
//                         <h3 className={`text-xl sm:text-2xl md:text-3xl font-black tracking-tight mb-3 md:mb-4 break-words ${isDarkMode ? "text-white" : "text-gray-900"}`}>
//                           {project.title}
//                         </h3>
//                         <p className={`text-sm sm:text-base md:text-lg leading-relaxed mb-5 md:mb-6 opacity-70 ${isDarkMode ? "text-purple-100" : "text-gray-600"}`}>
//                           {project.summary}
//                         </p>

//                         <div className="flex flex-wrap gap-1.5 md:gap-2 mb-5 md:mb-6">
//                           {project.tech.map((t) => (
//                             <span
//                               key={t}
//                               className={`px-2.5 md:px-3 py-1 md:py-1.5 rounded-lg md:rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-wider md:tracking-widest border transition-all
//                                 ${isDarkMode
//                                   ? "bg-white/5 border-white/10 text-white/50 group-hover:text-[#6fdcbf]"
//                                   : "bg-black/5 border-black/5 text-black/50 group-hover:text-[#467b6c]"}`}
//                             >
//                               {t}
//                             </span>
//                           ))}
//                         </div>

//                         <span className={`inline-flex items-center gap-2 text-sm font-bold ${isDarkMode ? "text-[#6fdcbf]" : "text-[#467b6c]"}`}>
//                           <Images size={16} />
//                           {total ? `View ${total} screens` : "Screenshots coming soon"}
//                           <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
//                         </span>
//                       </div>

//                       {/* preview */}
//                       {cover && (
//                         <div className="w-full lg:w-[42%] shrink-0">
//                           <CoverPreview src={cover} label={`${project.id}.preview`} isDarkMode={isDarkMode} />
//                         </div>
//                       )}
//                     </div>

//                     {/* ghost number */}
//                     <div
//                       className={`absolute -bottom-3 right-1 text-7xl md:text-9xl font-black opacity-[0.03] pointer-events-none ${isDarkMode ? "text-white" : "text-black"}`}
//                     >
//                       {index + 1}
//                     </div>
//                   </motion.div>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       {/* footer */}
//       <div className={`max-w-6xl mx-auto mt-16 md:mt-24 px-2 md:px-6 opacity-30 ${isDarkMode ? "text-white" : "text-black"}`}>
//         <div className={`h-[1px] w-full mb-6 md:mb-8 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />
//         <div className="flex flex-col md:flex-row justify-between font-mono text-[10px] gap-2 md:gap-4 break-all">
//           <p>&gt; PROJECTS: {projects.length}</p>
//           <p>&gt; SCREENS_DOCUMENTED: {totalScreens}</p>
//           {/* <p>&gt; REPOSITORY: GITHUB.COM/AVANITEJANI</p> */}
//         </div>
//       </div>

//       {/* popup slider (portal -> document.body) */}
//       <AnimatePresence>
//         {active && (
//           <ProjectGallery
//             key={active.project.id}
//             project={active.project}
//             startIndex={active.index}
//             isDarkMode={isDarkMode}
//             onClose={() => setActive(null)}
//           />
//         )}
//       </AnimatePresence>
//     </section>
//   );
// };

// export default Experience;





"use client";
import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ChevronRight, Images, ImageOff } from "lucide-react";
import { useTheme } from "../../../../ThemeContext";
import { projects } from "../../data/projects";
import ProjectGallery from "./ProjectGallery";

/* Card ke andar browser-window jaisa preview.
   Desktop par hover karne se lambi image upar se neeche scroll hoti hai. */
const CoverPreview = ({ src, label, isDarkMode }) => {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`w-full rounded-xl overflow-hidden border shadow-lg transition-shadow duration-500 group-hover:shadow-2xl
        ${isDarkMode ? "border-white/10 bg-[#0d0714]" : "border-black/10 bg-white"}`}
    >
      {/* fake browser bar */}
      <div className={`flex items-center gap-1.5 px-3 py-2 ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}>
        <span className="w-2 h-2 shrink-0 rounded-full bg-[#ff5f56]" />
        <span className="w-2 h-2 shrink-0 rounded-full bg-[#ffbd2e]" />
        <span className="w-2 h-2 shrink-0 rounded-full bg-[#27c93f]" />
        <span className={`ml-2 flex-1 min-w-0 truncate rounded-md px-2 py-0.5 font-mono text-[10px] ${isDarkMode ? "bg-white/5 text-white/50" : "bg-black/5 text-black/50"}`}>
          {label}
        </span>
      </div>
      {/* height grows with the screen: phone -> big phone -> tablet -> laptop */}
      <div className="relative h-44 min-[480px]:h-52 sm:h-60 md:h-72 lg:h-56 xl:h-64 overflow-hidden">
        {failed ? (
          <div className={`w-full h-full px-4 text-center flex flex-col items-center justify-center gap-2 font-mono text-[10px] ${isDarkMode ? "text-white/50" : "text-black/50"}`}>
            <ImageOff size={24} />
            <span>Stay Tuned</span>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-top transition-[object-position] duration-[7000ms] ease-in-out lg:group-hover:object-bottom"
          />
        )}
      </div>
    </div>
  );
};

const Experience = () => {
  const { isDarkMode } = useTheme();
  const [active, setActive] = useState(null); // { project, index }

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const totalScreens = projects.reduce((n, p) => n + p.screens.length, 0);
  const open = (project, index = 0) => setActive({ project, index });

  return (
    <section
      id="experience"
      ref={containerRef}
      // pb-32 on phones keeps the footer clear of the fixed bottom nav
      className={`relative pt-20 pb-32 md:py-32 px-3 min-[400px]:px-4 sm:px-6 transition-colors duration-1000 overflow-hidden ${isDarkMode ? "bg-[#0b0612]" : "bg-[#f8fafc]"}`}
    >
      {/* background dots */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className={`absolute top-0 left-0 w-full h-full opacity-10 ${isDarkMode ? "bg-[radial-gradient(#ae8fdb_1px,transparent_1px)]" : "bg-[radial-gradient(#467b6c_1px,transparent_1px)]"}`}
          style={{ backgroundSize: "40px 40px" }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* header */}
        <div className="mb-12 md:mb-24 flex flex-col items-start">
          <motion.div
            className="w-full"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4">
              <span
                className={`px-3 md:px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border
                  ${isDarkMode ? "text-[#6fdcbf] border-[#6fdcbf]/30 bg-[#6fdcbf]/5" : "text-[#467b6c] border-[#467b6c]/30 bg-[#467b6c]/5"}`}
              >
                1.0_Company_Tenure
              </span>
              <div className={`h-[1px] w-12 sm:w-24 ${isDarkMode ? "bg-white/20" : "bg-black/10"}`} />
            </div>
            {/* font steps down on small phones so "BlockchainDev." never breaks mid-word */}
            <h2 className={`text-[1.75rem] min-[360px]:text-[2rem] min-[420px]:text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.05] break-words ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}>
              Blockchain<span className={isDarkMode ? "text-[#ae8fdb]" : "text-[#56af96]"}>Dev.</span>
            </h2>
            <p className={`text-xs min-[400px]:text-sm sm:text-lg md:text-xl mt-3 md:mt-4 font-mono opacity-60 break-words ${isDarkMode ? "text-white" : "text-black"}`}>
              &gt; Frontend Developer | 2024 - Present
            </p>
          </motion.div>
        </div>

        {/* project rail */}
        <div className="relative">
          <div className="absolute left-[19px] md:left-[31px] top-0 bottom-0 w-[2px] bg-gray-500/10">
            <motion.div
              style={{ scaleY }}
              className={`w-full h-full origin-top rounded-full ${isDarkMode ? "bg-[#ae8fdb]" : "bg-[#467b6c]"}`}
            />
          </div>

          <div className="space-y-8 sm:space-y-10 md:space-y-16">
            {projects.map((project, index) => {
              const Icon = project.icon;
              const total = project.screens.length;
              const cover = project.cover || project.screens[0]?.src;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: index * 0.08 }}
                  className="relative pl-12 sm:pl-16 md:pl-24"
                >
                  {/* node */}
                  <div className="absolute left-0 top-0 w-10 h-10 md:w-16 md:h-16 flex items-center justify-center z-20">
                    <div
                      className={`absolute inset-0 rounded-xl md:rounded-2xl rotate-45 border-2 transition-transform duration-500
                        ${isDarkMode ? "bg-[#160d1d] border-[#ae8fdb]/50" : "bg-white border-[#467b6c]/50"}`}
                    />
                    <div className={`relative z-10 ${isDarkMode ? "text-[#6fdcbf]" : "text-[#467b6c]"}`}>
                      <Icon className="w-[18px] h-[18px] md:w-5 md:h-5" />
                    </div>
                  </div>

                  {/* card (click = popup slider) */}
                  <motion.div
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${project.title} screenshots`}
                    onClick={() => open(project, 0)}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open(project, 0))}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.99 }}
                    className={`relative overflow-hidden p-4 min-[400px]:p-5 sm:p-6 md:p-8 rounded-2xl md:rounded-[2rem] border md:backdrop-blur-xl transition-colors duration-500 group max-w-5xl cursor-pointer outline-none
                      [-webkit-tap-highlight-color:transparent]
                      focus-visible:ring-2 ${isDarkMode ? "focus-visible:ring-[#ae8fdb]" : "focus-visible:ring-[#467b6c]"}
                      ${isDarkMode
                        ? "bg-white/5 border-white/5 hover:border-purple-500/40 shadow-2xl"
                        : "bg-white border-black/5 hover:border-teal-500/40 shadow-[0_10px_40px_-12px_rgba(70,123,108,0.28)]"}`}
                  >
                    {/* phone + tablet: preview on top, text below. Laptop (lg): text left, preview right */}
                    <div className="relative z-10 flex flex-col-reverse lg:flex-row gap-5 md:gap-6 lg:gap-8 lg:items-center">
                      {/* text */}
                      <div className="flex-1 min-w-0">
                        <span
                          className={`inline-block mb-3 font-mono text-[10px] font-bold px-3 py-1 rounded-lg border
                            ${isDarkMode ? "border-purple-500/30 text-purple-400" : "border-teal-500/40 text-teal-700"}`}
                        >
                          {project.tag}
                        </span>
                        <h3 className={`text-xl sm:text-2xl md:text-3xl font-black tracking-tight mb-3 md:mb-4 break-words ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                          {project.title}
                        </h3>
                        <p className={`text-sm sm:text-base md:text-lg leading-relaxed mb-5 md:mb-6 break-words ${isDarkMode ? "text-purple-100/80" : "text-gray-700"}`}>
                          {project.summary}
                        </p>

                        <div className="flex flex-wrap gap-1.5 md:gap-2 mb-5 md:mb-6">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className={`px-2.5 md:px-3 py-1 md:py-1.5 rounded-lg md:rounded-xl text-[10px] font-black uppercase tracking-wider md:tracking-widest border transition-all
                                ${isDarkMode
                                  ? "bg-white/5 border-white/10 text-white/60 group-hover:text-[#6fdcbf]"
                                  : "bg-black/5 border-black/5 text-black/60 group-hover:text-[#467b6c]"}`}
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <span className={`inline-flex items-center gap-2 text-sm font-bold ${isDarkMode ? "text-[#6fdcbf]" : "text-[#467b6c]"}`}>
                          <Images size={16} className="shrink-0" />
                          {total ? `View ${total} screens` : "Screenshots coming soon"}
                          <ChevronRight size={16} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
                        </span>
                      </div>

                      {/* preview */}
                      {cover && (
                        <div className="w-full lg:w-[42%] shrink-0">
                          <CoverPreview src={cover} label={`${project.id}.preview`} isDarkMode={isDarkMode} />
                        </div>
                      )}
                    </div>

                    {/* ghost number */}
                    <div
                      className={`absolute -bottom-3 right-1 text-7xl md:text-9xl font-black opacity-[0.04] pointer-events-none ${isDarkMode ? "text-white" : "text-black"}`}
                    >
                      {index + 1}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* footer */}
      <div className={`max-w-6xl mx-auto mt-14 md:mt-24 px-2 md:px-6 opacity-50 ${isDarkMode ? "text-white" : "text-black"}`}>
        <div className={`h-[1px] w-full mb-6 md:mb-8 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />
        <div className="flex flex-col md:flex-row justify-between font-mono text-[10px] gap-2 md:gap-4 break-words">
          <p>&gt; PROJECTS: {projects.length}</p>
          <p>&gt; SCREENS_DOCUMENTED: {totalScreens}</p>
          {/* <p>&gt; REPOSITORY: GITHUB.COM/AVANITEJANI</p> */}
        </div>
      </div>

      {/* popup slider (portal -> document.body) */}
      <AnimatePresence>
        {active && (
          <ProjectGallery
            key={active.project.id}
            project={active.project}
            startIndex={active.index}
            isDarkMode={isDarkMode}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;