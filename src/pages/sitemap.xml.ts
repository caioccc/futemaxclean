import { getTodayMatches } from "@/lib/scraper";
import type { GetServerSideProps } from "next";

const SITE_URL = "https://futemaxclean.vercel.app";

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const now = new Date().toISOString();

  let matchUrls = "";
  try {
    const matches = await getTodayMatches();
    matchUrls = matches
      .map(
        (m) => `
    <url>
      <loc>${SITE_URL}/jogo?url=${encodeURIComponent(escapeXml(m.slug))}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>hourly</changefreq>
      <priority>0.8</priority>
    </url>`
      )
      .join("");
  } catch {
    matchUrls = "";
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${now}</lastmod>
    <changefreq>hourly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${SITE_URL}/jogo</loc>
    <lastmod>${now}</lastmod>
    <changefreq>hourly</changefreq>
    <priority>0.5</priority>
  </url>${matchUrls}
</urlset>`;

  res.setHeader("Content-Type", "application/xml");
  res.write(xml);
  res.end();

  return { props: {} };
};

export default function Sitemap() {
  return null;
}
