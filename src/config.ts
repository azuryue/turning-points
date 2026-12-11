/**
 * Configuration du site Turning Points.
 * Tout ce qui change d'un environnement à l'autre vit ici.
 */

/** URL publique du site (sans slash final). À changer si un domaine personnalisé est ajouté. */
export const SITE_URL = 'https://turningpoints-by-yueyin.vercel.app';

/** Identifiant du formulaire Tally (https://tally.so/r/<ID>). */
export const TALLY_FORM_ID = 'o9AA5M';

export const TALLY_EMBED_URL = `https://tally.so/embed/${TALLY_FORM_ID}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;
export const TALLY_SHARE_URL = `https://tally.so/r/${TALLY_FORM_ID}`;

/** Outil d'analytics : 'plausible' | 'umami' | 'none'. Aucun cookie dans les trois cas. */
export type AnalyticsProvider = 'plausible' | 'umami' | 'none';
export const ANALYTICS_PROVIDER: AnalyticsProvider = 'none';

/** Plausible : domaine déclaré dans Plausible (ex. "turningpoints.fr"). */
export const PLAUSIBLE_DOMAIN = '';
export const PLAUSIBLE_SRC = 'https://plausible.io/js/script.js';

/** Umami : identifiant du site et URL du script. */
export const UMAMI_WEBSITE_ID = '';
export const UMAMI_SRC = 'https://cloud.umami.is/script.js';

/** Contact RGPD et mentions légales. */
export const CONTACT_EMAIL = 'hello@yueyin.eu';

/** Profil LinkedIn lié depuis le footer. */
export const LINKEDIN_URL = 'https://www.linkedin.com/in/yueyin75/';
