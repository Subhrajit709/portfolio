import type { Metadata, Viewport } from "next";
import { Funnel_Display, Space_Grotesk } from "next/font/google";
import Providers from "@/components/Providers";
import { PROFILE } from "@/content/site";
import "./globals.css";

const display = Funnel_Display({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  display: "swap",
});

const body = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Subhrajit Sahoo is a full-stack developer in Bhubaneswar building with React, Next.js, Node.js and MongoDB. Currently at Systaweb Solutions, previously a software development intern at ISRO NRSC.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: "Subhrajit Sahoo - Full-stack developer",
    template: "%s - Subhrajit Sahoo",
  },
  description,
  applicationName: "Subhrajit Sahoo",
  authors: [{ name: PROFILE.name, url: PROFILE.siteUrl }],
  creator: PROFILE.name,
  keywords: [
    "Subhrajit Sahoo",
    "full-stack developer",
    "React developer",
    "Next.js developer",
    "Node.js",
    "MongoDB",
    "Bhubaneswar",
    "web developer portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Subhrajit Sahoo",
    title: "Subhrajit Sahoo - Full-stack developer",
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Subhrajit Sahoo - Full-stack developer",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#2261e9",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: "Full-stack developer",
  url: PROFILE.siteUrl,
  email: `mailto:${PROFILE.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "Systaweb Solutions Pvt. Ltd." },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Trident Academy of Technology" },
  sameAs: [PROFILE.github, PROFILE.linkedin],
  knowsAbout: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Flask", "TypeScript"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
