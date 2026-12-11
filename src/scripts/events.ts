import { track, type TrackEvent } from '../lib/track';

/* ------------------------------------------------------------------
   1. Paramètres UTM : conservés dans les liens internes
   ------------------------------------------------------------------ */
const current = new URLSearchParams(window.location.search);
const utm = new URLSearchParams();
current.forEach((value, key) => {
  if (key.startsWith('utm_')) utm.set(key, value);
});

if ([...utm.keys()].length) {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]').forEach((a) => {
    const url = new URL(a.href, window.location.origin);
    utm.forEach((value, key) => {
      if (!url.searchParams.has(key)) url.searchParams.set(key, value);
    });
    a.href = url.pathname + url.search + url.hash;
  });
}

/* ------------------------------------------------------------------
   2. Clics sur les CTA : [data-track="cta_hero_click"]
   ------------------------------------------------------------------ */
document.querySelectorAll<HTMLElement>('[data-track]').forEach((el) => {
  el.addEventListener('click', () => {
    track(el.dataset.track as TrackEvent);
    if (formSection) loadTally();
  });
});

/* ------------------------------------------------------------------
   3. Sections vues à 50 % : [data-track-view="form_viewed"]
      Une section plus haute que l'écran compte comme vue
      dès qu'elle occupe la moitié de la fenêtre.
   ------------------------------------------------------------------ */
if ('IntersectionObserver' in window) {
  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const vh = entry.rootBounds?.height ?? window.innerHeight;
        const half = entry.intersectionRatio >= 0.5 || entry.intersectionRect.height >= vh * 0.5;
        if (entry.isIntersecting && half) {
          track((entry.target as HTMLElement).dataset.trackView as TrackEvent);
          seen.unobserve(entry.target);
        }
      }
    },
    { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
  );
  document.querySelectorAll<HTMLElement>('[data-track-view]').forEach((el) => seen.observe(el));
}

/* ------------------------------------------------------------------
   4. Tally : script chargé à l'approche du formulaire
   ------------------------------------------------------------------ */
let tallyRequested = false;

function loadTally() {
  if (tallyRequested) return;
  tallyRequested = true;

  // Transmet aussi les UTM directement à l'iframe (en plus du relais natif de Tally).
  if ([...utm.keys()].length) {
    document.querySelectorAll<HTMLIFrameElement>('iframe[data-tally-src]').forEach((frame) => {
      const url = new URL(frame.dataset.tallySrc!);
      utm.forEach((value, key) => url.searchParams.set(key, value));
      frame.dataset.tallySrc = url.href;
    });
  }

  const s = document.createElement('script');
  s.src = 'https://tally.so/widgets/embed.js';
  s.async = true;
  s.onload = () => {
    // @ts-expect-error API globale exposée par embed.js
    window.Tally?.loadEmbeds?.();
  };
  document.head.appendChild(s);
}

const formSection = document.getElementById('raconter');
if (formSection) {
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadTally();
          near.disconnect();
        }
      },
      { rootMargin: '900px 0px' },
    );
    near.observe(formSection);
  } else {
    loadTally();
  }
}

/* ------------------------------------------------------------------
   5. Soumission du formulaire Tally
   ------------------------------------------------------------------ */
window.addEventListener('message', (e) => {
  if (typeof e.data === 'string' && e.data.includes('Tally.FormSubmitted')) {
    track('candidature_envoyee');
  }
});
