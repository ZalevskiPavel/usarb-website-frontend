import { Fragment } from "react";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/Container";

const sections = ["about", "students", "documents", "contacts"] as const;

export default async function Footer() {
  const t = await getTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-muted/40">
      <Container className="py-10">
        <div className="flex flex-col gap-6 md:flex-row md:gap-8">
          {sections.map((key, i) => (
            <Fragment key={key}>
              {i > 0 && (
                <>
                  <Separator className="md:hidden" />
                  <Separator
                    orientation="vertical"
                    className="hidden self-stretch md:block data-[orientation=vertical]:h-auto"
                  />
                </>
              )}
              <div className="flex-1 space-y-3">
                <h3 className="font-semibold">{t(`${key}.title`)}</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {(["link1", "link2", "link3"] as const).map((l) => (
                    <li key={l}>
                      <Link href="#" className="hover:text-foreground">
                        {t(`${key}.${l}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Fragment>
          ))}
        </div>

        <Separator className="my-6" />

        <p className="text-center text-sm text-muted-foreground">
          Copyright © 2004-{year} Alecu Russo Balti State University. All rights
          reserved.
        </p>
      </Container>
    </footer>
  );
}
