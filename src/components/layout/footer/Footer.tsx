import Image from "next/image";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaTelegram, FaYoutube } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { address, contacts, dataProtection } from "@/config/contacts";
import Container from "../../Container";

const socials = [
  { name: "Instagram", href: "https://instagram.com/", icon: FaInstagram, gradient: "grad-instagram" },
  { name: "Facebook", href: "https://facebook.com/", icon: FaFacebook, gradient: "grad-facebook" },
  { name: "YouTube", href: "https://youtube.com/", icon: FaYoutube, gradient: "grad-youtube" },
  { name: "Telegram", href: "https://t.me/", icon: FaTelegram, gradient: "grad-telegram" },
];

const antiCorruptionUrl = "https://cna.md";

function SocialGradients() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="grad-instagram" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="25%" stopColor="#FA7E1E" />
          <stop offset="50%" stopColor="#D62976" />
          <stop offset="75%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>

        <linearGradient id="grad-facebook" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#18ACFE" />
          <stop offset="100%" stopColor="#0163E0" />
        </linearGradient>

        <linearGradient id="grad-youtube" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF4E45" />
          <stop offset="100%" stopColor="#CD201F" />
        </linearGradient>

        <linearGradient id="grad-telegram" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2AABEE" />
          <stop offset="100%" stopColor="#229ED9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Footer() {
  const t = useTranslations("Footer");
  const tc = useTranslations("Contacts");

  const [first, second] = contacts;
  const columns = [
    { contact: first, showAddress: true },
    { contact: second, showAddress: false },
  ];

  return (
    <footer className="border-t">
      <SocialGradients />

      <Container>
        <div className="container mx-auto px-4 py-12 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" aria-label={t("home")} className="inline-block">
                <Image
                  src="/images/logo_usarb.png"
                  alt="USARB"
                  width={160}
                  height={40}
                  className="h-10 w-auto dark:invert"
                />
              </Link>
              <p className="mt-4 max-w-xs text-sm text-muted-foreground">
                {t("description")}
              </p>
              <ul className="mt-6 flex gap-2">
                {socials.map(({ name, href, icon: Icon, gradient }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="flex size-11 items-center justify-center transition-transform hover:scale-110"
                    >
                      <Icon
                        className="size-6"
                        style={{ fill: `url(#${gradient})` }}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-tight">
                {tc(`items.${first.id}.footerName`)}
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {(
                  <li className="flex gap-2">
                    <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
                    <span>{address}</span>
                  </li>
                )}
                {first.phones.map((p) => (
                  <li key={p} className="flex gap-2">
                    <Phone className="mt-0.5 size-4 shrink-0" aria-hidden />
                    <a
                      href={`tel:${p.replace(/\s/g, "")}`}
                      className="hover:text-foreground"
                    >
                      {p}
                    </a>
                  </li>
                ))}
                {first.emails.map((e) => (
                  <li key={e} className="flex gap-2">
                    <Mail className="mt-0.5 size-4 shrink-0" aria-hidden />
                    <a href={`mailto:${e}`} className="break-all hover:text-foreground">
                      {e}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-tight">
                {t("antiHarassment.title")}
              </h3>
              <ul className="space-y-3 text-sm">
                <li key={dataProtection[0].id} className="flex gap-2 text-muted-foreground">
                    <Mail className="mt-0.5 size-4 shrink-0" aria-hidden />
                    <a href={`mailto:${dataProtection[0].email}`} className="break-all hover:text-foreground">
                      {dataProtection[0].email}
                    </a>
                </li>
                <li className="text-sm font-semibold mb-4">
                  {t("antiHarassment.description")}
                </li>
                <li key={dataProtection[1].id} className="flex gap-2 text-muted-foreground">
                    <Mail className="mt-0.5 size-4 shrink-0" aria-hidden />
                    <a href={`mailto:${dataProtection[1].email}`} className="break-all hover:text-foreground">
                      {dataProtection[1].email}
                    </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-tight">
                {t("antiCorruption.title")}
              </h3>
              <ul className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  {t("antiCorruption.description")}
                </p>
                <a
                  href={antiCorruptionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-1"
                  >
                  <Image
                    src="/images/cna-logo.webp"
                    alt="Visit Example.com"
                    width={50}
                    height={59}
                    className="rounded-md opacity-90 hover:opacity-100 transition"
                  />
                </a>
                <a
                  href="https://example.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex min-h-11 items-center gap-1.5 text-sm font-medium hover:underline"
                >
                  {t("antiCorruption.link")}
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              </ul>
              
            </div>
          </div>
        </div>

        <div className="border-t">
          <div className="container mx-auto flex flex-col gap-3 px-4 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
            <p>{t("copyright", { year: new Date().getFullYear() })}</p>
            <ul className="flex gap-4">
              <li>
                <Link href="/terms" className="hover:text-foreground hover:underline">
                  {t("terms")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-foreground hover:underline">
                  {t("privacy")}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
