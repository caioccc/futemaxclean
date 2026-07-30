import Script from "next/script";
import { Box, Text } from "@mantine/core";

export default function VisitorCounter() {
  return (
    <>
      <Script
        src="https://www.freevisitorcounters.com/auth.php?id=70aec09cf0942253750028ad576fc6f965b88f7c"
        strategy="lazyOnload"
      />
      <Script
        src="https://www.freevisitorcounters.com/en/home/counter/1608049/t/0"
        strategy="lazyOnload"
      />

      <Box
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 6,
          padding: "0.75rem 0",
        }}
      >
        <Text size="xs" c="dimmed">
          Visitantes:
        </Text>
        <Box
          id="cc-mvcnt-1608049"
          style={{ display: "inline-flex", alignItems: "center" }}
        />
      </Box>
    </>
  );
}
