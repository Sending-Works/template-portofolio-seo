import "@/styles/globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import BottomControls from "@/components/bottom-controls/BottomControls";
import LoadingScreen from "@/components/loading/LoadingScreen";
import Footer from "@/components/shared/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Template Next.js",
  description: "Generated project with Vibe Coding",
};

const bootScript = `
(function() {
  try {
     var saved = localStorage.getItem('theme');
     var isDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
     var root = document.documentElement;
     if (isDark) root.classList.add('dark'); else root.classList.remove('dark');
  } catch (e) {}
  try {
     document.documentElement.setAttribute('data-loading', '1');
  } catch (e) {}
})();
`;

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100`}
      >
        <LoadingScreen />
        <main className="min-h-dvh" style={{ paddingBottom: "calc(var(--bottom-nav-size, 44px) + 3.25rem)" }}>
          {children}
        </main>

        {/* Sentinel agar BottomControls berhenti sebelum footer */}
        <div id="footer-sentinel" data-footer-sentinel aria-hidden="true" className="h-px w-full" />

        <BottomControls />
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;