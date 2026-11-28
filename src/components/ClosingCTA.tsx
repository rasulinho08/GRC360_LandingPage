import type { Site } from "@/site/types";
import { Btn, Container } from "./primitives";

/** Closing call to action: the ask on the left, the two ways forward on the right. */
export function ClosingCTA({ t }: { t: Site }) {
  return (
    <section className="border-t border-line bg-ground-2 py-16 md:py-20">
      <Container>
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="t-h2 max-w-[22ch]">{t.cta.title}</h2>
            <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.65] text-ink-2">{t.cta.lead}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Btn href={`${t.prefix}/contact/`} size="lg">
              {t.cta.primary}
            </Btn>
            <Btn href={`${t.prefix}/platform/`} size="lg" variant="secondary">
              {t.cta.secondary}
            </Btn>
          </div>
        </div>
      </Container>
    </section>
  );
}
