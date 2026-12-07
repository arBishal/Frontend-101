import type { Metadata } from "next";
import {
  Atkinson_Hyperlegible_Next,
  Atkinson_Hyperlegible_Mono,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import ThemeProvider from "@/app/components/ThemeProvider";
import ThemeToggleFloat from "@/app/components/ThemeToggleFloat";
import { cn } from "@/app/lib/cn";
import { BASE_URL } from "@/app/lib/site";
import "./globals.css";

// Atkinson Hyperlegible Next is the Braille Institute's legibility-optimized
// face; it carries both UI and long-form reading across the site. Variable,
// so full weights. Atkinson Hyperlegible Mono covers code and data.
const atkinsonSans = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin"],
});

const atkinsonMono = Atkinson_Hyperlegible_Mono({
  variable: "--font-atkinson-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Frontend 101",
  description:
    "Interactive, visual explanations of core frontend concepts for new developers.",
  openGraph: {
    title: "Frontend 101",
    description:
      "Interactive, visual explanations of core frontend concepts for new developers.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Frontend 101",
    description:
      "Interactive, visual explanations of core frontend concepts for new developers.",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('theme');var d=s==='dark'||((!s||s==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark')}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        atkinsonSans.variable,
        atkinsonMono.variable,
        "h-full antialiased",
      )}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:bg-surface focus:text-strong focus:border-default focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:border focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <ThemeProvider>
          {children}
          <ThemeToggleFloat />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
