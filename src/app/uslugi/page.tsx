import { Metadata } from "next";
import UslugiClient from "./UslugiClient";
import { breadcrumbSchema } from "@/lib/seo-schemas";

const pageUrl = "https://ambadetail.by/uslugi";

const title =
  "Услуги детейлинга в Витебске | оклейка, тонировка, химчистка";
const description =
  "Услуги детейлинга в Витебске: оклейка авто, тонировка по ГОСТ, химчистка салона, полировка, керамика, антикор, восстановление ЛКП. Цены и запись онлайн.";

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  keywords:
    "услуги детейлинг витебск, детейлинг студия витебск, запись на детейлинг витебск, детейлинг авто витебск цены, тонировка витебск, химчистка салона витебск, полировка авто витебск",
  openGraph: {
    title,
    description:
      "Полный спектр услуг детейлинга в Витебске: от химчистки и полировки до PPF и тонировки по ГОСТ.",
    url: pageUrl,
    siteName: "Ambadetail",
    images: [
      {
        url: "/images/services/bugatti.webp",
        width: 1200,
        height: 630,
        alt: "Услуги детейлинг студии в Витебске",
      },
    ],
    locale: "ru_BY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Химчистка, полировка, PPF, тонировка по ГОСТ, керамика — Ambadetail Витебск.",
    images: ["/images/services/bugatti.webp"],
  },
  alternates: {
    canonical: pageUrl,
  },
};

const breadcrumbs = breadcrumbSchema([
  { name: "Главная", url: "https://ambadetail.by/" },
  { name: "Услуги", url: pageUrl },
]);

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Услуги детейлинга Ambadetail в Витебске",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Химчистка авто в Витебске",
      url: "https://ambadetail.by/uslugi/khimchistka-salona",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Оклейка авто в Витебске",
      url: "https://ambadetail.by/uslugi/okleyka-auto-plenkoy",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Полировка авто",
      url: "https://ambadetail.by/uslugi/polirovka",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Тонировка авто в Витебске",
      url: "https://ambadetail.by/uslugi/tonirovka",
    },
    {
      "@type": "ListItem",
      position: 5,
      name: "Керамика для авто",
      url: "https://ambadetail.by/uslugi/zashhitnye-pokrytiya",
    },
    {
      "@type": "ListItem",
      position: 6,
      name: "Восстановление ЛКП",
      url: "https://ambadetail.by/uslugi/vosstanovlenie-lkp",
    },
    {
      "@type": "ListItem",
      position: 7,
      name: "Детейлинг двигателя",
      url: "https://ambadetail.by/uslugi/detailing-dvigatelya",
    },
    {
      "@type": "ListItem",
      position: 8,
      name: "Антикоррозийная обработка в Витебске",
      url: "https://ambadetail.by/uslugi/antikorrozijnaya-obrabotka",
    },
  ],
};

export default function UslugiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <UslugiClient />
    </>
  );
}
