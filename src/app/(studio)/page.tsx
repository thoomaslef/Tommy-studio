import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import AnimatedSection from '@/components/AnimatedSection';
import { DISCORD_URL, GAMES } from '@/lib/games';
import { LAUNCHER } from '@/lib/launcher';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  description: 'Tommy Studio, studio de jeux vidéo indépendant à Caen : Cavale, le FPS d’arène gratuit sur PC, et KUBB: Kings, le duel de lancer sur téléphone. Gratuits, sans publicité, sans pay-to-win.',
  path: '/',
  shareTitle: 'Tommy Studio — studio de jeux vidéo indépendant',
});

const launcherPoints = [
  'Tous les jeux du studio au même endroit, installés en un clic',
  'Les mises à jour se font toutes seules, pour chaque jeu',
  'Les nouveaux jeux y apparaissent dès leur sortie',
  'Gratuit, léger, sans compte obligatoire',
];

const values = [
  { title: 'Gratuits', text: 'Tous nos jeux se jouent gratuitement. La boutique, quand il y en a une, ne vend que de l’apparence.' },
  { title: 'Sans pay-to-win', text: 'Personne n’achète la victoire : seul ton niveau compte.' },
  { title: 'Mis à jour souvent', text: 'Nouvelles maps, modes et tenues à chaque version, en écoutant les joueurs sur Discord.' },
];

export default function Home() {
  const [cavale, kubb] = GAMES;
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        <div className="relative section-container grid items-center gap-10 pt-28 pb-16 sm:gap-14 sm:pt-40 sm:pb-20 lg:grid-cols-2 lg:gap-12">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-accent-light sm:px-5 sm:py-2 sm:text-xs">
              Studio de jeux vidéo indépendant
            </span>
            <h1 className="mt-5 text-[2.25rem] font-extrabold leading-[1.08] tracking-tight text-foreground sm:mt-8 sm:text-6xl">
              Des jeux faits avec soin,
              <br />
              <span className="gradient-text">gratuits et sans pay-to-win.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:mt-7 sm:text-lg lg:mx-0">
              Tommy Studio crée des jeux à jouer entre amis : un FPS d’arène nerveux sur PC, un duel d’adresse sur téléphone, et d’autres à venir.
            </p>
            <div className="mt-6 flex flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:justify-center sm:gap-4 lg:justify-start">
              <Button href="/#jeux" size="lg" className="cta-pulse">
                Découvrir nos jeux
              </Button>
              <Button href={DISCORD_URL} variant="secondary" size="lg" external>
                Rejoindre le Discord
              </Button>
            </div>
            <p className="mt-4 text-xs tracking-wide text-muted sm:mt-5">
              <strong className="text-foreground">{GAMES.length} jeux</strong> · gratuits · sans publicité
            </p>
          </div>

          {/* Visuel : Cavale en grand, KUBB: Kings sur un téléphone par-dessus */}
          <div className="relative mx-auto w-full max-w-xl pb-10 sm:pb-16">
            <Link href={`/jeux/${cavale.slug}`} className="block gradient-border overflow-hidden rounded-[1.6rem] bg-surface shadow-2xl shadow-black/50 glow">
              <Image src={cavale.cover.src} alt={cavale.cover.alt} width={cavale.cover.w} height={cavale.cover.h} priority sizes="(min-width: 1024px) 560px, 100vw" className="block aspect-video w-full object-cover" />
            </Link>
            <Link
              href={`/jeux/${kubb.slug}`}
              className="absolute -bottom-2 right-3 w-[28%] overflow-hidden rounded-[1.4rem] border border-white/10 bg-surface shadow-2xl shadow-black/60 animate-float-slow sm:right-6"
            >
              <Image src={kubb.shots[0].src} alt={kubb.shots[0].alt} width={kubb.shots[0].w} height={kubb.shots[0].h} sizes="160px" className="block w-full" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== NOS JEUX ===== */}
      <section id="jeux" className="relative section-spacing scroll-mt-24">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
        <div className="section-container">
          <SectionHeading label="Nos jeux" title="Choisis ta" titleAccent="prochaine partie" description="Chaque jeu a sa page : présentation, images, et le bouton pour jouer tout de suite." />
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {GAMES.map((g, i) => (
              <AnimatedSection key={g.slug} delay={i * 0.1} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-border/40 bg-surface-light transition hover:border-accent/40">
                  <Link href={`/jeux/${g.slug}`} className="relative block overflow-hidden bg-background">
                    <Image
                      src={g.cover.src}
                      alt={g.cover.alt}
                      width={g.cover.w}
                      height={g.cover.h}
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-background/80 px-3 py-1 text-[11px] font-semibold text-accent-light backdrop-blur">
                      {g.status}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center gap-4">
                      <Image src={g.icon} alt="" width={56} height={56} className="h-14 w-14 rounded-2xl" />
                      <div>
                        <h3 className="text-2xl font-extrabold text-foreground">{g.name}</h3>
                        <p className="text-xs uppercase tracking-[0.15em] text-muted">
                          {g.genre} · {g.platforms.join(' · ')}
                        </p>
                      </div>
                    </div>
                    <p className="mt-5 flex-1 text-sm leading-relaxed text-muted">{g.tagline}</p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Button href={g.play.href} size="sm" external>
                        {g.play.label}
                      </Button>
                      <Button href={`/jeux/${g.slug}`} variant="secondary" size="sm">
                        Voir le jeu
                      </Button>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LAUNCHER ===== */}
      <section id="launcher" className="relative section-spacing scroll-mt-24 bg-surface">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="relative section-container">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimatedSection direction="left">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Nouveau</span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Le launcher <span className="gradient-text">Tommy Studio</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted">
                Une seule application pour installer, lancer et mettre à jour tous nos jeux sur PC. Tu joues à Cavale ? Tu découvriras les prochains jeux du studio dès leur sortie.
              </p>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <Button href={LAUNCHER.setup} size="lg">
                  Télécharger le launcher
                </Button>
                <span className="whitespace-nowrap text-xs text-muted">
                  Windows 10 / 11 · {LAUNCHER.sizeMb} Mo · version {LAUNCHER.version}
                </span>
              </div>
              <ul className="mt-8 space-y-4">
                {launcherPoints.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted">
                    <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.1}>
              <div className="gradient-border rounded-[2rem] bg-surface-light p-8 glow sm:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Windows 10 / 11</p>
                <div className="mt-6 space-y-3">
                  {GAMES.map((g) => (
                    <div key={g.slug} className="flex items-center gap-4 rounded-2xl border border-border/40 bg-background/60 p-3">
                      <Image src={g.icon} alt="" width={44} height={44} className="h-11 w-11 rounded-xl" />
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-foreground">{g.name}</p>
                        <p className="truncate text-xs text-muted">{g.genre}</p>
                      </div>
                      <span className="rounded-full bg-accent-dark/80 px-4 py-1.5 text-xs font-semibold text-white">Jouer</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-4 rounded-2xl border border-dashed border-border/60 p-3 text-sm text-muted">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/50 text-lg">+</span>
                    Les prochains jeux du studio
                  </div>
                </div>
                <p className="mt-8 text-center text-xs leading-relaxed text-muted">
                  Lance TommyLauncher-Setup.exe : l&apos;installation prend quelques secondes, sans droits administrateur. Si Windows affiche
                  « Windows a protégé votre ordinateur », clique sur « Informations complémentaires » puis « Exécuter quand même ».
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== VALEURS ===== */}
      <section className="relative section-spacing">
        <div className="section-container">
          <SectionHeading label="Notre façon de faire" title="Des jeux pour" titleAccent="les joueurs" />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-border/30 bg-surface-light p-7">
                  <span className="text-5xl font-black gradient-text opacity-40 leading-none">{i + 1}</span>
                  <h3 className="mt-5 text-base font-bold text-foreground">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{v.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== À PROPOS ===== */}
      <section className="relative section-spacing bg-surface">
        <div className="section-container">
          <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[auto_1fr]">
            <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-3xl border border-accent/20">
              <Image src="/Images/Thomas_profil.png" alt="Thomas Lefevre, fondateur de Tommy Studio" fill className="object-cover object-top" sizes="176px" />
            </div>
            <AnimatedSection>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Derrière Tommy Studio</span>
              <h2 className="mt-4 text-2xl font-extrabold text-foreground sm:text-3xl">Un développeur indépendant, à Caen</h2>
              <p className="mt-5 text-base leading-relaxed text-muted">
                Je m’appelle Thomas. Je conçois, développe et mets à jour moi-même chaque jeu du studio, avec l’aide des joueurs : une idée, un bug, une map
                que tu voudrais voir ? Passe sur le Discord, c’est moi qui te réponds.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <a href={DISCORD_URL} target="_blank" rel="noopener" className="rounded-full bg-[#5865f2] px-5 py-2.5 font-semibold text-white hover:bg-[#4752c4]">
                  Rejoindre le Discord
                </a>
                <a href="mailto:thomas@tommy-studio.pro" className="rounded-full border border-border/50 px-5 py-2.5 text-muted hover:text-foreground">
                  thomas@tommy-studio.pro
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative section-spacing">
        <div className="section-container">
          <div className="gradient-border relative overflow-hidden rounded-[2rem] bg-surface p-10 text-center sm:p-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Prêt à jouer ?
              <br />
              <span className="gradient-text">C’est gratuit.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base text-muted">Lance une partie de Cavale sur ton PC, ou de KUBB: Kings sur ton téléphone.</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button href={cavale.play.href} size="lg" external>
                Télécharger Cavale
              </Button>
              <Button href={kubb.play.href} variant="secondary" size="lg" external>
                Jouer à KUBB: Kings
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
