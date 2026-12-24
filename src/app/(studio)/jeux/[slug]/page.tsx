import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import AnimatedSection from '@/components/AnimatedSection';
import { DISCORD_URL, GAMES, gameBySlug } from '@/lib/games';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return GAMES.filter((g) => g.page).map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = gameBySlug(slug);
  if (!g) return {};
  return pageMetadata({ title: g.name, description: `${g.name} : ${g.tagline} ${g.about[0]}`.slice(0, 300), path: `/jeux/${g.slug}`, image: g.cover.src });
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = gameBySlug(slug);
  if (!g?.page) notFound();
  const { features, shots, portrait, links, facts } = g.page;
  const others = GAMES.filter((o) => o.slug !== g.slug);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: g.name,
    description: g.tagline,
    url: `https://www.tommy-studio.pro/jeux/${g.slug}`,
    image: `https://www.tommy-studio.pro${g.cover.src}`,
    genre: g.genre,
    gamePlatform: g.platforms,
    inLanguage: 'fr',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    publisher: { '@type': 'Organization', name: 'Tommy Studio', url: 'https://www.tommy-studio.pro' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ===== EN-TÊTE ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        <div className={`relative section-container grid items-center gap-10 pt-28 pb-14 sm:pt-36 ${portrait ? 'lg:grid-cols-[1.3fr_1fr]' : 'lg:grid-cols-2'} lg:gap-14`}>
          <div className="text-center lg:text-left">
            <Link href="/#jeux" className="text-xs font-semibold text-muted hover:text-foreground">
              ← Tous nos jeux
            </Link>
            <div className="mt-6 flex items-center justify-center gap-4 lg:justify-start">
              <Image src={g.icon} alt="" width={64} height={64} className="h-16 w-16 rounded-2xl" priority />
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-accent-light">
                {g.status} · {g.platforms.join(' · ')}
              </span>
            </div>
            <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              <span className="gradient-text">{g.name}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">{g.tagline}</p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button href={g.play.href} size="lg" external className="cta-pulse">
                {g.play.label}
              </Button>
              <Button href={DISCORD_URL} variant="secondary" size="lg" external>
                Discord
              </Button>
            </div>
          </div>
          {portrait ? (
            <div className="mx-auto flex w-full max-w-sm justify-center gap-3">
              {shots.slice(0, 2).map((s, i) => (
                <div key={s.src} className={`w-1/2 overflow-hidden rounded-[1.6rem] border border-white/10 bg-surface shadow-2xl shadow-black/50 ${i === 1 ? '-translate-y-6' : 'translate-y-6'}`}>
                  <Image src={s.src} alt={s.alt} width={s.w} height={s.h} priority sizes="200px" className="block w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="gradient-border overflow-hidden rounded-[1.6rem] bg-surface shadow-2xl shadow-black/50 glow">
              <Image src={g.cover.src} alt={g.cover.alt} width={g.cover.w} height={g.cover.h} priority sizes="(min-width: 1024px) 560px, 100vw" className="block aspect-video w-full object-cover" />
            </div>
          )}
        </div>
      </section>

      {/* ===== PRÉSENTATION ===== */}
      <section className="relative section-spacing pt-6">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <AnimatedSection>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Le jeu</span>
              <div className="mt-5 space-y-5 text-base leading-relaxed text-muted">
                {g.about.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <dl className="gradient-border rounded-[1.6rem] bg-surface-light p-7">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 border-b border-border/30 py-3 text-sm last:border-0">
                    <dt className="text-muted">{k}</dt>
                    <dd className="text-right font-semibold text-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== POINTS FORTS ===== */}
      <section className="relative section-spacing bg-surface">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="relative section-container">
          <SectionHeading label="Points forts" title="Ce qui t’attend dans" titleAccent={g.name} />
          <div className={`mt-14 grid gap-5 sm:grid-cols-2 ${features.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
            {features.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.06} className="h-full">
                <div className="h-full rounded-2xl border border-border/30 bg-surface-light p-7">
                  <h3 className="text-base font-bold text-foreground">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{f.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMAGES ===== */}
      <section className="relative section-spacing">
        <div className="section-container">
          <SectionHeading label="Images" title="Captures" titleAccent="du jeu" />
          <div className={`mt-14 grid gap-6 ${portrait ? 'grid-cols-2 sm:grid-cols-3 mx-auto max-w-3xl' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
            {shots.map((s, i) => (
              <AnimatedSection key={s.src} delay={i * 0.05}>
                <figure>
                  <div className="overflow-hidden rounded-2xl border border-border/40 bg-background">
                    <Image src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" sizes={portrait ? '260px' : '(min-width: 1024px) 380px, 100vw'} className="block w-full transition duration-500 hover:scale-[1.03]" />
                  </div>
                  <figcaption className="mt-3 text-xs text-muted">{s.alt}</figcaption>
                </figure>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== JOUER ===== */}
      <section className="relative section-spacing pt-0">
        <div className="section-container">
          <div className="gradient-border relative overflow-hidden rounded-[2rem] bg-surface p-10 text-center sm:p-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Prêt à jouer à <span className="gradient-text">{g.name}</span> ?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base text-muted">Gratuit, sans publicité. Une question ou une idée ? Le Discord est ouvert.</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button href={g.play.href} size="lg" external>
                {g.play.label}
              </Button>
              {links.map((l) => (
                <Button key={l.href} href={l.href} variant="secondary" size="lg" external>
                  {l.label}
                </Button>
              ))}
            </div>
          </div>

          {others.length > 0 && (
            <div className="mt-16">
              <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-muted">Nos autres jeux</p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                {others.map((o) => (
                  <Link key={o.slug} href={`/jeux/${o.slug}`} className="flex items-center gap-4 rounded-2xl border border-border/40 bg-surface-light p-4 pr-6 transition hover:border-accent/40">
                    <Image src={o.icon} alt="" width={48} height={48} className="h-12 w-12 rounded-xl" />
                    <span>
                      <span className="block font-bold text-foreground">{o.name}</span>
                      <span className="block text-xs text-muted">{o.genre}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
