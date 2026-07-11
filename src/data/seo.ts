import type { Metadata } from "next";
import { profile } from "./profile";

export const siteUrl = "https://sarojmehta.dev";

export const defaultSeo = {
  title: "Saroj Mehta — Android & Web Developer",
  description:
    "Portfolio of Saroj Mehta, an Android and web developer from Nepal creating responsive websites, mobile applications, and full-stack digital systems.",
  image: "/projects/library-management-system.png",
};

export function createMetadata({
  title = defaultSeo.title,
  description = defaultSeo.description,
  path = "/",
  image = defaultSeo.image,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
} = {}): Metadata {
  const url = new URL(path, siteUrl);
  const imageUrl = new URL(image, siteUrl);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    manifest: "/manifest.webmanifest",
    icons: {
      icon: "/icon.svg",
      apple: "/icons/sm.svg",
    },
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: profile.shortName,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  address: {
    "@type": "PostalAddress",
    addressCountry: "NP",
  },
  url: siteUrl,
  knowsAbout: ["Android development", "Web development", "Responsive design", "Database-backed systems"],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: defaultSeo.title,
  description: defaultSeo.description,
  url: siteUrl,
  author: {
    "@type": "Person",
    name: profile.name,
  },
};
