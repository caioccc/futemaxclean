import Script from "next/script";
import Image from "next/image";
import { Box, Text } from "@mantine/core";

export default function VisitorCounter() {
  return (
    <>
      <Script id="statcounter-config" strategy="lazyOnload">
        {`var sc_project=13338957;var sc_invisible=1;var sc_security="4960c40f";`}
      </Script>
      <Script
        src="https://statcounter.com/counter/counter.js"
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
        <a href="https://statcounter.com/" target="_blank" rel="noopener noreferrer">
          <Image
            src="https://c.statcounter.com/13338957/0/4960c40f/0/"
            alt="StatCounter"
            referrerPolicy="no-referrer-when-downgrade"
            width={88}
            height={20}
            unoptimized
          />
        </a>
      </Box>
    </>
  );
}
