import { useEffect, useState } from "react";
import {
  Anchor,
  Box,
  Container,
  Group,
  Loader,
  Paper,
  Text,
  Title,
} from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { useRouter } from "next/router";
import StreamPlayer from "@/components/StreamPlayer";
import ShareButtons from "@/components/ShareButtons";
import SEO from "@/components/SEO";

interface MatchDetails {
  title: string;
  options: { label: string; streamUrl: string }[];
}

const SITE_URL = "https://futemaxclean.vercel.app";

export default function JogoPage() {
  const router = useRouter();
  const { url } = router.query;

  const [details, setDetails] = useState<MatchDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const pageUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `${SITE_URL}/jogo`;

  useEffect(() => {
    if (!url || typeof url !== "string") return;

    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `/api/match-details?url=${encodeURIComponent(url)}`
        );
        if (!res.ok) throw new Error("Falha ao carregar jogo");
        const data = await res.json();
        setDetails(data);
      } catch {
        setError("Não foi possível carregar os detalhes do jogo.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [url]);

  const sportsEventSchema = details
    ? {
        "@context": "https://schema.org",
        "@type": "SportsEvent",
        name: details.title,
        url: pageUrl,
        eventStatus: "https://schema.org/EventScheduled",
        location: {
          "@type": "Place",
          address: { "@type": "PostalAddress", addressCountry: "BR" },
        },
      }
    : null;

  return (
    <>
      <SEO
        title={details?.title || "Carregando..."}
        description={
          details
            ? `Assista ${details.title} ao vivo, sem anúncios, na FuteMAX Clean.`
            : "Carregando transmissão ao vivo..."
        }
        canonicalUrl={pageUrl}
        jsonLd={sportsEventSchema ?? undefined}
      />

      <main>
        <Container size="xl" py="md">
          <Anchor
            href="/"
            onClick={(e) => {
              e.preventDefault();
              router.push("/");
            }}
            mb="md"
            style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
          >
            <IconArrowLeft size={16} />
            Voltar
          </Anchor>

          {loading && (
            <Box ta="center" py="xl">
              <Loader />
              <Text c="dimmed" mt="sm">
                Carregando...
              </Text>
            </Box>
          )}

          {error && (
            <Paper p="xl" ta="center" withBorder>
              <Text c="red">{error}</Text>
            </Paper>
          )}

          {details && (
            <>
              <Title order={1} mb="lg">
                {details.title}
              </Title>
              <StreamPlayer
                options={details.options}
                matchTitle={details.title}
              />
              <Group justify="center" mt="lg">
                <ShareButtons title={details.title} url={pageUrl} />
              </Group>
            </>
          )}
        </Container>
      </main>
    </>
  );
}
