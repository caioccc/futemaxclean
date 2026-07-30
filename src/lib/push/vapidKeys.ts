import webpush from "web-push";

const VAPID_SUBJECT = "mailto:contato@futemaxclean.vercel.app";

export function configureVapid(): void {
  const publicKey = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;

  if (publicKey && privateKey) {
    webpush.setVapidDetails(VAPID_SUBJECT, publicKey, privateKey);
  }
}

export function getVapidPublicKey(): string {
  if (process.env.VAPID_PUBLIC_KEY) {
    return process.env.VAPID_PUBLIC_KEY;
  }

  const generated = generateVapidKeys();
  return generated.publicKey;
}

function generateVapidKeys(): { publicKey: string; privateKey: string } {
  const keys = webpush.generateVAPIDKeys();

  if (!process.env.VAPID_PUBLIC_KEY) {
    console.warn(
      "VAPID_PUBLIC_KEY não definida. Configure as variáveis de ambiente. Chave gerada para uso temporário."
    );
  }

  return { publicKey: keys.publicKey, privateKey: keys.privateKey };
}
