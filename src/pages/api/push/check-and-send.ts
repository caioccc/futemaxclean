import type { NextApiRequest, NextApiResponse } from "next";
import webpush from "web-push";
import { configureVapid } from "@/lib/push/vapidKeys";
import { getPending, markNotified } from "@/lib/push/store";

configureVapid();

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  const pending = getPending();

  if (pending.length === 0) {
    return res.status(200).json({ sent: 0 });
  }

  let sent = 0;

  for (const entry of pending) {
    try {
      await webpush.sendNotification(
        entry.subscription as webpush.PushSubscription,
        JSON.stringify({
          title: `⚽ ${entry.matchTitle}`,
          body: "A partida já está disponível para assistir!",
          icon: "/android-chrome-192x192.png",
          badge: "/android-chrome-192x192.png",
          url: `/jogo?url=${encodeURIComponent(entry.matchSlug)}`,
        })
      );
      markNotified(entry.id);
      sent++;
    } catch (err) {
      console.error(`Erro ao enviar push para ${entry.id}:`, err);
    }
  }

  res.status(200).json({ sent });
}
