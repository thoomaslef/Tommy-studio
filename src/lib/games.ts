/** Les jeux du studio : une fiche par jeu, utilisée par l'accueil, la page du jeu, le plan du site et le launcher. */

export type GameLink = { label: string; href: string };
export type Shot = { src: string; alt: string; w: number; h: number };

export type Game = {
  slug: string;
  name: string;
  /** Une phrase qui donne envie, affichée sur la carte du jeu */
  tagline: string;
  genre: string;
  platforms: string[];
  status: 'Disponible' | 'Accès anticipé' | 'En développement';
  /** Paragraphes de présentation */
  about: string[];
  features: { title: string; text: string }[];
  /** Image de couverture (paysage) */
  cover: Shot;
  icon: string;
  shots: Shot[];
  /** Captures au format téléphone (jeu mobile) : affichées en colonnes */
  portrait?: boolean;
  play: GameLink;
  links: GameLink[];
  /** Petite fiche technique : [libellé, valeur] */
  facts: [string, string][];
  /** Launcher : version Windows à installer (archive de la release, exécutable dans l'archive, adresse
   *  du version.json du jeu pour connaître la dernière version), ou jeu à ouvrir dans le navigateur. */
  windows?: { zip: string; exe: string; versionUrl: string; fallbackVersion: string; sizeMb: number };
  web?: string;
  /** Launcher : couleur du jeu (boutons, titres) et fiche en anglais */
  color: string;
  en: { tagline: string; genre: string; status: string; about: string[] };
};

export const DISCORD_URL = 'https://discord.gg/aj9rHRDNE';

export const GAMES: Game[] = [
  {
    slug: 'cavale',
    name: 'Cavale',
    tagline: 'Le FPS d’arène nerveux : l’Unité contre la Résistance, du duel au 5 contre 5.',
    genre: 'FPS d’arène',
    platforms: ['PC (Windows)'],
    status: 'Accès anticipé',
    about: [
      'Sauter, planer, sprinter, rebondir sur les murs : dans Cavale, tout se joue à l’adresse. Chaque arme dépend du sol sous tes pieds, et les deux camps sont strictement à égalité.',
      'Joue contre des bots, héberge ta partie ou rejoins une partie en ligne jusqu’à 10 joueurs, avec tchat écrit et vocal. Gratuit, sans compte et sans publicité : la boutique ne vend que de l’apparence.',
    ],
    features: [
      { title: 'Quatre modes', text: 'Règlement de comptes en 1v1, Binômes en 2v2, Évasion en 3v3 et le Convoi en 5v5.' },
      { title: 'En ligne', text: 'Parties publiques, tournois de 4 à 16 joueurs, rangs de Bronze à Secrets.' },
      { title: 'Éditeur de maps', text: 'Construis, sculpte et éclaire tes arènes, puis publie-les pour toute la communauté.' },
      { title: 'Studio de replays', text: 'Tes 10 dernières parties enregistrées, à revoir sous tous les angles.' },
      { title: 'Boutique 100 % cosmétique', text: 'Tenues et skins d’armes légendaires, gagnés en jouant. Aucun avantage en partie.' },
      { title: 'Se met à jour tout seul', text: 'Nouvelles maps, armes et tenues à chaque version, sans rien réinstaller.' },
    ],
    cover: { src: '/jeux/cavale/hero.webp', alt: 'Cavale : l’Unité contre la Résistance', w: 1920, h: 1080 },
    icon: '/jeux/cavale/icone.png',
    shots: [
      { src: '/jeux/cavale/convoi.webp', alt: 'Le Convoi, sur la map Gare de Triage', w: 1280, h: 720 },
      { src: '/jeux/cavale/cratere.webp', alt: 'Règlement de comptes sur la map Cratère', w: 1280, h: 720 },
      { src: '/jeux/cavale/legendaire.webp', alt: 'Tenue Étincelle, dans le camp de la Résistance', w: 1280, h: 720 },
      { src: '/jeux/cavale/go.webp', alt: 'Début de manche en Binômes', w: 1280, h: 720 },
      { src: '/jeux/cavale/piliers.webp', alt: 'Règlement de comptes sur la map Pillar', w: 1280, h: 720 },
      { src: '/jeux/cavale/accueil.webp', alt: 'L’accueil du jeu', w: 1280, h: 720 },
    ],
    play: { label: 'Télécharger gratuitement', href: 'https://cavale-nine.vercel.app/#telecharger' },
    links: [
      { label: 'Site du jeu', href: 'https://cavale-nine.vercel.app' },
      { label: 'itch.io', href: 'https://thoomaslef.itch.io/cavale' },
    ],
    windows: {
      zip: 'https://github.com/thoomaslef/cavale/releases/latest/download/Cavale-windows.zip',
      exe: 'Cavale.exe',
      versionUrl: 'https://cavale-nine.vercel.app/version.json',
      fallbackVersion: '0.9.16',
      sizeMb: 201,
    },
    color: '#FFD400',
    en: {
      tagline: 'The fast arena FPS: the Unit against the Resistance, from duels to 5v5.',
      genre: 'Arena FPS',
      status: 'Early access',
      about: [
        'Jump, glide, sprint, bounce off walls: in Cavale, it’s all about skill. Your weapon depends on the ground under your feet, and both factions are perfectly balanced.',
        'Play against bots, host your own game or join one online with up to 10 players, with text and voice chat. Free, no account and no ads: the shop only sells looks.',
      ],
    },
    facts: [
      ['Plateforme', 'Windows 10 / 11'],
      ['Joueurs', '1 à 10, en ligne ou contre des bots'],
      ['Prix', 'Gratuit, sans pay-to-win'],
      ['Langues', 'Français, anglais'],
    ],
  },
  {
    slug: 'kubb-kings',
    name: 'KUBB: Kings',
    tagline: 'Le duel de lancer suédois sur ton téléphone : abats les kubbs adverses, puis le roi.',
    genre: 'Jeu d’adresse',
    platforms: ['Mobile', 'Navigateur'],
    status: 'Disponible',
    about: [
      'Inspiré du Kubb, le jeu de plein air suédois : deux équipes se lancent des bâtons pour abattre les blocs adverses, puis le roi. Un lancer se dose d’un seul geste : la direction donne l’angle, la longueur la puissance, et la courbe de ton glissement donne l’effet.',
      'Joue seul contre l’IA, à deux ou à quatre sur le même téléphone, en tournoi local ou en ligne contre un ami. Rien à installer : le jeu s’ouvre directement dans le navigateur.',
    ],
    features: [
      { title: 'Six modes', text: 'Solo contre l’IA, 1v1 et 2v2 sur le même téléphone, tournoi local, Défi et en ligne.' },
      { title: 'Le Défi', text: 'Un roguelite de 30 manches, de plus en plus dures.' },
      { title: 'Onze terrains', text: 'Glace, sable, colline, rivière… chacun change la glisse et les rebonds. Avec ou sans vent.' },
      { title: 'Parties classées', text: 'Six rangs de trois divisions, et ta progression synchronisée entre appareils.' },
    ],
    cover: { src: '/jeux/kubb-kings/banniere.webp', alt: 'KUBB: Kings sur téléphone', w: 1280, h: 720 },
    icon: '/jeux/kubb-kings/icone.png',
    portrait: true,
    shots: [
      { src: '/jeux/kubb-kings/menu.webp', alt: 'L’accueil de KUBB: Kings', w: 780, h: 1688 },
      { src: '/jeux/kubb-kings/partie.webp', alt: 'Une partie contre l’IA', w: 780, h: 1688 },
      { src: '/jeux/kubb-kings/terrains.webp', alt: 'Le choix du terrain', w: 780, h: 1688 },
    ],
    play: { label: 'Jouer dans le navigateur', href: 'https://thoomaslef.github.io/kubb-kings/' },
    links: [],
    web: 'https://thoomaslef.github.io/kubb-kings/',
    color: '#34D399',
    en: {
      tagline: 'The Swedish throwing duel on your phone: knock down the enemy kubbs, then the king.',
      genre: 'Skill game',
      status: 'Available',
      about: [
        'Inspired by Kubb, the Swedish lawn game: two teams throw sticks to knock down the opposing blocks, then the king. A single swipe does it all: its direction sets the angle, its length the power, and its curve the spin.',
        'Play alone against the AI, with two or four players on the same phone, in a local tournament or online against a friend. Nothing to install: the game opens right in your browser.',
      ],
    },
    facts: [
      ['Plateforme', 'Téléphone (et navigateur)'],
      ['Joueurs', '1 à 4 sur le même téléphone, 2 en ligne'],
      ['Prix', 'Gratuit'],
      ['Installation', 'Aucune : il s’ouvre dans le navigateur'],
    ],
  },
];

export const gameBySlug = (slug: string) => GAMES.find((g) => g.slug === slug);
