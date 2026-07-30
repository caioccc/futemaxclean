import type { NextApiRequest, NextApiResponse } from "next";
import { getVapidPublicKey } from "@/lib/push/vapidKeys";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const publicKey = getVapidPublicKey();
  res.status(200).json({ publicKey });
}
