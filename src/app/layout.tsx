import type { Metadata } from "next";
import { Geist, Inter, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/lib/motion";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abhijit Santra — AI / Generative AI Engineer & Python Developer",
    template: "%s | Abhijit Santra",
  },
  description:
    "AI / Generative AI Engineer building production RAG pipelines, multi-agent LLM orchestration systems, and Python backends with FastAPI, Google GenAI SDK, Qdrant, and Django.",
  keywords: [
    "Abhijit Santra",
    "AI Engineer",
    "Generative AI",
    "Python Developer",
    "RAG",
    "Multi-Agent Systems",
    "FastAPI",
    "Qdrant",
    "Google GenAI SDK",
  ],
  authors: [{ name: "Abhijit Santra" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Abhijit Santra — AI / Generative AI Engineer & Python Developer",
    description:
      "Production RAG pipelines, multi-agent LLM orchestration systems, and Python backends.",
    siteName: "Abhijit Santra Portfolio",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geist.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-text-primary">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
