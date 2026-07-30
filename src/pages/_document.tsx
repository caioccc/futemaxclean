import { ColorSchemeScript } from "@mantine/core";
import { Head, Html, Main, NextScript } from "next/document";

const SITE_URL = "https://futemaxclean.vercel.app";

export default function Document() {
  return (
    <Html lang="pt-BR" data-mantine-color-scheme="dark">
      <Head>
        <ColorSchemeScript defaultColorScheme="dark" />

        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <meta
          name="description"
          content="FuteMAX Clean - Assista aos jogos de futebol de hoje ao vivo, sem anúncios, popups ou redirecionamentos. Interface rápida e limpa."
        />
        <meta
          name="keywords"
          content="futebol, jogos ao vivo, futemax, premier league, libertadores, copa do brasil, brasileirão, champions league"
        />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="author" content="FuteMAX Clean" />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="FuteMAX Clean - Assista aos Jogos de Hoje Sem Anúncios"
        />
        <meta
          property="og:description"
          content="Acompanhe a transmissão ao vivo dos jogos de futebol de hoje com interface rápida, limpa e sem popups."
        />
        <meta property="og:image" content={`${SITE_URL}/og-image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="FuteMAX Clean" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:url" content={SITE_URL} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="FuteMAX Clean - Assista aos Jogos de Hoje Sem Anúncios"
        />
        <meta
          name="twitter:description"
          content="Acompanhe a transmissão ao vivo dos jogos de futebol de hoje com interface rápida, limpa e sem popups."
        />
        <meta name="twitter:image" content={`${SITE_URL}/og-image.png`} />

        <meta name="geo.region" content="BR" />
        <meta name="geo.placename" content="Brasil" />

        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/manifest.json" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="FuteMAX Clean" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="application-name" content="FuteMAX Clean" />
      </Head>
      <body style={{ backgroundColor: "#101113", color: "#fff" }}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
