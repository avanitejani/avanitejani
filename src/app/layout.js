// import { Inter } from "next/font/google";
// import "./globals.css";
// import { SidebarProvider } from "./data/SidebarProvider";
// import { ThemeProvider } from "../../ThemeContext";
// // import CursorEffects from "./Components/Effects/CursorEffects";
// // import ScrollProgress from "./Components/Effects/ScrollProgress";
// import CursorEffects from "./Components/Pages/Effects/CursorEffects1";
// import ScrollProgress from "./Components/Pages/Effects/ScrollProgress1";
// import ScrollTopButton from "./Components/Effects/ScrollTopButton";
// import CustomCursor from "./Components/Effects/CustomCursor";
// const inter = Inter({ subsets: ["latin"] });

// export const metadata = {
//   title: "Avani Tejani",
//   description: "avani tejani",
//   // icons: {
//   //   icon: "/img/avanitejani.png", // Ensure path is correct
//   //   shortcut: "/img/avanitejani.png",
//   //   apple: "/img/avanitejani.png", // Optional
//   // },
//   // colorScheme: "light",
// };


// export const viewport = {
//   colorScheme: "light dark",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en" style={{ scrollbarWidth: 'none' }}>
//       <head>
//         {/* <link rel="icon" href="/Common/favocoin.ico" /> */}
//         <link rel="icon" href="/img/a.ico" />
//         {/* <meta name="color-scheme" content="light only" /> */}
        
//       </head>

//       <body>

//         <ThemeProvider>
//           <CursorEffects />
//           <ScrollProgress />
//         <SidebarProvider>
//           {children}
//           </SidebarProvider>
//         </ThemeProvider>
      
//       </body>
//     </html>
//   );
// }


import { Inter } from "next/font/google";
import "./globals.css";
import { SidebarProvider } from "./data/SidebarProvider";
import CursorEffects from "./Components/Pages/Effects/CursorEffects";
import ScrollProgress from "./Components/Pages/Effects/ScrollProgress";
import ScrollTopButton from "./Components/Pages/Effects/ScrollTopButton";
import CustomCursor from "./Components/Pages/Effects/CustomCursor";
import { ThemeProvider } from "../../ThemeContext";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Avani Tejani",
  description: "avani tejani",
};

export const viewport = {
  colorScheme: "light dark",
};


export default function RootLayout({ children }) {
  return (
    // <html lang="en" style={{ scrollbarWidth: 'none' }}>
      <html lang="en" style={{ scrollbarWidth: "none", colorScheme: "light dark" }}>
      <head>
        <link rel="icon" href="/img/a.ico" />
        <meta name="color-scheme" content="light dark" />
        <meta name="darkreader-lock" />
      </head>

      <body>
        <ThemeProvider>
          <CursorEffects />
          <ScrollProgress />
          <ScrollTopButton />
          <CustomCursor />
          <SidebarProvider>
            {children}
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}