import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Mail, MapPin } from "lucide-react";
import type { ModuleSlug, Site, SolutionSlug } from "@/site/types";
import { COMPANY } from "@/site/company";
import { ClosingCTA } from "@/components/ClosingCTA";
import { DemoForm } from "@/components/DemoForm";
import { DemoVideo } from "@/components/DemoVideo";
import { Faq } from "@/components/Faq";
import { Fragment } from "@/components/Fragments";
import { ModuleIcon } from "@/components/icons";
import { ModuleSwitcher } from "@/components/ModuleSwitcher";
import { Screenshot, type ScreenName } from "@/components/Screenshot";
import { Reveal } from "@/components/Reveal";
import { SystemDiagram } from "@/components/SystemDiagram";
import { Btn, Container, Eyebrow, PageHeader, Section, SectionHead, TextLink } from "@/components/primitives";
import { BeforeAfter, FeatureCards, ModuleLinks, NumberedCards, ShowcaseRow } from "./blocks";

/* ───────────────────────────── Home: five sections ───────────────────────────── */

/** Which real screen shows each module; Operations has none yet and keeps its drawn fragment. */
export const MODULE_SCREEN: Partial<Record<ModuleSlug, ScreenName>> = {
  "risk-management": "risks",
  approvals: "approvals",
  compliance: "compliance",
  controls: "controls",
  policies: "policies",
  "third-parties": "vendors",
  "command-center": "command-center",
};

export function ModuleVisual({ t, slug, priority }: { t: Site; slug: ModuleSlug; priority?: boolean }) {
  const m = t.modules.find((x) => x.slug === slug)!;
  const screen = MODULE_SCREEN[slug];
  if (screen) return <Screenshot name={screen} alt={`GRC360 · ${m.name}`} priority={priority} />;
  return <Fragment v={m.heroVisual} f={t.fragments} />;
}

export function HomeView({ t }: { t: Site }) {
  const h = t.home;
  const h2 = t.home2;
  const p = (path: string) => `${t.prefix}${path}`;
  return (
    <>
      {/* 1 · General info: the claim on the left, the product film on the right, then the plain facts. */}
      <section className="border-b border-line bg-ground pt-28 md:pt-36">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 pb-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:pb-20">
            <div>
              <h1 className="t-h1 max-w-[16ch]">{h.title}</h1>
              <p className="mt-6 max-w-[54ch] text-[18px] leading-[1.65] text-ink-2">{h.lead}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Btn href="#demo" size="lg">
                  {h.primary}
                </Btn>
                <Link href={p("/platform/")} className="inline-link inline-flex items-center gap-1.5 text-[16px] font-medium">
                  {h.secondary} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <DemoVideo label={t.video.label} />
          </div>
          <dl className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {h2.facts.map(([k, v], i) => (
              <div key={k} className={`py-6 sm:pr-6 ${i > 0 ? "lg:border-l lg:border-line lg:pl-6" : ""}`}>
                <dt className="text-[13px] font-semibold text-ink-3">{k}</dt>
                <dd className="mt-1.5 text-[15.5px] font-medium leading-[1.45] text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* 2 · The modules: pick one, see its real screen. */}
      <section className="bg-ground-2 py-20 md:py-28">
        <Container>
          <div className="mb-12 max-w-[760px]">
            <h2 className="t-h2">{h2.modulesTitle}</h2>
            <p className="t-lead mt-4">{h2.modulesLead}</p>
          </div>
          <ModuleSwitcher
            label={t.ui.modulesMenuTitle}
            more={`${t.ui.learnMore}:`}
            items={t.modules.map((m) => ({
              slug: m.slug,
              name: m.name,
              title: m.title,
              lead: m.lead,
              points: m.highlights.map((x) => x.title),
              href: p(`/platform/${m.slug}/`),
              visual: <ModuleVisual t={t} slug={m.slug} />,
            }))}
          />
        </Container>
      </section>

      {/* 3 · Why: the dark band, as a plain definition list. */}
      <Section tone="contrast">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="t-h2">{h2.whyTitle}</h2>
            <p className="t-lead mt-5">{h2.whyLead}</p>
            <Link href={p("/security/")} className="mt-8 inline-flex items-center gap-1.5 text-[16px] font-medium text-[#7fd6ff] underline decoration-[#7fd6ff]/40 underline-offset-4 hover:decoration-[#7fd6ff]">
              {h2.whyCta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <dl className="divide-y divide-[var(--band-line)] border-y border-[var(--band-line)] lg:col-span-7">
            {h2.why.map((it) => (
              <div key={it.title} className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="text-[16px] font-semibold">{it.title}</dt>
                <dd className="text-[15.5px] leading-[1.6]">{it.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* 4 · Sectors, as a list, and the way into the guide. */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="t-h2">{h2.sectorsTitle}</h2>
              <p className="t-lead mt-4">{h2.sectorsLead}</p>
              <div className="mt-8">
                <Btn href={p("/guide/")} variant="secondary">
                  {h2.docsCta}
                </Btn>
              </div>
            </div>
            <ul className="divide-y divide-line border-y border-line lg:col-span-8">
              {t.solutions.map((s) => (
                <li key={s.slug}>
                  <Link href={p(`/solutions/${s.slug}/`)} className="group grid grid-cols-[1fr_auto] items-center gap-6 py-6">
                    <span>
                      <span className="block text-[19px] font-semibold text-ink group-hover:text-brand-ink group-hover:underline group-hover:underline-offset-4">{s.name}</span>
                      <span className="mt-1 block text-[15.5px] leading-[1.55] text-ink-2">{s.lead}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 5 · Request a demo, right here. */}
      <section id="demo" className="scroll-mt-24 border-t border-line bg-ground-2 py-20 md:py-28">
        <Container>
          <DemoBlock t={t} eyebrow={h2.demoEyebrow} title={h2.demoTitle} lead={h2.demoLead} />
        </Container>
      </section>
    </>
  );
}

/** Demo request: steps and contact on the left, the form on the right. */
function DemoBlock({ t, eyebrow, title, lead, h1 = false }: { t: Site; eyebrow: string; title: string; lead: string; h1?: boolean }) {
  const c = t.contact;
  const Heading = h1 ? "h1" : "h2";
  return (
    <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading className={h1 ? "t-h1" : "t-h2"}>{title}</Heading>
        <p className="t-lead mt-5 measure">{lead}</p>
        <ul className="mt-10 space-y-6">
          {c.steps.map((s) => (
            <li key={s.title} className="flex gap-4">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-ink">
                <Check className="h-4 w-4" strokeWidth={2.25} />
              </span>
              <span>
                <span className="block text-[17px] font-medium text-ink">{s.title}</span>
                <span className="mt-1 block text-[15px] text-ink-2">{s.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-10 space-y-3 border-t border-line pt-8 text-[15px] text-ink-2">
          <a href={`mailto:${COMPANY.email}`} className="inline-link flex w-fit items-center gap-3" aria-label={`${c.emailLabel}: ${COMPANY.email}`}>
            <Mail className="h-4 w-4" /> {COMPANY.email}
          </a>
          <span className="flex items-center gap-3" aria-label={`${c.addressLabel}: ${COMPANY.address[t.locale]}`}>
            <MapPin className="h-4 w-4 text-ink-3" /> {COMPANY.address[t.locale]}
          </span>
          {COMPANY.linkedin && (
            <a href={COMPANY.linkedin} target="_blank" rel="noreferrer" className="inline-link flex w-fit items-center gap-3">
              <ArrowRight className="h-4 w-4" /> LinkedIn ↗
            </a>
          )}
        </div>
      </div>
      <Reveal>
        <DemoForm t={c.form} />
      </Reveal>
    </div>
  );
}

/* ───────────────────────────── Platform ───────────────────────────── */

export function PlatformView({ t }: { t: Site }) {
  const pl = t.platform;
  const h = t.home;
  return (
    <>
      <PageHeader eyebrow={pl.eyebrow} title={pl.title} lead={pl.lead}>
        <Btn href={`${t.prefix}/contact/`} arrow>
          {t.ui.requestDemo}
        </Btn>
        <Btn href="#modules" variant="secondary">
          {t.ui.allModules}
        </Btn>
      </PageHeader>

      <Section>
        <SectionHead eyebrow="GRC360" title={pl.diagramTitle} />
        <Reveal>
          <SystemDiagram d={t.diagram} />
        </Reveal>
      </Section>

      <Section tone="surface">
        <SectionHead eyebrow={h.problem.eyebrow} title={h.problem.title} lead={h.problem.lead} />
        <BeforeAfter p={h.problem} />
      </Section>

      <Section>
        <SectionHead eyebrow={h.process.eyebrow} title={h.process.title} lead={h.process.lead} />
        <NumberedCards items={h.process.items} cols={5} />
      </Section>

      <Section tone="contrast">
        <SectionHead eyebrow={pl.eyebrow} title={pl.pillarsTitle} />
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--r-lg)] border border-[var(--band-line)] bg-[var(--band-line)] md:grid-cols-2">
          {pl.pillars.map((it) => (
            <div key={it.title} className="bg-[var(--band)] p-7">
              <dt className="text-[18px] font-medium">{it.title}</dt>
              <dd className="mt-2 text-[15px] leading-[1.6] text-[var(--band-ink-2)]">{it.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="surface" id="modules">
        <SectionHead eyebrow={t.ui.allModules} title={pl.modulesTitle} />
        <ModuleSwitcher
          label={t.ui.modulesMenuTitle}
          more={`${t.ui.learnMore}:`}
          items={t.modules.map((m) => ({
            slug: m.slug,
            name: m.name,
            title: m.title,
            lead: m.lead,
            points: m.highlights.map((x) => x.title),
            href: `${t.prefix}/platform/${m.slug}/`,
            visual: <ModuleVisual t={t} slug={m.slug} />,
          }))}
        />
      </Section>

      <Section>
        <SectionHead eyebrow="GRC360" title={pl.foundationTitle} />
        <FeatureCards items={pl.foundation} check />
      </Section>

      <Section tone="surface">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="t-h2">{h.faqTitle}</h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={h.faq} />
          </div>
        </div>
      </Section>

      <ClosingCTA t={t} />
    </>
  );
}

/* ───────────────────────────── Module detail ───────────────────────────── */

export function ModuleView({ t, slug }: { t: Site; slug: ModuleSlug }) {
  const m = t.modules.find((x) => x.slug === slug);
  if (!m) notFound();
  return (
    <>
      <PageHeader
        eyebrow={`${t.ui.product} · ${m.eyebrow}`}
        title={m.title}
        lead={m.lead}
        aside={
          <ModuleVisual t={t} slug={m.slug} priority />
        }
      >
        <Btn href={`${t.prefix}/contact/`} arrow>
          {t.ui.requestDemo}
        </Btn>
        <Btn href={`${t.prefix}/platform/`} variant="secondary">
          {t.ui.platformOverview}
        </Btn>
      </PageHeader>

      <Section>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {m.highlights.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.06}>
              <div className="h-full border-l-2 border-brand pl-6">
                <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">{it.title}</h3>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-2">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {m.showcases.map((s, i) => (
        <ShowcaseRow key={s.title} s={s} t={t} flip={i % 2 === 1} tone={i % 2 === 0 ? "surface" : "ground"} />
      ))}

      {m.slug === "compliance" && <FrameworksBlock t={t} />}

      {m.slug === "command-center" && (
        <Section tone="surface">
          <SectionHead eyebrow={t.video.eyebrow} title={t.video.title} lead={t.video.lead} />
          <Reveal>
            <DemoVideo label={t.video.label} caption={t.video.caption} />
          </Reveal>
        </Section>
      )}

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <h2 className="t-h3 lg:col-span-4">{t.ui.relatedTitle}</h2>
          <div className="lg:col-span-8">
            <ModuleLinks slugs={m.related} t={t} />
          </div>
        </div>
      </Section>

      <ClosingCTA t={t} />
    </>
  );
}

/* ───────────────────────────── Solution detail ───────────────────────────── */

export function SolutionView({ t, slug }: { t: Site; slug: SolutionSlug }) {
  const s = t.solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageHeader
        eyebrow={s.eyebrow}
        title={s.title}
        lead={s.lead}
        aside={
          <Fragment v={s.heroVisual} f={t.fragments} />
        }
      >
        <Btn href={`${t.prefix}/contact/`} arrow>
          {t.ui.requestDemo}
        </Btn>
      </PageHeader>

      <Section>
        <SectionHead title={s.challengesTitle} />
        <FeatureCards items={s.challenges} />
      </Section>

      <Section tone="surface">
        <SectionHead eyebrow="GRC360" title={s.helpTitle} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {s.help.map((hp, i) => {
            const mod = t.modules.find((x) => x.slug === hp.module)!;
            return (
              <Reveal key={hp.title} delay={i * 0.06}>
                <div className="card flex h-full flex-col p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[11px] border border-brand-line bg-brand-soft text-brand-ink">
                    <ModuleIcon slug={hp.module} className="h-[18px] w-[18px]" />
                  </span>
                  <h3 className="mt-6 text-[19px] font-semibold tracking-[-0.02em] text-ink">{hp.title}</h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-[1.6] text-ink-2">{hp.text}</p>
                  <div className="mt-6">
                    <TextLink href={`${t.prefix}/platform/${mod.slug}/`}>{mod.name}</TextLink>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section tone="contrast">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>{t.home.sovereign.eyebrow}</Eyebrow>
            <h2 className="t-h2 text-white">{t.home.sovereign.title}</h2>
            <p className="t-lead mt-5">{t.home.sovereign.lead}</p>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {t.home.sovereign.items.map((it) => (
              <li key={it.title} className="card p-5">
                <p className="font-medium text-white">{it.title}</p>
                <p className="mt-1.5 text-[14px] text-ink-2">{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ClosingCTA t={t} />
    </>
  );
}

/* ───────────────────────────── Security ───────────────────────────── */

export function SecurityView({ t }: { t: Site }) {
  const s = t.security;
  return (
    <>
      <PageHeader eyebrow={s.eyebrow} title={s.title} lead={s.lead}>
        <Btn href={`${t.prefix}/contact/`} arrow>
          {t.ui.requestDemo}
        </Btn>
      </PageHeader>

      <Section>
        <FeatureCards items={s.items} />
      </Section>

      <Section tone="contrast">
        <SectionHead title={<span className="text-white">{s.deployTitle}</span>} lead={s.deployLead} />
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {s.requirements.map((r) => (
            <li key={r.title} className="card flex gap-4 p-6">
              <Check className="mt-1 h-4 w-4 shrink-0 text-[#7fd6ff]" strokeWidth={2.25} />
              <span>
                <span className="block font-medium text-white">{r.title}</span>
                <span className="mt-1 block text-[14.5px] text-ink-2">{r.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>{t.modules.find((m) => m.slug === "approvals")!.name}</Eyebrow>
            <h2 className="t-h3 !text-[30px] text-ink">{t.modules.find((m) => m.slug === "approvals")!.showcases[2].title}</h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-ink-2">{t.modules.find((m) => m.slug === "approvals")!.showcases[2].text}</p>
          </div>
          <Reveal className="lg:col-span-7">
            <Fragment v="auditLog" f={t.fragments} />
          </Reveal>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="t-h2">{t.home.faqTitle}</h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={s.faq} />
          </div>
        </div>
      </Section>

      <ClosingCTA t={t} />
    </>
  );
}

/* ───────────────────────────── Company ───────────────────────────── */

export function CompanyView({ t }: { t: Site }) {
  const c = t.company;
  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
        <Btn href={COMPANY.website} variant="secondary" arrow>
          strativu.com
        </Btn>
      </PageHeader>

      <Section tone="contrast">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Strativu</Eyebrow>
            <h2 className="t-h2 text-white">{c.storyTitle}</h2>
          </div>
          <div className="space-y-6 lg:col-span-7 lg:col-start-6">
            {c.story.map((para) => (
              <p key={para} className="text-[18px] leading-[1.7] text-ink-2">
                {para}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title={c.principlesTitle} />
        <FeatureCards items={c.principles} />
      </Section>

      <Section tone="surface">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--r-lg)] border border-line bg-line md:grid-cols-4">
          {c.facts.map(([k, v]) => (
            <div key={k} className="bg-surface p-6">
              <dt className="mono-label">{k}</dt>
              <dd className="mt-2 text-[18px] font-medium tracking-[-0.01em] text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <ClosingCTA t={t} />
    </>
  );
}

/* ───────────────────────────── Contact / demo ───────────────────────────── */

export function ContactView({ t }: { t: Site }) {
  const c = t.contact;
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 md:pb-32 md:pt-40">
      <Container>
        <DemoBlock t={t} eyebrow={c.eyebrow} title={c.title} lead={c.lead} h1 />
      </Container>
    </section>
  );
}

/** Standards and laws, inside the Compliance page: how packages work and what organisations load. */
function FrameworksBlock({ t }: { t: Site }) {
  const fw = t.frameworks;
  return (
    <>
      <Section tone="contrast" id="frameworks">
        <SectionHead eyebrow={fw.eyebrow} title={fw.title} lead={fw.lead} />
        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--r-lg)] border border-[var(--band-line)] bg-[var(--band-line)] md:grid-cols-3">
          {fw.how.map((it, i) => (
            <li key={it.title} className="bg-[var(--band)] p-7">
              <span className="font-mono text-[13px] text-[#7fd6ff]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-[19px] font-medium">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-[var(--band-ink-2)]">{it.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead title={fw.groupsTitle} lead={fw.groupsNote} />
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
          {fw.groups.map((g) => (
            <div key={g.name}>
              <p className="mono-label mb-3">{g.name}</p>
              <ul className="divide-y divide-line overflow-hidden rounded-[var(--r-md)] border border-line bg-surface">
                {g.items.map((it) => (
                  <li key={it.name} className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <span className="text-[16px] font-medium tracking-[-0.01em] text-ink">{it.name}</span>
                    <span className="text-right text-[14px] text-ink-2">{it.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
