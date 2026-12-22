import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = pageMetadata({
  title: 'Politique de confidentialité',
  description: 'Protection des données personnelles sur tommy-studio.pro, conformément au RGPD.',
  path: '/politique-de-confidentialite',
});

const sections = [
  {
    title: '1. Responsable du traitement',
    body: <p>Thomas Lefevre, entrepreneur individuel (Tommy Studio) — SIRET 10108233700011 — 7 boulevard Leroy, 14000 Caen, France — thomas@tommy-studio.pro.</p>,
  },
  {
    title: '2. Ce site ne collecte pas de données personnelles',
    body: (
      <>
        <p>Le site tommy-studio.pro présente nos jeux. Il n’a ni compte, ni formulaire, ni cookie publicitaire ou de suivi.</p>
        <p>
          Pour connaître sa fréquentation, nous utilisons la mesure d’audience de notre hébergeur (Vercel Web Analytics). Elle fonctionne <strong>sans cookie</strong> et ne
          permet pas de vous identifier : elle compte seulement les pages vues, le pays et le type d’appareil.
        </p>
        <p>Si vous nous écrivez par email, votre message et votre adresse servent uniquement à vous répondre.</p>
      </>
    ),
  },
  {
    title: '3. Nos jeux',
    body: (
      <p>
        Chaque jeu a sa propre politique de confidentialité, accessible depuis le jeu ou son site (par exemple pour Cavale :{' '}
        <a href="https://cavale-nine.vercel.app/confidentialite/" target="_blank" rel="noopener" className="text-accent hover:text-accent-light">
          cavale-nine.vercel.app/confidentialite
        </a>
        ). Les liens vers les jeux, Discord ou itch.io mènent vers des sites qui ont leurs propres règles.
      </p>
    ),
  },
  {
    title: '4. Hébergement',
    body: <p>Le site est hébergé par Vercel Inc. (340 Pine Street Suite 401, San Francisco, CA 94104, États-Unis), qui traite les journaux techniques de connexion nécessaires au fonctionnement du site.</p>,
  },
  {
    title: '5. Vos droits',
    body: (
      <p>
        Vous pouvez demander l’accès, la rectification ou la suppression de vos données, ou vous opposer à leur traitement, en écrivant à thomas@tommy-studio.pro. Vous pouvez aussi
        adresser une réclamation à la CNIL (cnil.fr).
      </p>
    ),
  },
];

export default function PolitiqueConfidentialitePage() {
  return <LegalPage eyebrow="Vos données" title="Politique de confidentialité" updated="22 décembre 2026" sections={sections} />;
}
