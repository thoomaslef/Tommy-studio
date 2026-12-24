import { Barlow_Condensed, Barlow_Semi_Condensed } from 'next/font/google';

/** Les polices du jeu : titres et libellés. */
const barlow = Barlow_Condensed({ variable: '--font-barlow', subsets: ['latin'], weight: '800', style: 'italic', display: 'swap' });
const barlowSemi = Barlow_Semi_Condensed({ variable: '--font-barlow-semi', subsets: ['latin'], weight: '700', display: 'swap' });

export const cavaleFonts = `${barlow.variable} ${barlowSemi.variable}`;
