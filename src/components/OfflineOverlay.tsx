import { Box, Overlay, Text } from "@mantine/core";
import { IconWifiOff } from "@tabler/icons-react";

export default function OfflineOverlay() {
  return (
    <Overlay color="#101113" backgroundOpacity={0.85} blur={4} zIndex={1000}>
      <Box
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          gap: 16,
        }}
      >
        <IconWifiOff size={64} color="#fa5252" />
        <Text size="xl" fw={700} ta="center">
          Sem conexão com a internet
        </Text>
        <Text size="sm" c="dimmed" ta="center" maw={320}>
          O FuteMAX Clean precisa de internet para funcionar.
          Reconecte-se e tente novamente.
        </Text>
      </Box>
    </Overlay>
  );
}
