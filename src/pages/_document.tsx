import { ColorSchemeScript } from "@mantine/core";
import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="pt-BR" data-mantine-color-scheme="dark">
      <Head>
        <ColorSchemeScript defaultColorScheme="dark" />
      </Head>
      <body style={{ backgroundColor: "#101113", color: "#fff" }}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
