import {
  ActionIcon,
  CopyButton,
  Group,
  Tooltip,
} from "@mantine/core";
import { IconBrandWhatsapp, IconLink, IconShare } from "@tabler/icons-react";

interface ShareButtonsProps {
  title: string;
  url: string;
}

export default function ShareButtons({ title, url }: ShareButtonsProps) {
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title, url });
    }
  };

  return (
    <Group gap="xs">
      <Tooltip label="Compartilhar">
        <ActionIcon
          variant="light"
          color="blue"
          size="lg"
          onClick={handleShare}
        >
          <IconShare size={18} />
        </ActionIcon>
      </Tooltip>

      <Tooltip label="WhatsApp">
        <ActionIcon
          component="a"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="light"
          color="green"
          size="lg"
        >
          <IconBrandWhatsapp size={18} />
        </ActionIcon>
      </Tooltip>

      <CopyButton value={url}>
        {({ copied, copy }) => (
          <Tooltip label={copied ? "Copiado!" : "Copiar link"}>
            <ActionIcon
              variant="light"
              color={copied ? "teal" : "gray"}
              size="lg"
              onClick={copy}
            >
              <IconLink size={18} />
            </ActionIcon>
          </Tooltip>
        )}
      </CopyButton>
    </Group>
  );
}
