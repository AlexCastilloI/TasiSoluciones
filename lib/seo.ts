
import type { Metadata } from "next";

export function baseSEO(opts: {
  title: string; description: string; url: string; locale: string;
  images?: string[]; alternates?: { es: string; en: string }
}): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: opts.url,
      languages: {
        'es-MX': opts.alternates?.es,
        'en-US': opts.alternates?.en
      }
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: opts.url,
      type: "website",
      siteName: "TASI Soluciones",
      images: opts.images || ["/og-tasi.jpg"]
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: opts.images || ["/og-tasi.jpg"]
    }
  }
}
