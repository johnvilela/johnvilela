import type { Metadata } from "next";

export const siteUrl = "https://johnvilela.vercel.app";

export const pages = {
  "/": {
    title: "John Vilela | Freelance Full-Stack Engineer",
    description:
      "John Vilela is a senior full-stack engineer available for freelance projects worldwide. He builds web apps, integrates systems and automates workflows.",
  },
  "/career": {
    title: "Software Engineering Career | John Vilela",
    description:
      "See how John Vilela has spent over a decade building mobile apps, logistics software and enterprise e-commerce platforms for clients and employers.",
  },
  "/projects": {
    title: "Software Projects | John Vilela",
    description:
      "Explore John Vilela’s projects, from Motolink for logistics teams to Aeras for managing maintenance and Finux for tracking personal finances.",
  },
};

export function pageMetadata(path: keyof typeof pages): Metadata {
  const { title, description } = pages[path];
  const images = [
    {
      url: "/social/john-vilela.png",
      width: 1200,
      height: 630,
      type: "image/png",
      alt: "John Vilela, Freelance Full-Stack Engineer, in a glowing amber terminal.",
    },
  ];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "John Vilela",
      title,
      description,
      url: path,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
