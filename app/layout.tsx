import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Alex Morgan | SQA Engineer Portfolio",
  description:
    "Professional portfolio of Alex Morgan — Software Quality Assurance Engineer specializing in test automation, API testing, Selenium, Cypress, JIRA, and CI/CD integration.",
  keywords: [
    "SQA Engineer",
    "Software Quality Assurance",
    "Test Automation",
    "Selenium",
    "Cypress",
    "JIRA",
    "Postman",
    "QA Portfolio",
  ],
  authors: [{ name: "Alex Morgan" }],
  openGraph: {
    title: "Alex Morgan | SQA Engineer Portfolio",
    description:
      "5+ years of QA engineering expertise — automation frameworks, API testing, and quality-driven development.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Morgan | SQA Engineer Portfolio",
    description: "5+ years of QA engineering expertise in test automation and quality assurance.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable + " scroll-smooth"}>
      <body className={"font-sans bg-slate-950 text-slate-100 antialiased " + inter.className}>
        {children}
      </body>
    </html>
  );
}
