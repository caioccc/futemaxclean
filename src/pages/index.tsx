import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  Container,
  Group,
  Image,
  SimpleGrid,
  Skeleton,
  Text,
  Title,
} from "@mantine/core";
import { IconRefresh } from "@tabler/icons-react";
import { useRouter } from "next/router";
import VisitorCounter from "@/components/VisitorCounter";
import ShareButtons from "@/components/ShareButtons";
import SEO from "@/components/SEO";

interface Match {
  title: string;
  slug: string;
  thumbnail: string | null;
}

const SITE_URL = "https://futemaxclean.vercel.app";

export default function HomePage() {
  const router = useRouter();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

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

  const sportsEventSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: matches.map((match, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "SportsEvent",
        name: match.title,
        url: `${SITE_URL}/jogo?url=${encodeURIComponent(match.slug)}`,
        eventStatus: "https://schema.org/EventScheduled",
        location: {
          "@type": "Place",
          address: { "@type": "PostalAddress", addressCountry: "BR" },
        },
      },
    })),
  };

  return (
    <>
      <SEO
        title="Jogos de Futebol Ao Vivo Hoje"
        description="Assista aos jogos de futebol de hoje ao vivo, sem anúncios, popups ou redirecionamentos. Interface rápida, limpa e responsiva."
        canonicalUrl={SITE_URL}
        jsonLd={[webSiteSchema, sportsEventSchema]}
      />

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
              >
                Atualizar
              </Button>
            </Group>
          </Group>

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
            ) : matches.length === 0 ? (
              <Box ta="center" py="xl">
                <Text c="dimmed" size="lg">
                  Nenhum jogo encontrado no momento.
                </Text>
              </Box>
            ) : (
              <SimpleGrid cols={{ base: 1, xs: 2, sm: 3, md: 4 }}>
                {matches.map((match, idx) => (
                  <Card
                    key={idx}
                    padding="md"
                    withBorder
                    component="article"
                    style={{ cursor: "pointer" }}
                    onClick={() =>
                      router.push(`/jogo?url=${encodeURIComponent(match.slug)}`)
                    }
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
                    <Text fw={600} size="sm" mt="sm" lineClamp={2}>
                      {match.title}
                    </Text>
                  </Card>
                ))}
              </SimpleGrid>
            )}
          </section>
        </Container>

        <footer>
          <VisitorCounter />
        </footer>
      </main>
    </>
  );
}
