import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PortfolioBuddy } from "@/components/chat/PortfolioBuddy";
import { portfolioData } from "@/data/portfolioData";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const pageTitle = `${portfolioData.name} | ${portfolioData.title}`;
const description =
  "Full-stack software engineer building products with Node.js, NestJS, React and Python: real-time systems, event-driven services, and LLM features with RAG.";

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.siteUrl),
  title: pageTitle,
  description,
  applicationName: portfolioData.name,
  authors: [{ name: portfolioData.name, url: portfolioData.siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    title: pageTitle,
    description,
    url: "/",
    siteName: portfolioData.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0c10" },
    { media: "(prefers-color-scheme: light)", color: "#f4f7f6" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${spaceMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider>
          {children}
          <PortfolioBuddy />
        </ThemeProvider>
      </body>
    </html>
  );
}
