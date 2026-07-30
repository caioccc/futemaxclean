import type { NextApiRequest, NextApiResponse } from "next";
import { addSubscription } from "@/lib/push/store";
import crypto from "crypto";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { subscription, matchTitle, matchSlug } = req.body;

  if (!subscription || !matchTitle || !matchSlug) {
    return res
      .status(400)
      .json({ error: "subscription, matchTitle e matchSlug são obrigatórios" });
  }

  const id = crypto.randomUUID();

  addSubscription({
    id,
    subscription,
    matchTitle,
    matchSlug,
    notifiedAt: null,
    createdAt: new Date().toISOString(),
  });

  res.status(200).json({ success: true, id });
}
