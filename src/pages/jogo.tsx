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
import OfflineOverlay from "@/components/OfflineOverlay";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

interface MatchDetails {
  title: string;
  options: { label: string; streamUrl: string }[];
}

interface TeamNames {
  homeTeam?: string;
  awayTeam?: string;
}

function parseTeams(title: string): TeamNames {
  const parts = title.split(/\s+(?:x|vs|VS|XV)\s+/);
  if (parts.length === 2) {
    return { homeTeam: parts[0].trim(), awayTeam: parts[1].trim() };
  }
  return {};
}

const SITE_URL = "https://futemaxclean.vercel.app";

export default function JogoPage() {
  const router = useRouter();
  const isOnline = useOnlineStatus();
  const { url } = router.query;

  const [details, setDetails] = useState<MatchDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [focusMode, setFocusMode] = useState(false);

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
    ? (() => {
        const teams = parseTeams(details.title);
        return {
          "@context": "https://schema.org",
          "@type": "SportsEvent",
          name: details.title,
          url: pageUrl,
          eventStatus: "https://schema.org/EventScheduled",
          homeTeam: teams.homeTeam
            ? { "@type": "SportsTeam", name: teams.homeTeam }
            : undefined,
          awayTeam: teams.awayTeam
            ? { "@type": "SportsTeam", name: teams.awayTeam }
            : undefined,
          location: {
            "@type": "Place",
            address: { "@type": "PostalAddress", addressCountry: "BR" },
          },
        };
      })()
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

      {!isOnline && <OfflineOverlay />}

      <main>
        <Container size="xl" py="md" style={focusMode ? { display: "none" } : undefined}>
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
              <Group justify="center" mt="lg">
                <ShareButtons title={details.title} url={pageUrl} />
              </Group>
            </>
          )}
        </Container>

        {details && (
          <div
            style={
              focusMode
                ? { width: "100vw", marginLeft: "calc(-50vw + 50%)" }
                : undefined
            }
          >
            <StreamPlayer
              options={details.options}
              matchTitle={details.title}
              onFocusChange={setFocusMode}
            />
          </div>
        )}
      </main>
    </>
  );
}
