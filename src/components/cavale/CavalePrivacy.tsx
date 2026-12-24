import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { CAVALE_PATHS, type Lang } from '@/lib/cavale';
import { cavaleFonts } from './fonts';
import s from './cavale.module.css';

const MAIL = <a href="mailto:thomas@tommy-studio.pro">thomas@tommy-studio.pro</a>;

type Texts = { title: string; desc: string; heading: string; lead: string; back: string; other: string; sections: [string, ReactNode[]][] };

const TEXTS: Record<Lang, Texts> = {
  fr: {
    title: 'Confidentialité de Cavale',
    desc: 'Ce que le jeu Cavale envoie sur Internet, et pourquoi : parties en ligne, billets, classement, rapports de plantage.',
    heading: 'Confidentialité',
    lead: 'Pas de compte, pas d’e-mail, pas de publicité. Voici tout ce qui sort de ton PC, et pourquoi.',
    back: '← Retour à Cavale',
    other: 'English',
    sections: [
      ['Sur ton PC', ['Réglages, pseudo, statistiques, défis, replays et maps perso restent enregistrés sur ton ordinateur.']],
      [
        'Parties en ligne',
        [
          'Une partie publique apparaît dans la liste des parties (base Supabase, serveurs à Paris) avec son nom, son mode, sa map, le nombre de joueurs et l’adresse IP de l’hôte, pour que les autres puissent la rejoindre. Elle disparaît de la liste 2 minutes après la fin. Les joueurs se connectent à l’hôte, qui voit donc leur adresse IP.',
          'Pour passer les box sans ouvrir de port, le jeu demande ton adresse vue d’Internet à un serveur public (STUN, de Google ou Cloudflare), et quand tu rejoins une partie de la liste, ton adresse IP et ton port publics sont déposés une minute au plus pour que l’hôte puisse t’ouvrir sa box.',
          'Le tchat écrit et le vocal passent par l’hôte : rien n’est enregistré.',
        ],
      ],
      [
        'Billets, classement, tournois et maps',
        [
          'Un identifiant tiré au hasard par ton PC (pas de compte) sert à garder en ligne ton solde de billets et ses mouvements, ton pseudo, ton pays, ta réputation dans chaque format (calculée par le serveur à partir de tes parties classées : format, début, fin et résultat), ton nombre de victoires, tes tournois et les maps que tu publies (avec leurs notes et signalements). Tu peux retirer tes maps toi-même dans le jeu.',
        ],
      ],
      [
        'Achats de billets',
        ['Le paiement se fait sur une page sécurisée de Stripe : Cavale ne voit jamais ta carte. On garde seulement la référence du paiement et le nombre de billets crédités, pour éviter les doubles crédits.'],
      ],
      [
        'Rapports de plantage',
        [
          'Si le jeu plante, un rapport part à Sentry (serveurs en Europe) : version, mode et map, système, carte graphique et fin du journal du jeu, sans ton nom d’utilisateur Windows. Ni pseudo, ni e-mail ; l’adresse IP n’est pas conservée (au plus le pays et la ville qu’on en déduit). Désactivable : Options → Interface → « Envoyer les rapports de plantage ».',
        ],
      ],
      [
        'Anti-abus',
        [
          'Pour bloquer le spam de la liste des parties, des maps et du classement, l’adresse IP est utilisée sous forme d’empreinte anonymisée (avec une clé secrète), effacée au bout de 2 jours.',
          '« Signaler un bug » envoie ton message, le contact que tu choisis d’ajouter (facultatif), ton pseudo, la version du jeu et la fin du journal du jeu, pour corriger le problème.',
        ],
      ],
      ['Mises à jour', ['Le jeu lit le numéro de la dernière version sur ce site, et télécharge les fichiers sur GitHub.']],
      [
        'Tes droits et contact',
        [
          <>Pour faire retirer ton pseudo du classement ou une map, ou pour toute question sur tes données, écris à {MAIL}. Tu peux aussi adresser une réclamation à la CNIL (cnil.fr).</>,
          <>
            Cavale est édité par Tommy Studio : voir les <Link href="/mentions-legales">mentions légales</Link> et la <Link href="/politique-de-confidentialite">confidentialité de ce site</Link>.
          </>,
        ],
      ],
    ],
  },
  en: {
    title: 'Cavale privacy policy',
    desc: 'What the game Cavale sends over the Internet, and why: online games, tickets, leaderboard, crash reports.',
    heading: 'Privacy',
    lead: 'No account, no email, no ads. Here is everything that leaves your PC, and why.',
    back: '← Back to Cavale',
    other: 'Français',
    sections: [
      ['On your PC', ['Settings, nickname, stats, challenges, replays and custom maps stay saved on your computer.']],
      [
        'Online games',
        [
          'A public game shows up in the game list (Supabase database, servers in Paris) with its name, mode, map, player count and the host’s IP address, so others can join. It leaves the list 2 minutes after it ends. Players connect to the host, who therefore sees their IP address.',
          'To get through routers without opening a port, the game asks a public server (STUN, from Google or Cloudflare) for your Internet-facing address, and when you join a game from the list, your public IP address and port are stored for at most one minute so the host can open their router to you.',
          'Text and voice chat go through the host: nothing is recorded.',
        ],
      ],
      [
        'Tickets, leaderboard, tournaments and maps',
        [
          'An identifier randomly generated by your PC (no account) is used to keep your ticket balance and its history online, along with your nickname, country, reputation in each format (calculated by the server from your ranked games: format, start, end and result), number of wins, your tournaments and the maps you publish (with their ratings and reports). You can remove your maps yourself in the game.',
        ],
      ],
      [
        'Ticket purchases',
        ['Payment happens on a secure Stripe page: Cavale never sees your card. We only keep the payment reference and the number of tickets credited, to avoid double credits.'],
      ],
      [
        'Crash reports',
        [
          'If the game crashes, a report goes to Sentry (servers in Europe): version, mode and map, system, graphics card and the end of the game log, without your Windows user name. No nickname, no email; the IP address isn’t kept (at most the country and city derived from it). Can be turned off: Options → Interface → “Send crash reports”.',
        ],
      ],
      [
        'Anti-abuse',
        [
          'To block spam in the game list, maps and leaderboard, the IP address is used as an anonymized fingerprint (with a secret key), deleted after 2 days.',
          '“Report a bug” sends your message, the contact you choose to add (optional), your nickname, the game version and the end of the game log, to fix the problem.',
        ],
      ],
      ['Updates', ['The game reads the latest version number from this website, and downloads the files from GitHub.']],
      [
        'Your rights and contact',
        [
          <>To have your nickname removed from the leaderboard or a map taken down, or for any question about your data, write to {MAIL}. You can also file a complaint with your data protection authority.</>,
          <>
            Cavale is published by Tommy Studio: see the <Link href="/mentions-legales">legal notice</Link> and <Link href="/politique-de-confidentialite">this website’s privacy policy</Link> (both in French).
          </>,
        ],
      ],
    ],
  },
};

export function cavalePrivacyMetadata(lang: Lang): Metadata {
  const t = TEXTS[lang];
  return {
    title: t.title,
    description: t.desc,
    alternates: { canonical: CAVALE_PATHS[lang].privacy, languages: { fr: CAVALE_PATHS.fr.privacy, en: CAVALE_PATHS.en.privacy } },
  };
}

export default function CavalePrivacy({ lang }: { lang: Lang }) {
  const t = TEXTS[lang];
  const other: Lang = lang === 'fr' ? 'en' : 'fr';
  return (
    <div className={`${s.page} ${cavaleFonts}`}>
      <div className={`${s.wrap} ${s.legal}`}>
        <p className={s.crumbs}>
          <Link href={CAVALE_PATHS[lang].page}>{t.back}</Link>
          <Link href={CAVALE_PATHS[other].privacy} hrefLang={other} lang={other}>
            {t.other}
          </Link>
        </p>
        <h1>{t.heading}</h1>
        <p>{t.lead}</p>
        {t.sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            {body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
