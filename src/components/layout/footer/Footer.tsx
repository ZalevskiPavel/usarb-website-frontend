import Image from "next/image";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaTelegram, FaYoutube } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { address, contacts } from "@/config/contacts";
import Container from "../../Container";

const socials = [
  { name: "Instagram", href: "https://instagram.com/", icon: FaInstagram },
  { name: "Facebook", href: "https://facebook.com/", icon: FaFacebook },
  { name: "YouTube", href: "https://youtube.com/", icon: FaYoutube },
  { name: "Telegram", href: "https://t.me/", icon: FaTelegram },
];

const antiCorruptionUrl = "https://example.md";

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
                {socials.map(({ name, href, icon: Icon }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {columns.map(({ contact, showAddress }) => (
              <div key={contact.id}>
                <h3 className="mb-4 text-sm font-semibold tracking-tight">
                  {tc(`items.${contact.id}.name`)}
                </h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {showAddress && (
                    <li className="flex gap-2">
                      <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
                      <span>{address}</span>
                    </li>
                  )}
                  {contact.phones.map((p) => (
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
                  {contact.emails.map((e) => (
                    <li key={e} className="flex gap-2">
                      <Mail className="mt-0.5 size-4 shrink-0" aria-hidden />
                      <a href={`mailto:${e}`} className="break-all hover:text-foreground">
                        {e}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-tight">
                {t("antiCorruption.title")}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t("antiCorruption.description")}
              </p>
              <a
                href={antiCorruptionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium hover:underline"
              >
                {t("antiCorruption.link")}
                <ExternalLink className="size-4" aria-hidden />
              </a>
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
      </ Container >
    </footer>
  );
}
