import { Container, Text, Title } from "@mantine/core";
import Link from "next/link";
import SEO from "@/components/SEO";

const SITE_URL = "https://futemaxclean.vercel.app";

export default function NotFoundPage() {
  return (
    <>
      <SEO
        title="Página não encontrada"
        description="A página que você procura não existe ou foi removida. Volte para a página inicial e encontre os jogos de futebol ao vivo de hoje."
        canonicalUrl={`${SITE_URL}/404`}
      />

      <main>
        <Container size="sm" py="xl" ta="center">
          <Title order={1} mb="md">
            404 — Página não encontrada
          </Title>
          <Text c="dimmed" mb="lg" size="lg">
            A página que você procura não existe, foi removida ou o link está
            quebrado.
          </Text>
          <Link
            href="/"
            style={{
              color: "var(--mantine-color-red-6)",
              textDecoration: "underline",
              fontSize: "var(--mantine-font-size-lg)",
            }}
          >
            ← Voltar para a página inicial
          </Link>
        </Container>
      </main>
    </>
  );
}
