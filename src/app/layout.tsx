import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Providers } from "@/components/providers";
import { site } from "@/lib/data";
import "./globals.css";

const title = "Prabu K — AI Platform & MLOps Engineer";
const description =
  "AI Platform & MLOps Engineer building production ML platforms on AWS and Kubernetes: 200+ pipelines on EKS, LLM inference on KubeRay and AWS Inferentia, agentic AI and cloud cost governance.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Prabu K" },
  description,
  keywords: [
    "AI Platform Engineer", "MLOps Engineer", "Cloud Platform Engineer", "Agentic AI", "Forward Deployment Engineer",
    "AWS", "Kubernetes", "EKS", "KubeRay", "LangGraph", "Terraform", "Bangalore",
  ],
  authors: [{ name: "Prabu K", url: site.url }],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: site.url, siteName: "Prabu K", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080c" },
    { media: "(prefers-color-scheme: light)", color: "#fafafc" },
  ],
};

// Runs before paint so the saved theme applies without a flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light")document.documentElement.classList.add("light")}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Prabu K",
  jobTitle: "AI Platform & MLOps Engineer",
  worksFor: { "@type": "Organization", name: site.company },
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
  url: site.url,
  sameAs: [site.linkedin, site.github],
  knowsAbout: ["MLOps", "Kubernetes", "AWS", "LLM inference", "Agentic AI", "Infrastructure as Code"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
