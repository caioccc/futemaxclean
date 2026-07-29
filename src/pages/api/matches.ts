import type { NextApiRequest, NextApiResponse } from "next";
import { getTodayMatches } from "@/lib/scraper";

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const matches = await getTodayMatches();
    res.status(200).json(matches);
  } catch (error) {
    console.error("Erro ao buscar jogos:", error);
    res.status(500).json({ error: "Falha ao buscar jogos do dia" });
  }
}
