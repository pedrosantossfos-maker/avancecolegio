import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { SITE_URL, units, faq } from "./data";

const title = "Colégio Avance em Tangará da Serra | Infantil ao Ensino Médio";
const description =
  "Colégio Avance em Tangará da Serra (MT): Educação Infantil, Ensino Fundamental e Ensino Médio com Sistema COC, ensino bilíngue e robótica. Rematrículas 2027 abertas. Agende sua visita.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Avance Colégio e Cursos",
    title,
    description,
    images: [{ url: "/img/hero-junior-rotina.webp", width: 1200, height: 800, alt: "Turma do Avance Júnior reunida no parquinho" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/img/hero-junior-rotina.webp"] },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#14224a", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...units.map((u) => ({
      "@type": "School",
      "@id": `${SITE_URL}/#${u.slug}`,
      name: u.name,
      url: SITE_URL,
      logo: `${SITE_URL}/logo-colegio-cor.webp`,
      ...(u.slug === "junior" ? { image: `${SITE_URL}/img/hero-junior-rotina.webp` } : {}),
      description: u.serves,
      telephone: u.phoneIntl,
      address: {
        "@type": "PostalAddress",
        streetAddress: u.street,
        addressLocality: "Tangará da Serra",
        addressRegion: "MT",
        addressCountry: "BR",
      },
      sameAs: [u.instagram],
    })),
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
