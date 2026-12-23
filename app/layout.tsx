import "./globals.css";
import { PORTFOLIO_DATA } from "../data/portfolio";
import type { ReactNode } from "react";
import { Inter, Instrument_Serif } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const { city } = PORTFOLIO_DATA.personal;

export const metadata = {
  metadataBase: new URL("https://manassingh.dev"),
  title: {
    default: "Manas Singh — Fullstack Developer",
    template: "%s | Manas Singh",
  },
  description:
    `Fullstack developer based in ${city} building complete web applications — from database to UI. Open to full-time roles and freelance projects.`,
  keywords: [
    "fullstack developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "portfolio",
    "Manas Singh",
    city,
    "India",
    "software engineer",
  ],
  authors: [{ name: "Manas Singh", url: "https://github.com/manasdotio" }],
  creator: "Manas Singh",
  publisher: "Manas Singh",
  alternates: {
    canonical: "https://manassingh.dev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Manas Singh — Fullstack Developer",
    description:
      `Fullstack developer based in ${city} building complete web applications — from database to UI.`,
    url: "https://manassingh.dev",
    siteName: "Manas Singh Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manas Singh — Fullstack Developer",
    description: "Fullstack developer building complete web applications — from database to UI.",
    creator: "@manasdotio",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://manassingh.dev/#person",
      name: "Manas Singh",
      jobTitle: "Fullstack Developer",
      url: "https://manassingh.dev",
      image: "https://manassingh.dev/assets/avatar.webp",
      sameAs: [
        "https://github.com/manasdotio",
        "https://www.linkedin.com/in/manasdotio",
        "https://x.com/manasdotio",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: city,
        addressCountry: "IN",
      },
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "MongoDB",
        "JavaScript",
        "Tailwind CSS",
        "Web Development",
        "Browser Extensions",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://manassingh.dev/#website",
      url: "https://manassingh.dev",
      name: "Manas Singh Portfolio",
      description: `Portfolio of Manas Singh, Fullstack Developer based in ${city}.`,
      publisher: {
        "@id": "https://manassingh.dev/#person",
      },
    },
  ],
};

type RootLayoutProps = {
  children: ReactNode;
};

const themeBootScript = `
(function() {
  try {
    var t = localStorage.getItem('portfolio_theme');
    if (t !== 'light' && t !== 'dark') t = 'dark';
    document.documentElement.dataset.theme = t;
    document.documentElement.style.colorScheme = t;
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
`;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body
        className="min-h-screen bg-[var(--surface-0)] text-[var(--color-text-primary)] antialiased"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="fixed -top-24 left-4 z-[110] rounded-lg bg-accent px-4 py-3 text-[var(--btn-primary-fg)] focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
