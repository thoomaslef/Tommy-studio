import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CAVALE, CAVALE_PATHS, CAVALE_TEXTS, MAPS, nbsp, type Lang } from '@/lib/cavale';
import { DISCORD_URL } from '@/lib/links';
import { cavaleFonts } from './fonts';
import s from './cavale.module.css';

const SITE = 'https://www.tommy-studio.pro';
const IMG = '/jeux/cavale';

export function cavaleMetadata(lang: Lang): Metadata {
  const t = CAVALE_TEXTS[lang];
  const path = CAVALE_PATHS[lang].page;
  const image = { url: `${IMG}/partage.jpg`, width: 1200, height: 630, alt: t.heroAlt };
  return {
    title: { absolute: t.title },
    description: t.desc,
    alternates: { canonical: path, languages: { fr: CAVALE_PATHS.fr.page, en: CAVALE_PATHS.en.page, 'x-default': CAVALE_PATHS.en.page } },
    openGraph: { type: 'website', siteName: 'Tommy Studio', locale: t.locale, url: path, title: t.title, description: t.desc, images: [image] },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc, images: [image.url] },
  };
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12M6 11l6 6 6-6M4 21h16" />
    </svg>
  );
}

/** Remplace {game} et {engine} par les liens de téléchargement. */
function withLinks(text: string, links: Record<string, ReactNode>) {
  return text.split(/(\{\w+\})/).map((part, i) => <span key={i}>{links[part.slice(1, -1)] ?? part}</span>);
}

function Notes({ items, lang }: { items: string[]; lang: Lang }) {
  return (
    <ul className={s.news}>
      {items.map((n) => (
        <li key={n}>{lang === 'fr' ? nbsp(n) : n}</li>
      ))}
    </ul>
  );
}

export default function CavalePage({ lang }: { lang: Lang }) {
  const t = CAVALE_TEXTS[lang];
  const url = `${SITE}${CAVALE_PATHS[lang].page}`;
  const other: Lang = lang === 'fr' ? 'en' : 'fr';
  const [last, ...older] = CAVALE.notes;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'VideoGame',
      name: 'Cavale',
      url,
      image: `${SITE}${IMG}/partage.jpg`,
      description: t.desc,
      inLanguage: ['fr', 'en'],
      genre: 'FPS',
      gamePlatform: 'PC',
      operatingSystem: 'Windows 10, Windows 11',
      applicationCategory: 'Game',
      playMode: ['SinglePlayer', 'MultiPlayer'],
      numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 10 },
      softwareVersion: CAVALE.version,
      downloadUrl: CAVALE.zip,
      fileSize: `${CAVALE.sizeMb} MB`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
      publisher: { '@type': 'Organization', name: 'Tommy Studio', url: SITE },
      sameAs: [DISCORD_URL, CAVALE.itch],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faq.list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];

  return (
    <div className={`${s.page} ${cavaleFonts}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <div className={s.hero}>
        <Image src={`${IMG}/hero.webp`} alt={t.heroAlt} width={1920} height={1080} priority sizes="100vw" className={s.heroImg} />
        <div className={`${s.wrap} ${s.heroText}`}>
          <p className={s.crumbs}>
            <Link href={t.backHref}>{t.back}</Link>
            <Link href={CAVALE_PATHS[other].page} hrefLang={other} lang={other}>
              {t.other}
            </Link>
          </p>
          <h1 className={s.logo}>
            <Image src={`${IMG}/logo.webp`} alt="Cavale" width={900} height={253} priority sizes="470px" />
          </h1>
          <p className={s.camps}>
            <span>{t.unit}</span> <span>{t.vs}</span> <span>{t.resistance}</span>
          </p>
          <p className={s.intro}>{t.intro}</p>
          <div className={s.cta}>
            <a href="#telecharger" className={`${s.btn} ${s.main}`}>
              <DownloadIcon />
              {t.download}
            </a>
            <span className={s.meta}>{t.meta(CAVALE.version, CAVALE.sizeMb)}</span>
          </div>
        </div>
      </div>

      <section id="armes" className={`${s.wrap} ${s.section}`}>
        <h2>{t.weapons.title}</h2>
        <p className={s.lead}>{t.weapons.lead}</p>
        <div className={s.weapons}>
          {t.weapons.main.map((w) => (
            <article key={w.img} className={`${s.weapon} ${s[w.ground] ?? ''}`}>
              <div className={s.scene}>
                <span className={s.tile} />
                <Image src={`${IMG}/armes/${w.img}.webp`} alt="" width={900} height={480} sizes="(min-width: 720px) 380px, 90vw" />
              </div>
              <div className={s.weaponText}>
                <span className={s.tag}>{w.tag}</span>
                <h3>{w.name}</h3>
                <p>{w.text}</p>
                <ul className={s.chips}>
                  {w.chips.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className={s.sub}>{t.weapons.more}</p>
        <div className={s.extras}>
          {t.weapons.extra.map((w) => (
            <div key={w.img} className={s.extra}>
              <Image src={`${IMG}/armes/${w.img}.webp`} alt="" width={900} height={480} sizes="(min-width: 1020px) 190px, 45vw" />
              <div>
                <h3>{w.name}</h3>
                <p>{w.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="modes" className={`${s.wrap} ${s.section}`}>
        <h2>{t.modes.title}</h2>
        <div className={s.modes}>
          {t.modes.list.map((m) => (
            <article key={m.name} className={s.mode}>
              <Image src={`${IMG}/${m.img}`} alt="" width={1280} height={720} sizes="(min-width: 1020px) 560px, 92vw" />
              <div>
                <span className={s.tag}>{m.tag}</span>
                <h3>{m.name}</h3>
                <p>{m.text}</p>
              </div>
            </article>
          ))}
        </div>
        <dl className={s.points}>
          {t.modes.points.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <div className={s.shots}>
          {t.modes.shots.map(([file, caption]) => (
            <figure key={file}>
              <Image src={`${IMG}/${file}`} alt="" width={1280} height={720} sizes="(min-width: 1020px) 780px, 92vw" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="maps" className={`${s.wrap} ${s.section}`}>
        <h2>{t.maps.title}</h2>
        <p className={s.lead}>{t.maps.lead}</p>
        <div className={s.maps}>
          {MAPS.map(([file, name, format, mood]) => (
            <figure key={file}>
              <Image src={`${IMG}/maps/${file}.webp`} alt="" width={768} height={432} sizes="(min-width: 1020px) 290px, 46vw" />
              <figcaption>
                {name[lang]}
                <span>
                  {format} · {mood[lang]}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="nouveautes" className={`${s.wrap} ${s.section}`}>
        <h2>{t.news.title(last.version)}</h2>
        <Notes items={last[lang].slice(0, 6)} lang={lang} />
        {last[lang].length > 6 && (
          <details className={s.more}>
            <summary>{t.news.all}</summary>
            <Notes items={last[lang].slice(6)} lang={lang} />
          </details>
        )}
        {older.length > 0 && (
          <div className={s.older}>
            <h3>{t.news.older}</h3>
            {older.map((n) => (
              <details key={n.version}>
                <summary>
                  {t.news.version} {n.version}
                </summary>
                <Notes items={n[lang]} lang={lang} />
              </details>
            ))}
          </div>
        )}
      </section>

      <section id="telecharger" className={s.get}>
        <div className={s.wrap}>
          <div className={s.getTop}>
            <h2>{t.get.title}</h2>
            <p className={s.lead}>{t.get.lead}</p>
            <div className={s.cta}>
              <a href={CAVALE.zip} className={`${s.btn} ${s.main}`}>
                <DownloadIcon />
                {t.get.button} {CAVALE.version}
              </a>
              <Link href="/#launcher" className={`${s.btn} ${s.ghost}`}>
                {t.get.launcher}
              </Link>
              <a href={CAVALE.itch} target="_blank" rel="noopener" className={`${s.btn} ${s.ghost}`}>
                {t.get.itch}
              </a>
            </div>
          </div>
          <div className={s.cols}>
            <div>
              <h3>{t.get.stepsTitle}</h3>
              <ol className={s.steps}>
                {t.get.steps.map(([a, b]) => (
                  <li key={a}>
                    <strong>{a}</strong> {b}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3>{t.get.specsTitle}</h3>
              <table className={s.specs}>
                <tbody>
                  {t.get.specs(CAVALE.sizeMb).map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <details className={s.blocked}>
            <summary>{t.get.blocked.summary}</summary>
            <p>{t.get.blocked.text}</p>
            <ol>
              {t.get.blocked.steps(CAVALE.engine).map((step) => (
                <li key={step}>
                  {withLinks(step, {
                    game: <a href={CAVALE.zipGodot}>{t.get.blocked.game}</a>,
                    engine: <a href={CAVALE.godot}>{t.get.blocked.engine}</a>,
                  })}
                </li>
              ))}
            </ol>
          </details>
        </div>
      </section>

      <section id="faq" className={`${s.wrap} ${s.section}`}>
        <h2>{t.faq.title}</h2>
        <div className={s.faq}>
          {t.faq.list.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <p className={s.foot}>
          <Link href={CAVALE_PATHS[lang].privacy}>{t.privacyLink}</Link>
          <br />
          {t.credits}
        </p>
      </section>
    </div>
  );
}
