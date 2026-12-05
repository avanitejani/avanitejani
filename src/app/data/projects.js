import { Activity, Cpu, Layout, HeartPulse, ScanLine } from "lucide-react";

/* =====================================================================
   SCREENSHOTS KAISE ADD KARNE HAI (20+ screenshots ke liye bhi)
   ---------------------------------------------------------------------
   1. Images yahan rakho:   public/projects/<folder>/
        public/projects/medical/01-login.webp
        public/projects/medical/02-dashboard.webp ...
   2. Neeche us project ke `screens` me file ka naam likho:

        shots("medical", [
          "01-login.webp",                                   // sirf file ka naam -> title file name se ban jayega
          ["02-dashboard.webp", "Dashboard", "Short detail"], // [file, title, detail]
          ["03-patients.webp", "Patients", "Detail", "Tables"], // 4th = group (filter chips ban jate hain)
        ])

      Ya bas count likho (01.webp, 02.webp ... N.webp):   shots("medical", 24)

   3. Image na mile to page crash nahi hota, placeholder dikhta hai.
   ===================================================================== */

const titleFromFile = (file) =>
    file
        .replace(/\.[^.]+$/, "") // extension hatao
        .replace(/^\d+[-_. ]*/, "") // shuru ke number hatao
        .replace(/[-_]+/g, " ")
        .trim()
        .replace(/\b\w/g, (c) => c.toUpperCase());

const isVideo = (f) => /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(f);
const toSrc = (folder, f) => (/^https?:\/\//i.test(f) ? f : `/projects/${folder}/${f}`);
export const shots = (folder, items, opts = {}) => {
    // purana tareeka: shots("medical", 24, "png") bhi chalta hai
    const o = typeof opts === "string" ? { ext: opts } : opts;
    const { prefix = "", ext = "webp", pad = 2, captions = {} } = o;

    // 1) sirf count: prefix + number + ext  ->  nw1.png, nw2.png ...
    if (typeof items === "number") {
        return Array.from({ length: items }, (_, i) => {
            const n = i + 1;
            const [title, desc = "", group = ""] = captions[n] || [];
            return {
                src: `/projects/${folder}/${prefix}${String(n).padStart(pad, "0")}.${ext}`,
                title: title || `Screen ${n}`,
                desc,
                group,
            };
        });
    }

    // 2) apni list: "file" ya ["file", "title", "detail", "group"]
    // return items.map((it, i) => {
    //     const [file, title, desc = "", group = ""] = Array.isArray(it) ? it : [it];
    //     return {
    //         src: `/projects/${folder}/${file}`,
    //         title: title || titleFromFile(file) || `Screen ${i + 1}`,
    //         desc,
    //         group,
    //     };
    // });

    return items.map((it, i) => {
        // [file, title, detail, group, poster]  (poster sirf video ke liye, optional)
        const [file, title, desc = "", group = "", poster = ""] = Array.isArray(it) ? it : [it];
        return {
            src: toSrc(folder, file),
            type: isVideo(file) ? "video" : "image",
            poster: poster ? toSrc(folder, poster) : "",
            title: title || titleFromFile(file) || `Screen ${i + 1}`,
            desc,
            group,
        };
    });
};

export const projects = [
    {
        id: "nutrition",
        title: "Nutrition & Wellness",
        tag: "Health App",
        icon: HeartPulse,
        summary:
            "A complete nutrition and wellness platform: multilingual landing page, step-by-step sign up, personal dashboard, AI-powered recipes and wellness adviser, medication tracking and consultant booking.",
        tech: ["Next.js", "Tailwind CSS", "i18n", "AI Integration", "REST API"],
        liveUrl: "",
        screens: shots("nw", [
            // ---------- Landing ----------
            ["nw1.png", "Landing Page",
                "Full landing page: hero, services, health journey, departments with opening hours, health tips slider, blog and footer.",
                "Landing"],
            ["nw2.png", "Multi-language Support",
                "Language switcher with English, Vietnamese, Spanish, Chinese, Japanese and Korean. The whole page translates instantly.",
                "Landing"],

            // ---------- Auth ----------
            ["nw3.png", "Login",
                "Clean login with language selector, show/hide password and demo credentials.",
                "Auth"],
            ["nw4.png", "Sign Up (5 Steps)",
                "Step-by-step registration with a progress bar: account details, physical stats, lifestyle and goals, health history and current medications.",
                "Auth"],
            ["nw5.png", "Forgot Password",
                "Request a password reset link by email.",
                "Auth"],

            // ---------- Dashboard ----------
            ["nw6.png", "Dashboard",
                "Personal dashboard: weekly steps, today's schedule, daily log for steps, water and sleep, exercises, mood tracker and BMI calculator.",
                "Dashboard"],
            ["nw7.png", "To-Do List",
                "Daily to-do list with a 6-month history calendar, streak, completion rate and filters for exercises, medications, appointments and activity.",
                "Dashboard"],

            // ---------- Recipes ----------
            ["nw8.png", "AI Generated Recipes",
                "Cookbook of AI-generated recipes managed from the admin side, with search, meal filters, calories, ratings and save.",
                "Recipes"],
            ["nw9.png", "Recipe Details, Rating & Reviews",
                "Full cooking steps with star rating and reviews. Users can also like and comment on recipes.",
                "Recipes"],
            ["nw10.png", "Create & Edit Recipes",
                "Users can add and edit their own recipes: photo, type, prep time, calories, ingredients and cooking steps.",
                "Recipes"],

            // ---------- Consultation / AI / Health ----------
            ["nw11.png", "Find a Consultant",
                "Browse dietitians, physiotherapists, psychologists and more with ratings, experience, availability and one-click booking.",
                "Consultation"],
            ["nw12.png", "Wellness Adviser",
                "Personalised meal, drink, supplement and exercise advice with foods to avoid and ideal timing, based on the user's health profile.",
                "AI Adviser"],
            ["nw13.png", "Medications Module",
                "Add, edit and delete medications with dose, duration and schedule, plus a conditions list and daily doses-taken tracker.",
                "Health Records"],
        ]),
    },
    {
        id: "medical",
        title: "Medical & Invoice Management System",
        tag: "Healthcare Portal",
        icon: Activity,
        summary:
            "Full-scale medical portal for patient records, appointments and invoice tracking with high-performance data tables.",
        tech: ["Next.js", "Ant Design", "Data Tables", "API Integration"],
        liveUrl: "",
        // screens: shots("md", [
        //     ["01-patients.webp", "Patient Records", "Searchable, filterable table with server-side pagination.", "Patients"],
        //     ["02-invoice.webp", "Invoice Tracking", "Create, status-track and export invoices.", "Billing"],
        //     ["03-appointments.webp", "Appointments", "Doctor-wise schedule and status.", "Patients"],
        // ]),
        screens: shots("medical", [
            // ---------- Landing ----------
            ["md1.png", "MEDENDx Landing Page",
                "AI-powered medical and dental management software landing page: hero, practice management, solutions slider, appointment booking, services and latest articles.",
                "Landing"],
            ["md2.png", "Connected Platforms (Login Menu)",
                "One MEDENDx website connects four separate web apps: AI, Dental, HRMS and HMS. The Login menu takes each user to the right portal.",
                "Landing"],
        ]),

    },
    {
        id: "ai-chat",
        title: "AI Conversational Interfaces",
        tag: "AI / Real-time",
        icon: Cpu,
        summary:
            "Real-time chatbot UIs with streaming responses and message actions, tuned for very low frontend latency.",
        tech: ["Framer Motion", "Socket.io", "GSAP", "AI-UX"],
        liveUrl: "",
        screens: shots("ai-chat", [
            ["01-chat.webp", "Chat Window", "Streaming responses with typing state."],
            ["02-actions.webp", "Message Actions", "Copy, regenerate and feedback on each reply."],
        ]),
    },
    {
        id: "dicom",
        title: "DICOM Viewer",
        tag: "Medical Imaging",
        icon: ScanLine,
        summary:
            "Browser-based DICOM imaging viewer with zoom, pan, window/level and multi-series support.",
        tech: ["DICOM.js", "Cornerstone", "React", "Canvas"],
        liveUrl: "",
        // screens: shots("dicom", [
        //     ["01-viewer.webp", "Main Viewer", "Scan view with zoom, pan and window/level tools."],
        //     ["02-series.webp", "Series Panel", "Switch between studies and series."],
        // ]),

        screens: shots("dicom", [
            ["dicom1.png", "Login Page",
                "Secure sign-in for the DICOM viewer with username, password and show/hide password.",
                "Auth"],
            ["Medendx-DCM.webm", "Workflow Demo (Video)",
                "Live walkthrough: create, view, update and delete studies, analyse X-rays and add notes.",
                "Demo", "dicom2-poster.png"],
        ]),
    },
    {
        id: "landing",
        title: "Landing Page UI",
        tag: "Marketing / UI",
        icon: Layout,
        summary:
            "Responsive, animated landing pages with reusable sections, design tokens and smooth scroll interactions.",
        tech: ["Next", "Tailwind CSS", "Framer Motion", "TypeScript"],
        liveUrl: "",
        // screens: shots("landing", [
        //     ["01-full-page.webp", "Full Landing Page", "Complete page, scroll to see every section.", "Full page"],
        //     ["02-hero.webp", "Hero Section", "Animated hero with primary call-to-action.", "Sections"],
        //     ["03-features.webp", "Features", "Responsive feature grid.", "Sections"],
        // ]),
        screens: shots("landing", [
            ["landing1.png", "Miklynch", "Your Smiles Is Our Priority!"],
            // ["02-actions.webp", "Message Actions", "Copy, regenerate and feedback on each reply."],
        ]),
    },
];