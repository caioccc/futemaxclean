import { useEffect, useRef, useState } from "react";
import { ActionIcon, Alert, Button, Group, Paper, Text } from "@mantine/core";
import { IconMaximize, IconMinimize, IconWifiOff, IconX } from "@tabler/icons-react";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

interface StreamOption {
  label: string;
  streamUrl: string;
}

interface StreamPlayerProps {
  options: StreamOption[];
  matchTitle: string;
  onFocusChange?: (focused: boolean) => void;
}

export default function StreamPlayer({
  options,
  matchTitle,
  onFocusChange,
}: StreamPlayerProps) {
  const isOnline = useOnlineStatus();
  const [activeIndex, setActiveIndex] = useState(0);
  const [focusMode, setFocusMode] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focusMode) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [focusMode]);

  const toggleFocus = () => {
    const next = !focusMode;
    setFocusMode(next);
    onFocusChange?.(next);
  };

  if (options.length === 0) {
    return (
      <Paper p="xl" ta="center" withBorder>
        <Text c="dimmed">Nenhuma opção de stream disponível.</Text>
      </Paper>
    );
  }

  const activeOption = options[activeIndex];

  const player = (
    <Paper
      ref={containerRef}
      style={{
        position: focusMode ? "fixed" : "relative",
        inset: focusMode ? 0 : undefined,
        zIndex: focusMode ? 9999 : undefined,
        width: "100%",
        aspectRatio: focusMode ? undefined : "16 / 9",
        height: focusMode ? "100vh" : undefined,
        overflow: "hidden",
        borderRadius: focusMode ? 0 : "var(--mantine-radius-md)",
        background: focusMode ? "#000" : undefined,
      }}
      withBorder={!focusMode}
    >
      {focusMode && (
        <ActionIcon
          variant="filled"
          color="dark"
          size="lg"
          style={{ position: "absolute", top: 16, right: 16, zIndex: 10000 }}
          onClick={toggleFocus}
        >
          <IconX size={20} />
        </ActionIcon>
      )}

      {!isOnline ? (
        <Alert
          icon={<IconWifiOff size={28} />}
          title="Sem conexão"
          color="red"
          variant="filled"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "inherit",
            zIndex: 10,
          }}
        >
          Conexão com a internet necessária para assistir.
        </Alert>
      ) : (
        <iframe
          key={activeOption.streamUrl}
          src={activeOption.streamUrl}
          title={matchTitle}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: "none",
          }}
          allow="encrypted-media; autoplay; fullscreen; picture-in-picture"
          referrerPolicy="no-referrer"
          allowFullScreen
        />
      )}
    </Paper>
  );

  return (
    <>
      <Group justify="center" mb="md">
        {options.map((opt, idx) => (
          <Button
            key={idx}
            variant={idx === activeIndex ? "filled" : "outline"}
            color={idx === activeIndex ? "red" : "gray"}
            onClick={() => setActiveIndex(idx)}
            size="sm"
            disabled={!isOnline}
          >
            {opt.label}
          </Button>
        ))}
        <ActionIcon
          variant="light"
          color="gray"
          size="lg"
          onClick={toggleFocus}
          aria-label={focusMode ? "Sair do modo foco" : "Modo foco"}
        >
          {focusMode ? <IconMinimize size={18} /> : <IconMaximize size={18} />}
        </ActionIcon>
      </Group>

      {player}
    </>
  );
}
