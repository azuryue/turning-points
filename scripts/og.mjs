/**
 * Génère public/apple-touch-icon.png (180×180) à partir du favicon.
 * Usage : npm run og
 *
 * L'image de partage public/og.png (1200×630) est dessinée dans scripts/og.svg.
 * Elle est exportée depuis un navigateur, pour que le logotype soit rendu
 * en Instrument Serif (sharp/librsvg ne charge pas les polices web) :
 * ouvrir le site en local, afficher scripts/og.svg à 1200×630 et faire une capture.
 */
import { join, resolve } from 'node:path';
import sharp from 'sharp';

const root = resolve(import.meta.dirname, '..');

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#F4EFE6"/>
  <path d="M3 21.5 H14 C17.5 21.5 18.5 11.5 23.5 10 L29.5 9.5" fill="none" stroke="#1A1A1A" stroke-width="2" stroke-linecap="round"/>
  <circle cx="14" cy="21.5" r="3.6" fill="#C8553D"/>
</svg>`;

await sharp(Buffer.from(icon)).png().toFile(join(root, 'public/apple-touch-icon.png'));
console.log('apple-touch-icon.png généré.');
