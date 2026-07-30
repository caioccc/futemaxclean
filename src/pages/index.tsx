import { useEffect, useMemo, useState } from "react";
import {
  ActionIcon,
  Box,
  Button,
  Card,
  Container,
  Group,
  Image,
  SimpleGrid,
  Skeleton,
  Text,
  TextInput,
  Title,
  Tooltip,
} from "@mantine/core";
import {
  IconBell,
  IconBellRinging,
  IconRefresh,
  IconSearch,
} from "@tabler/icons-react";
import { useRouter } from "next/router";
import VisitorCounter from "@/components/VisitorCounter";
import ShareButtons from "@/components/ShareButtons";
import SEO from "@/components/SEO";
import OfflineOverlay from "@/components/OfflineOverlay";
import PWAInstallPrompt from "@/components/PWAInstallPrompt";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { useGamePush } from "@/hooks/useGamePush";

interface Match {
  title: string;
  slug: string;
  thumbnail: string | null;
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

export default function HomePage() {
  const router = useRouter();
  const isOnline = useOnlineStatus();
  const { subscribeToGame, isSubscribed } = useGamePush();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const initialFetch = async () => {
      try {
        const res = await fetch("/api/matches");
        const data = await res.json();
        setMatches(data);
      } catch {
        console.error("Erro ao carregar jogos");
      } finally {
        setLoading(false);
      }
    };

    initialFetch();
  }, []);

  const filtered = useMemo(
    () =>
      matches.filter((m) =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [matches, searchQuery]
  );

  const refresh = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/matches");
      const data = await res.json();
      setMatches(data);
    } catch {
      console.error("Erro ao carregar jogos");
    } finally {
      setLoading(false);
    }
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FuteMAX Clean",
    url: SITE_URL,
    description:
      "Assista aos jogos de futebol de hoje ao vivo, sem anúncios, popups ou redirecionamentos.",
    inLanguage: "pt-BR",
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FuteMAX Clean",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description:
      "Plataforma para assistir jogos de futebol ao vivo sem anúncios.",
  };

  const sportsEventSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: filtered.map((match, idx) => {
      const teams = parseTeams(match.title);
      return {
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "SportsEvent",
          name: match.title,
          url: `${SITE_URL}/jogo?url=${encodeURIComponent(match.slug)}`,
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
        },
      };
    }),
  };

  return (
    <>
      <SEO
        title="Jogos de Futebol Ao Vivo Hoje"
        description="Assista aos jogos de futebol de hoje ao vivo, sem anúncios, popups ou redirecionamentos. Interface rápida, limpa e responsiva."
        canonicalUrl={SITE_URL}
        jsonLd={[webSiteSchema, organizationSchema, sportsEventSchema]}
      />

      {!isOnline && <OfflineOverlay />}

      <main>
        <Container size="xl" py="md">
          <Group justify="space-between" mb="lg">
            <Title order={1}>FuteMAX Clean</Title>
            <Group>
              <ShareButtons
                title="FuteMAX Clean - Assista aos Jogos de Hoje Sem Anúncios"
                url={SITE_URL}
              />
              <Button
                leftSection={<IconRefresh size={18} />}
                variant="light"
                onClick={refresh}
                loading={loading}
                disabled={!isOnline}
              >
                Atualizar
              </Button>
            </Group>
          </Group>

          <TextInput
            placeholder="Buscar jogo pelo time..."
            leftSection={<IconSearch size={18} />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.currentTarget.value)}
            mb="md"
            disabled={!isOnline || matches.length === 0}
          />

          <section aria-label="Jogos do dia">
            {loading ? (
              <SimpleGrid cols={{ base: 1, xs: 2, sm: 3, md: 4 }}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} padding="md" withBorder>
                    <Skeleton height={140} mb="sm" />
                    <Skeleton height={20} width="70%" />
                  </Card>
                ))}
              </SimpleGrid>
            ) : filtered.length === 0 ? (
              <Box ta="center" py="xl">
                <Text c="dimmed" size="lg">
                  {searchQuery
                    ? `Nenhum jogo encontrado para "${searchQuery}".`
                    : "Nenhum jogo encontrado no momento."}
                </Text>
              </Box>
            ) : (
              <SimpleGrid cols={{ base: 1, xs: 2, sm: 3, md: 4 }}>
                {filtered.map((match, idx) => {
                  const subbed = isSubscribed(match.slug);
                  return (
                    <Card
                      key={idx}
                      padding="md"
                      withBorder
                      component="article"
                      role="link"
                      tabIndex={0}
                      aria-label={`Assistir ${match.title}`}
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        router.push(`/jogo?url=${encodeURIComponent(match.slug)}`)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          router.push(`/jogo?url=${encodeURIComponent(match.slug)}`);
                        }
                      }}
                    >
                      {match.thumbnail && (
                        <Card.Section>
                          <Image
                            src={match.thumbnail}
                            alt={match.title}
                            height={140}
                            fit="cover"
                            fallbackSrc="https://placehold.co/400x225/1a1a2e/aaaaaa?text=Jogo"
                          />
                        </Card.Section>
                      )}
                      <Group justify="space-between" mt="sm" wrap="nowrap">
                        <Text fw={600} size="sm" lineClamp={2} style={{ flex: 1 }}>
                          {match.title}
                        </Text>
                        <Tooltip
                          label={
                            subbed
                              ? "Notificação ativada"
                              : "Receber notificação"
                          }
                        >
                          <ActionIcon
                            variant={subbed ? "filled" : "light"}
                            color={subbed ? "yellow" : "gray"}
                            size="md"
                            onClick={(e) => {
                              e.stopPropagation();
                              subscribeToGame(match.title, match.slug);
                            }}
                          >
                            {subbed ? (
                              <IconBellRinging size={16} />
                            ) : (
                              <IconBell size={16} />
                            )}
                          </ActionIcon>
                        </Tooltip>
                      </Group>
                    </Card>
                  );
                })}
              </SimpleGrid>
            )}
          </section>
        </Container>

        <PWAInstallPrompt />

        <footer>
          <VisitorCounter />
        </footer>
      </main>
    </>
  );
}
