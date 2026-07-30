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

interface MatchDetails {
  title: string;
  options: { label: string; streamUrl: string }[];
}

export default function JogoPage() {
  const router = useRouter();
  const { url } = router.query;

  const [details, setDetails] = useState<MatchDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  return (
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
          <Title order={2} mb="lg">
            {details.title}
          </Title>
          <StreamPlayer options={details.options} matchTitle={details.title} />
          <Group justify="center" mt="lg">
            <ShareButtons
              title={details.title}
              url={typeof window !== "undefined" ? window.location.href : ""}
            />
          </Group>
        </>
      )}
    </Container>
  );
}
