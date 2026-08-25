import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

const display = Manrope({ variable: "--font-display", subsets: ["latin"] });
const body = DM_Sans({ variable: "--font-body", subsets: ["latin"] });

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelSiteUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
  process.env.VERCEL_URL?.trim();
const siteUrlValue = configuredSiteUrl || vercelSiteUrl || "http://localhost:3000";
const siteUrl = /^https?:\/\//i.test(siteUrlValue)
  ? siteUrlValue
  : `https://${siteUrlValue}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Daniele Fabiane | Relacionamento Acadêmico FGM",
    template: "%s | Daniele Fabiane",
  },
  description: "Apresentações, experiências e conexão entre a odontologia acadêmica e as soluções FGM em Pernambuco e Paraíba.",
  keywords: [
    "FGM Dental Group",
    "odontologia acadêmica",
    "apresentação de produtos odontológicos",
    "universidades Pernambuco",
    "odontologia Paraíba",
    "Daniele Fabiane",
  ],
  authors: [{ name: "Daniele Fabiane" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Daniele Fabiane | Conhecimento que aproxima",
    description: "Soluções que transformam: apresentações e experiências FGM para professores, alunos e instituições de ensino.",
    url: siteUrl,
    siteName: "Daniele Fabiane",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Daniele Fabiane — conhecimento que aproxima, soluções que transformam" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniele Fabiane | Conhecimento que aproxima",
    description: "Apresentações e experiências FGM para professores, alunos e instituições de ensino.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
