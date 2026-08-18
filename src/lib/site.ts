import type { Metadata } from "next";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mohdjahidshaikh.dev";
export const siteName = "Webytic";
export const personName = "Mohd Jahid Shaikh";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, siteUrl).toString();

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale: "en_US",
      type: "website",
      images: [{ url: "/images/developer_portrait.png", width: 1200, height: 630, alt: "Mohd Jahid Shaikh - Full Stack Web Developer" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/images/developer_portrait.png"] },
    robots: { index: true, follow: true },
  };
}
