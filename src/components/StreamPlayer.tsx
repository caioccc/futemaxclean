import { useState } from "react";
import { Button, Group, Paper, Text } from "@mantine/core";

interface StreamOption {
  label: string;
  streamUrl: string;
}

interface StreamPlayerProps {
  options: StreamOption[];
  matchTitle: string;
}

export default function StreamPlayer({
  options,
  matchTitle,
}: StreamPlayerProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (options.length === 0) {
    return (
      <Paper p="xl" ta="center" withBorder>
        <Text c="dimmed">Nenhuma opção de stream disponível.</Text>
      </Paper>
    );
  }

  const activeOption = options[activeIndex];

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
          >
            {opt.label}
          </Button>
        ))}
      </Group>

      <Paper
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 9",
          overflow: "hidden",
          borderRadius: "var(--mantine-radius-md)",
        }}
        withBorder
      >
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
      </Paper>
    </>
  );
}
