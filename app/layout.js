import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://vipulkem.dev"),
  title: "Vipul Kem | Data Analyst & Business Analyst Portfolio",
  description:
    "Vipul Kem is a Data Analyst and Data Science enthusiast skilled in Python, SQL, Power BI, Machine Learning, and Data Visualization. Explore projects, skills, and experience.",
  keywords: [
    "Vipul Kem",
    "Data Analyst Portfolio",
    "Business Analyst",
    "Python",
    "SQL",
    "Power BI",
    "Machine Learning",
    "Data Visualization",
    "Data Science",
  ],
  authors: [{ name: "Vipul Kem" }],
  openGraph: {
    title: "Vipul Kem | Data Analyst & Business Analyst",
    description:
      "Portfolio showcasing data analytics, business intelligence, dashboards, and machine learning projects by Vipul Kem.",
    url: "https://vipulkem.dev",
    siteName: "Vipul Kem Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Vipul Kem | Data Analyst & Business Analyst",
    description:
      "Portfolio showcasing data analytics, BI dashboards, and ML projects by Vipul Kem.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${mono.variable}`}>
      <head>
        {/* Google Analytics placeholder - replace G-XXXXXXXXXX with your GA4 ID */}
        {/*
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
        */}
      </head>
      <body>{children}</body>
    </html>
  );
}
