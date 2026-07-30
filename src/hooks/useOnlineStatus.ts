import { useEffect, useRef, useState } from "react";
import { notifications } from "@mantine/notifications";
import { createElement } from "react";
import { IconWifiOff, IconWifi } from "@tabler/icons-react";

let onlineId: string | null = null;

async function checkReachable(url = "/api/matches"): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    await fetch(url, { cache: "no-store", signal: controller.signal });
    clearTimeout(timer);
    return true;
  } catch {
    return false;
  }
}

export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState(true);
  const prevRef = useRef(true);

  useEffect(() => {
    const update = (online: boolean) => {
      setIsOnline(online);
      if (online && !prevRef.current) {
        if (onlineId) {
          notifications.hide(onlineId);
          onlineId = null;
        }
        notifications.show({
          id: "online",
          title: "Conectado",
          message: "Conexão com a internet foi reestabelecida.",
          color: "green",
          icon: createElement(IconWifi, { size: 20 }),
          autoClose: 4000,
        });
      } else if (!online && prevRef.current) {
        onlineId = notifications.show({
          id: "offline",
          title: "Sem internet",
          message:
            "A conexão com a internet foi perdida. O sistema está suspenso até que a conexão seja restaurada.",
          color: "red",
          icon: createElement(IconWifiOff, { size: 20 }),
          autoClose: false,
          withCloseButton: false,
        });
      }
      prevRef.current = online;
    };

    const probe = async () => {
      const ok = await checkReachable();
      if (ok !== prevRef.current) {
        update(ok);
      }
    };

    window.addEventListener("online", probe);
    window.addEventListener("offline", probe);

    probe();

    const interval = setInterval(probe, 30000);

    return () => {
      window.removeEventListener("online", probe);
      window.removeEventListener("offline", probe);
      clearInterval(interval);
    };
  }, []);

  return isOnline;
}
