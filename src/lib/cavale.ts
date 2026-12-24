/** Tout ce que le site dit de Cavale : version publiée (public/jeux/cavale/version.json) et textes de la page, en français et en anglais.
 *  Nouvelle version du jeu : node scripts/cavale-version.mjs (voir ce fichier). */
import release from '../../public/jeux/cavale/version.json';

export type Lang = 'fr' | 'en';

const RELEASES = 'https://github.com/thoomaslef/cavale/releases';

/** Espaces insécables du français : jamais de « : » ou de « » » seul en début de ligne. */
export const nbsp = (t: string) => t.replace(/« /g, '«\u00a0').replace(/ ([»:;?!%])/g, '\u00a0$1');

export const CAVALE = {
  version: release.version,
  sizeMb: release.taille_mo,
  sha256: release.sha256_zip,
  /** Nouveautés, la version la plus récente d'abord. */
  notes: release.notes,
  zip: `${RELEASES}/latest/download/Cavale-windows.zip`,
  /** Archive de cette version précise : « latest » peut déjà pointer sur la suivante. */
  zipExact: `${RELEASES}/download/v${release.version}/Cavale-windows.zip`,
  zipGodot: `${RELEASES}/latest/download/Cavale-windows-godot.zip`,
  godot: `https://github.com/godotengine/godot/releases/download/${release.moteur}-stable/Godot_v${release.moteur}-stable_win64.exe.zip`,
  engine: release.moteur,
  itch: 'https://thoomaslef.itch.io/cavale',
};

/** Adresses de la page et de la confidentialité dans chaque langue. */
export const CAVALE_PATHS = {
  fr: { page: '/jeux/cavale', privacy: '/jeux/cavale/confidentialite' },
  en: { page: '/en/games/cavale', privacy: '/en/games/cavale/privacy' },
} as const;

type Bi = Record<Lang, string>;

/** Maps officielles : [image, nom, format, ambiance] */
export const MAPS: [string, Bi, string, Bi][] = [
  ['cratere', { fr: 'Cratère', en: 'Crater' }, '1v1', { fr: 'orage', en: 'storm' }],
  ['fosse', { fr: 'Fosse', en: 'The Pit' }, '1v1', { fr: 'nuit étoilée', en: 'starry night' }],
  ['passerelles', { fr: 'Passerelles', en: 'Walkways' }, '1v1', { fr: 'plein soleil', en: 'full sun' }],
  ['piliers', { fr: 'Pillar', en: 'Pillar' }, '1v1', { fr: 'coucher de soleil', en: 'sunset' }],
  ['forest', { fr: 'Forest', en: 'Forest' }, '1v1', { fr: 'crépuscule', en: 'dusk' }],
  ['terrasses', { fr: 'Terrasses', en: 'Terraces' }, '1v1', { fr: 'matin brumeux', en: 'misty morning' }],
  ['medina', { fr: 'La Médina', en: 'The Medina' }, '2v2', { fr: 'matin', en: 'morning' }],
  ['crash', { fr: 'Crash', en: 'Crash' }, '2v2', { fr: 'coucher de soleil', en: 'sunset' }],
  ['bastion', { fr: 'Bastion', en: 'Bastion' }, '3v3', { fr: 'ciel de braise', en: 'ember sky' }],
  ['samtenkul', { fr: 'Castel', en: 'Castel' }, '3v3', { fr: 'nuit aux braseros', en: 'night, lit by braziers' }],
  ['vieux_port', { fr: 'Le Vieux Port', en: 'The Old Port' }, '5v5', { fr: 'couchant', en: 'sunset' }],
  ['triage', { fr: 'La Gare de Triage', en: 'The Rail Yard' }, '5v5', { fr: 'couchant', en: 'sunset' }],
];

const fr = {
  locale: 'fr_FR',
  title: 'Cavale : FPS d’arène gratuit sur PC, du 1v1 au 5v5',
  desc: 'Cavale, FPS d’arène nerveux et gratuit sur Windows : l’Unité contre la Résistance, du 1 contre 1 au 5 contre 5, parties en ligne jusqu’à 10 joueurs, rangs, tournois et éditeur de maps. Sans pay-to-win.',
  heroAlt: 'Un rebelle au lance-roquettes face à un agent de l’Unité armé d’un Railgun, dans une rue de banlieue la nuit',
  back: '← Tous nos jeux',
  backHref: '/#jeux',
  other: 'English',
  unit: 'L’Unité',
  vs: 'contre',
  resistance: 'la Résistance',
  intro: 'Sauter, planer, sprinter, rebondir sur les murs : tout se joue à l’adresse, et les deux camps sont strictement à égalité.',
  download: 'Télécharger pour Windows',
  meta: (v: string, mo: number) => `Gratuit · version ${v} · ${mo} Mo · Windows 10 / 11`,
  weapons: {
    title: 'Le sol choisit ton arme',
    lead: 'Pas d’inventaire, pas de menu d’achat : ton arme change avec ce que tu as sous les pieds. Te placer, c’est déjà choisir comment tu te bats.',
    main: [
      { img: 'roquette', ground: 'normal', tag: 'Sol normal', name: 'Lance-roquettes', text: 'Vise les pieds : l’explosion fait le reste, même quand tu rates de peu.', chips: ['4 roquettes', '1 toutes les 0,8 s'] },
      { img: 'railgun', ground: 'blue', tag: 'Dalles bleues', name: 'Railgun', text: 'Un tir instantané à la lunette, du point haut. Un seul : ne le rate pas.', chips: ['1 tir', '2,5 s de recharge'] },
      { img: 'nova', ground: 'violet', tag: 'Dalles violettes', name: 'Nova', text: 'Des orbes de plasma qui rebondissent, puis explosent en grand.', chips: ['2 orbes', 'gros rayon'] },
    ],
    more: 'À ramasser sur les maps',
    extra: [
      { img: 'katana', name: 'Katana', text: 'Bondis, tranche, et renvoie les tirs au bon moment.' },
      { img: 'tempete', name: 'Tempête', text: 'Fusil d’assaut, 30 balles.' },
      { img: 'arc', name: 'Canon Arc', text: 'Un arc électrique qui s’accroche à la cible.' },
    ],
  },
  modes: {
    title: 'Quatre modes, du duel au 5 contre 5',
    list: [
      { tag: '1 contre 1', img: 'maps/cratere.webp', name: 'Règlement de comptes', text: 'Duel à 3 vies pendant que le gaz lacrymo referme l’arène.' },
      { tag: '2 contre 2', img: 'maps/medina.webp', name: 'Binômes', text: 'Contrôle de la map : armes et objets à ramasser.' },
      { tag: '3 contre 3', img: 'maps/bastion.webp', name: 'Évasion', text: 'Un évadé surarmé contre trois gardiens : atteindre le poteau ou tomber.' },
      { tag: '5 contre 5', img: 'maps/triage.webp', name: 'Le Convoi', text: 'Escorte le train de lingots jusqu’à l’arrivée… ou arrête-le.' },
    ],
    points: [
      ['En ligne ou contre des bots', 'Jusqu’à 10 joueurs et 8 spectateurs, tchat écrit et vocal. Seul, l’Académie sert à s’entraîner.'],
      ['Rangs et tournois', 'Un rang par format, de Bronze à Secrets, et des tournois de 4 à 16 joueurs.'],
      ['Boutique 100 % cosmétique', 'Tenues et skins d’armes, gagnés en jouant. Aucun avantage en partie.'],
      ['Studio de replays', 'Tes 10 dernières parties enregistrées, à revoir sous tous les angles.'],
    ],
    shots: [
      ['convoi.webp', 'Le Convoi, à la Gare de Triage'],
      ['cratere.webp', 'Règlement de comptes, au Cratère'],
      ['legendaire.webp', 'Étincelle, une tenue légendaire de la Résistance'],
    ],
  },
  maps: {
    title: 'Douze maps, douze ambiances',
    lead: 'Chaque map a son ciel et sa lumière. Et l’éditeur intégré te laisse construire les tiennes, puis les publier pour toute la communauté.',
  },
  news: { title: (v: string) => `Quoi de neuf dans la ${v}`, all: 'Voir toute la liste', older: 'Les versions d’avant', version: 'Version' },
  get: {
    title: 'Prêt à cavaler ?',
    lead: 'Gratuit, sans compte, sans publicité. Le jeu se met à jour tout seul.',
    button: 'Télécharger Cavale',
    launcher: 'Avec notre launcher',
    itch: 'Aussi sur itch.io',
    stepsTitle: 'Installer et jouer',
    steps: [
      ['Télécharge le zip et dézippe-le', '(clic droit → Extraire tout).'],
      ['Lance Cavale.exe.', 'Si Windows affiche « Windows a protégé votre ordinateur », clique sur « Informations complémentaires » puis « Exécuter quand même » : c’est normal pour un petit jeu indépendant non signé.'],
      ['Choisis ton pseudo', 'et lance une partie contre des bots, ou rejoins une partie en ligne depuis « Jouer ».'],
      ['Pour héberger :', 'la première fois, coche « Réseaux privés » et « Réseaux publics » quand Windows le demande. Le jeu ouvre le port de ta box tout seul (UPnP) ; sinon, ouvre le port 24680 en UDP vers ton PC.'],
    ],
    specsTitle: 'Configuration requise',
    specs: (mo: number): [string, string][] => [
      ['Système', 'Windows 10 ou 11, 64 bits'],
      ['Processeur', 'Double cœur 2 GHz (quadricœur conseillé)'],
      ['Mémoire', '4 Go (8 Go conseillés)'],
      ['Carte graphique', 'Puce intégrée Intel ou AMD récente en qualité basse ; GTX 1050 / RX 560 ou mieux en qualité haute'],
      ['Espace disque', `${mo} Mo`],
      ['Réseau', 'Internet pour jouer en ligne ; hors ligne contre des bots'],
      ['Langues', 'Français, anglais'],
    ],
    blocked: {
      summary: 'Windows bloque Cavale.exe (« Contrôle intelligent des applications ») ?',
      text: 'Windows 11 bloque les programmes qui ne sont pas signés par un éditeur reconnu, sans bouton pour passer outre. Solution gratuite, sans rien désactiver : lancer le jeu avec le moteur Godot officiel, qui est signé.',
      game: 'Cavale pour Godot',
      engine: 'le moteur Godot',
      steps: (v: string) => [
        'Télécharge {game} et dézippe-le : tu obtiens un dossier Cavale avec Cavale.pck.',
        `Télécharge {engine} ${v} (exactement cette version) et ouvre le zip.`,
        `Copie Godot_v${v}-stable_win64.exe dans le dossier Cavale, à côté de Cavale.pck.`,
        'Renomme-le en Cavale.exe (même nom que le .pck, sinon c’est l’éditeur Godot qui s’ouvre).',
        'Double-clique sur Cavale.exe : le jeu se lance, et tu peux jouer en ligne avec tout le monde.',
      ],
    },
  },
  faq: {
    title: 'Questions fréquentes',
    list: [
      ['Cavale est-il vraiment gratuit ?', 'Oui : gratuit, sans compte et sans publicité. La boutique ne vend que de l’apparence (tenues, skins d’armes) contre des billets gagnés en jouant ; on peut aussi acheter des billets, mais ça ne donne aucun avantage en partie.'],
      ['Sur quels systèmes tourne Cavale ?', 'Sur Windows 10 et 11 (64 bits). Il n’y a pas encore de version Mac ou Linux.'],
      ['Peut-on jouer à plusieurs ?', 'Oui : en ligne jusqu’à 10 joueurs dans des parties publiques ou privées, sur le même wifi, ou seul contre des bots.'],
      ['Windows dit que l’éditeur est inconnu, c’est normal ?', 'Oui, c’est le cas de beaucoup de petits jeux indépendants qui ne sont pas signés. Clique sur « Informations complémentaires » puis « Exécuter quand même ». Si Windows 11 ne propose pas ce bouton, une solution est expliquée sous le téléchargement.'],
      ['Le jeu marche-t-il à la manette ?', 'Oui, toutes les actions se jouent à la manette, et toutes les touches se changent dans les options.'],
      ['Comment signaler un bug ?', 'Avec le bouton « Signaler un bug » en bas de l’écran d’accueil du jeu : ton message part directement, avec les informations techniques utiles.'],
    ] as [string, string][],
  },
  privacyLink: 'Confidentialité de Cavale',
  credits: 'Personnages et décors : Quaternius (CC0) · Bâtiments et décors : Kenney et KayKit (CC0) · Armes, tenues et objets : Meshy AI et Tripo · Illustrations : Higgsfield · Drapeaux : flag-icons (MIT) · Polices : Inter et Barlow (OFL) · Moteur : Godot',
};

const en: typeof fr = {
  locale: 'en_US',
  title: 'Cavale: free arena FPS for PC, 1v1 to 5v5',
  desc: 'Cavale is a fast, free arena FPS for Windows: the Unit against the Resistance, from 1v1 to 5v5, online games with up to 10 players, ranks, tournaments and a map editor. No pay-to-win.',
  heroAlt: 'A rebel with a rocket launcher facing a Unit officer armed with a Railgun, in a suburban street at night',
  back: '← All our games (in French)',
  backHref: '/#jeux',
  other: 'Français',
  unit: 'The Unit',
  vs: 'vs',
  resistance: 'the Resistance',
  intro: 'Jump, glide, sprint, bounce off walls: it’s all about skill, and both factions are perfectly balanced.',
  download: 'Download for Windows',
  meta: (v, mo) => `Free · version ${v} · ${mo} MB · Windows 10 / 11`,
  weapons: {
    title: 'The ground picks your weapon',
    lead: 'No inventory, no buy menu: your weapon changes with what’s under your feet. Where you stand is how you fight.',
    main: [
      { img: 'roquette', ground: 'normal', tag: 'Normal ground', name: 'Rocket launcher', text: 'Aim at their feet: the blast does the rest, even on a near miss.', chips: ['4 rockets', '1 every 0.8 s'] },
      { img: 'railgun', ground: 'blue', tag: 'Blue tiles', name: 'Railgun', text: 'One instant scoped shot from the high ground. Just one: make it count.', chips: ['1 shot', '2.5 s reload'] },
      { img: 'nova', ground: 'violet', tag: 'Purple tiles', name: 'Nova', text: 'Plasma orbs that bounce, then blow up big.', chips: ['2 orbs', 'wide blast'] },
    ],
    more: 'Up for grabs on the maps',
    extra: [
      { img: 'katana', name: 'Katana', text: 'Lunge in, slice, and deflect shots with good timing.' },
      { img: 'tempete', name: 'Storm', text: 'Assault rifle, 30 rounds.' },
      { img: 'arc', name: 'Arc Cannon', text: 'An electric arc that latches onto its target.' },
    ],
  },
  modes: {
    title: 'Four modes, from duels to 5v5',
    list: [
      { tag: '1v1', img: 'maps/cratere.webp', name: 'Showdown', text: 'A 3-life duel while tear gas closes in on the arena.' },
      { tag: '2v2', img: 'maps/medina.webp', name: 'Duos', text: 'Map control: weapons and items to pick up.' },
      { tag: '3v3', img: 'maps/bastion.webp', name: 'Escape', text: 'One heavily armed escapee against three guards: reach the post or fall.' },
      { tag: '5v5', img: 'maps/triage.webp', name: 'The Convoy', text: 'Escort the gold train to the finish… or stop it.' },
    ],
    points: [
      ['Online or against bots', 'Up to 10 players and 8 spectators, with text and voice chat. On your own, train in the Academy.'],
      ['Ranks and tournaments', 'One rank per format, from Bronze to Secrets, and tournaments for 4 to 16 players.'],
      ['A 100% cosmetic shop', 'Outfits and weapon skins, earned by playing. No in-game advantage.'],
      ['Replay studio', 'Your last 10 games recorded, to rewatch from every angle.'],
    ],
    shots: [
      ['convoi.webp', 'The Convoy, at the Rail Yard'],
      ['cratere.webp', 'Showdown, at Crater'],
      ['legendaire.webp', 'Spark, a legendary Resistance outfit'],
    ],
  },
  maps: {
    title: 'Twelve maps, twelve moods',
    lead: 'Every map has its own sky and light. And the built-in editor lets you build your own, then publish them for the whole community.',
  },
  news: { title: (v) => `What’s new in ${v}`, all: 'See the full list', older: 'Previous versions', version: 'Version' },
  get: {
    title: 'Ready to run?',
    lead: 'Free, no account, no ads. The game updates itself.',
    button: 'Download Cavale',
    launcher: 'With our launcher (page in French)',
    itch: 'Also on itch.io',
    stepsTitle: 'Install and play',
    steps: [
      ['Download the zip and unzip it', '(right click → Extract All).'],
      ['Run Cavale.exe.', 'If Windows shows “Windows protected your PC”, click “More info” then “Run anyway”: that’s normal for a small unsigned indie game.'],
      ['Choose your nickname', 'and start a game against bots, or join an online game from “Play”.'],
      ['To host:', 'the first time, check “Private networks” and “Public networks” when Windows asks. The game opens your router’s port by itself (UPnP); otherwise, forward UDP port 24680 to your PC.'],
    ],
    specsTitle: 'System requirements',
    specs: (mo) => [
      ['OS', 'Windows 10 or 11, 64-bit'],
      ['Processor', 'Dual core 2 GHz (quad core recommended)'],
      ['Memory', '4 GB (8 GB recommended)'],
      ['Graphics', 'Recent Intel or AMD integrated graphics on low quality; GTX 1050 / RX 560 or better on high quality'],
      ['Storage', `${mo} MB`],
      ['Network', 'Internet to play online; offline against bots'],
      ['Languages', 'English, French'],
    ],
    blocked: {
      summary: 'Windows blocks Cavale.exe (“Smart App Control”)?',
      text: 'Windows 11 can block programs that aren’t signed by a known publisher, with no button to bypass it. Free fix, without turning anything off: run the game with the official Godot engine, which is signed.',
      game: 'Cavale for Godot',
      engine: 'the Godot engine',
      steps: (v) => [
        'Download {game} and unzip it: you get a Cavale folder with Cavale.pck.',
        `Download {engine} ${v} (exactly this version) and open the zip.`,
        `Copy Godot_v${v}-stable_win64.exe into the Cavale folder, next to Cavale.pck.`,
        'Rename it to Cavale.exe (same name as the .pck, otherwise the Godot editor opens).',
        'Double-click Cavale.exe: the game starts, and you can play online with everyone.',
      ],
    },
  },
  faq: {
    title: 'Frequently asked questions',
    list: [
      ['Is Cavale really free?', 'Yes: free, no account and no ads. The shop only sells looks (outfits, weapon skins) for tickets earned by playing; you can also buy tickets, but they give no in-game advantage.'],
      ['What systems does Cavale run on?', 'Windows 10 and 11 (64-bit). There’s no Mac or Linux version yet.'],
      ['Can I play with friends?', 'Yes: online with up to 10 players in public or private games, on the same wifi, or alone against bots.'],
      ['Windows says the publisher is unknown, is that normal?', 'Yes, that’s the case for many small unsigned indie games. Click “More info” then “Run anyway”. If Windows 11 doesn’t show that button, there’s a fix explained below the download.'],
      ['Does the game support controllers?', 'Yes, every action can be played with a controller, and every key can be rebound in the options.'],
      ['How do I report a bug?', 'With the “Report a bug” button at the bottom of the game’s home screen: your message is sent directly, with the useful technical details.'],
    ],
  },
  privacyLink: 'Cavale privacy policy',
  credits: 'Characters and props: Quaternius (CC0) · Buildings and props: Kenney and KayKit (CC0) · Weapons, outfits and objects: Meshy AI and Tripo · Illustrations: Higgsfield · Flags: flag-icons (MIT) · Fonts: Inter and Barlow (OFL) · Engine: Godot',
};

export const CAVALE_TEXTS: Record<Lang, typeof fr> = { fr, en };
