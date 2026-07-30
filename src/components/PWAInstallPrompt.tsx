import { useEffect, useState } from "react";
import {
  ActionIcon,
  Button,
  Group,
  Paper,
  Text,
  CloseButton,
} from "@mantine/core";
import { IconBrandChrome, IconDeviceMobile, IconShare } from "@tabler/icons-react";

const LS_KEY = "pwa-install-dismissed";

function isIOS(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  return /iphone|ipad|ipod/i.test(ua);
}

function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(display-mode: standalone)").matches || 
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;
}

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<Event | null>(null);
  const [show, setShow] = useState(() => isIOS());
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === "undefined") return true;
    return localStorage.getItem(LS_KEY) === "true" || isStandalone();
  });

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShow(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    (deferredPrompt as unknown as { prompt: () => Promise<void> }).prompt();
    const result = await (
      deferredPrompt as unknown as { userChoice: Promise<{ outcome: string }> }
    ).userChoice;
    if (result.outcome === "accepted") {
      setShow(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShow(false);
    setDismissed(true);
    localStorage.setItem(LS_KEY, "true");
  };

  if (dismissed || !show) return null;

  if (isIOS()) {
    return (
      <Paper
        withBorder
        p="sm"
        pos="fixed"
        bottom={0}
        left={0}
        right={0}
        style={{ zIndex: 999, margin: 12 }}
      >
        <Group justify="space-between" align="flex-start">
          <Group gap="xs" align="flex-start">
            <IconDeviceMobile size={28} style={{ flexShrink: 0 }} />
            <div>
              <Text size="sm" fw={600}>
                Instalar FuteMAX Clean
              </Text>
              <Text size="xs" c="dimmed">
                Toque em <IconShare size={14} style={{ display: "inline", verticalAlign: "middle" }} />{" "}
                Compartilhar e selecione &quot;Adicionar à Tela de Início&quot;.
              </Text>
            </div>
          </Group>
          <CloseButton onClick={handleDismiss} />
        </Group>
      </Paper>
    );
  }

  return (
    <Paper
      withBorder
      p="sm"
      pos="fixed"
      bottom={0}
      left={0}
      right={0}
      style={{ zIndex: 999, margin: 12 }}
    >
      <Group justify="space-between" align="center">
        <Group gap="xs">
          <IconBrandChrome size={28} />
          <div>
            <Text size="sm" fw={600}>
              Instalar FuteMAX Clean
            </Text>
            <Text size="xs" c="dimmed">
              Instale o app para acesso rápido aos jogos.
            </Text>
          </div>
        </Group>
        <Group gap="xs">
          <Button size="xs" onClick={handleInstall}>
            Instalar
          </Button>
          <ActionIcon variant="subtle" color="gray" onClick={handleDismiss}>
            <CloseButton />
          </ActionIcon>
        </Group>
      </Group>
    </Paper>
  );
}
