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

interface Match {
  title: string;
  slug: string;
  thumbnail: string | null;
}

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

  return (
    <>
    <Container size="xl" py="md">
      <Group justify="space-between" mb="lg">
        <Title order={2}>FuteMAX Clean</Title>
        <Group>
          <ShareButtons
            title="FuteMAX Clean - Assista aos Jogos de Hoje Sem Anúncios"
            url="https://futemaxclean.vercel.app/"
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
    </Container>

    <VisitorCounter />
    </>
  );
}
