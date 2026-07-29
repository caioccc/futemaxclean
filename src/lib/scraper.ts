import * as cheerio from "cheerio";
import axios from "axios";

const BASE_URL =
  process.env.FUTEMAX_BASE_URL || "https://futemax.cologne";

export interface MatchItem {
  title: string;
  slug: string;
  thumbnail: string | null;
}

export interface StreamOption {
  label: string;
  streamUrl: string;
}

export interface MatchDetails {
  title: string;
  options: StreamOption[];
}

function resolveUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

export async function getTodayMatches(): Promise<MatchItem[]> {
  const { data } = await axios.get(BASE_URL, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    },
  });

  const $ = cheerio.load(data);
  const matches: MatchItem[] = [];

  $("a").each((_, el) => {
    const $el = $(el);
    const href = $el.attr("href");
    if (!href) return;

    const img = $el.find("img").first();
    const title =
      $el.attr("title") || img.attr("alt") || $el.text().trim();
    if (!title) return;

    const thumbnail = img.attr("src") || img.attr("data-src") || null;

    matches.push({
      title,
      slug: resolveUrl(href),
      thumbnail: thumbnail ? resolveUrl(thumbnail) : null,
    });
  });

  if (matches.length === 0) {
    $("div, section, article").each((_, el) => {
      const $el = $(el);
      const text = $el.text().trim();
      if (
        text &&
        (text.includes("x") || text.includes("vs") || text.includes("X")) &&
        text.length > 5 &&
        text.length < 80
      ) {
        const link = $el.find("a").first();
        const href = link.attr("href");
        if (href) {
          const img = $el.find("img").first();
          const thumbnail = img.attr("src") || img.attr("data-src") || null;
          matches.push({
            title: text,
            slug: resolveUrl(href),
            thumbnail: thumbnail ? resolveUrl(thumbnail) : null,
          });
        }
      }
    });
  }

  return matches;
}

export async function getMatchDetails(matchUrl: string): Promise<MatchDetails> {
  const { data } = await axios.get(matchUrl, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    },
  });

  const $ = cheerio.load(data);

  const title =
    $("h1").first().text().trim() ||
    $("title").text().trim() ||
    "Jogo";

  const options: StreamOption[] = [];

  $(".btn-player .btn-style.btn").each((_, el) => {
    const $btn = $(el);
    const src = $btn.attr("data-src");
    const label = $btn.text().trim();
    if (src) {
      options.push({ label: label || "Opção", streamUrl: resolveUrl(src) });
    }
  });

  if (options.length === 0) {
    $("#tela iframe").each((_, el) => {
      const src = $(el).attr("src");
      if (src) {
        options.push({ label: "Opção Única", streamUrl: resolveUrl(src) });
      }
    });
  }

  return { title, options };
}
