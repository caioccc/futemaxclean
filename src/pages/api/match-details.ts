import type { NextApiRequest, NextApiResponse } from "next";
import { getMatchDetails } from "@/lib/scraper";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { url } = req.query;

  if (!url || typeof url !== "string") {
    return res.status(400).json({ error: "Parâmetro 'url' é obrigatório" });
  }

  try {
    const details = await getMatchDetails(url);
    res.status(200).json(details);
  } catch (error) {
    console.error("Erro ao buscar detalhes do jogo:", error);
    res.status(500).json({ error: "Falha ao buscar detalhes do jogo" });
  }
}
