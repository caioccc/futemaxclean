import { useCallback, useState } from "react";
import { notifications } from "@mantine/notifications";
import { IconBellRinging } from "@tabler/icons-react";

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  return Uint8Array.from(rawData.split("").map((c) => c.charCodeAt(0)));
}

interface SubscribedMap {
  [slug: string]: boolean;
}

export function useGamePush() {
  const [subscribed, setSubscribed] = useState<SubscribedMap>({});

  const subscribeToGame = useCallback(
    async (matchTitle: string, matchSlug: string) => {
      try {
        if (!("Notification" in window)) {
          notifications.show({
            title: "Não suportado",
            message: "Seu navegador não suporta notificações push.",
            color: "orange",
          });
          return;
        }

        if (Notification.permission === "denied") {
          notifications.show({
            title: "Permissão negada",
            message:
              "Você bloqueou as notificações. Desbloqueie nas configurações do navegador.",
            color: "red",
          });
          return;
        }

        if (Notification.permission === "default") {
          const permission = await Notification.requestPermission();
          if (permission !== "granted") {
            notifications.show({
              title: "Permissão negada",
              message:
                "Permissão de notificação necessária para receber alertas.",
              color: "red",
            });
            return;
          }
        }

        const registration = await navigator.serviceWorker.ready;

        const keyRes = await fetch("/api/push/vapid-public-key");
        const { publicKey } = await keyRes.json();

        const pushSubscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(publicKey) as Uint8Array<ArrayBuffer>,
        });

        const subRes = await fetch("/api/push/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            subscription: pushSubscription.toJSON(),
            matchTitle,
            matchSlug,
          }),
        });

        if (!subRes.ok) throw new Error("Falha ao inscrever");

        setSubscribed((prev) => ({ ...prev, [matchSlug]: true }));

        await fetch("/api/push/check-and-send");

        notifications.show({
          title: "Notificação agendada!",
          message: `Avisaremos quando ${matchTitle} estiver disponível.`,
          color: "green",
          icon: <IconBellRinging size={20} />,
          autoClose: 5000,
        });
      } catch (err) {
        console.error("Erro ao inscrever para push:", err);
        notifications.show({
          title: "Erro",
          message: "Não foi possível agendar a notificação.",
          color: "red",
        });
      }
    },
    []
  );

  const isSubscribed = useCallback(
    (slug: string): boolean => !!subscribed[slug],
    [subscribed]
  );

  return { subscribeToGame, isSubscribed };
}
