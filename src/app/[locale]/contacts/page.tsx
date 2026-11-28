import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { address, contacts, mapSrc } from "@/config/contacts";

export default function Contacts() {
  const t = useTranslations("Contacts");

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{t("subtitle")}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <ul className="max-h-[480px] space-y-4 overflow-y-auto pr-2 lg:col-span-2 lg:h-[640px] lg:max-h-none">
          <li>
            <Card>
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
              <Card>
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

        <Card className="h-96 gap-0 overflow-hidden p-0 lg:col-span-3 lg:h-[640px]">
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
    </main>
  );
}
