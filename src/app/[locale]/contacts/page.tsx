import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { address, contacts, mapSrc } from "@/config/contacts";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";

const cardClass =
  "rounded-none border-neutral-200 border-l-2 border-l-neutral-900 shadow-none";

export default function Contacts() {
  const t = useTranslations("Contacts");

  return (
    <Container>
      <Breadcrumbs />

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="flex flex-col lg:col-span-2 lg:h-[640px]">
          <header className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">{t("subtitle")}</p>
          </header>

          <ul className="max-h-[480px] min-h-0 flex-1 space-y-4 overflow-y-auto pr-2 lg:max-h-none">
            <li>
              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle>{t("address")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-3 text-sm">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                    <span>{address}</span>
                  </div>
                </CardContent>
              </Card>
            </li>

            {contacts.map((c) => (
              <li key={c.id}>
                <Card className={cardClass}>
                  <CardHeader>
                    <CardTitle>{t(`items.${c.id}.name`)}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <dl className="space-y-3 text-sm">
                      {c.phones.map((p) => (
                        <div key={p} className="flex gap-3">
                          <Phone className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                          <dd>
                            <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:underline">
                              {p}
                            </a>
                          </dd>
                        </div>
                      ))}
                      {c.emails.map((e) => (
                        <div key={e} className="flex gap-3">
                          <Mail className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                          <dd>
                            <a href={`mailto:${e}`} className="hover:underline">
                              {e}
                            </a>
                          </dd>
                        </div>
                      ))}
                      {c.hours && (
                        <div className="flex gap-3">
                          <Clock className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                          <dd>{c.hours}</dd>
                        </div>
                      )}
                    </dl>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>

        <Card className="h-96 gap-0 overflow-hidden rounded-none border-neutral-200 p-0 shadow-none lg:col-span-3 lg:h-[640px]">
          <iframe
            title={t("mapTitle")}
            src={mapSrc}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Card>
      </div>
    </Container>
  );
}
