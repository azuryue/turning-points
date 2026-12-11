/**
 * Apparition au scroll des éléments [data-reveal] et tracé des [data-draw].
 * Le CSS ne masque ces éléments que si JS est actif et le mouvement autorisé.
 */

const motionOK = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

/**
 * Longueur à l'écran d'un tracé étiré (preserveAspectRatio="none" + non-scaling-stroke) :
 * on échantillonne le chemin dans l'espace écran pour caler stroke-dasharray au pixel près.
 */
function screenLength(path: SVGPathElement): number {
  const ctm = path.getScreenCTM();
  const total = path.getTotalLength();
  if (!ctm || !total) return 4000;
  let len = 0;
  let prev: DOMPoint | null = null;
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const p = path.getPointAtLength((total * i) / steps).matrixTransform(ctm);
    if (prev) len += Math.hypot(p.x - prev.x, p.y - prev.y);
    prev = p;
  }
  return Math.ceil(len) + 2;
}

if (motionOK) {
  document.querySelectorAll<SVGPathElement>('.draw-path').forEach((path) => {
    const l = screenLength(path);
    path.style.strokeDasharray = `${l}`;
    path.style.strokeDashoffset = `${l}`;
    // Une fois tracé, on rend la main au CSS : le trait reste entier au redimensionnement.
    path.addEventListener('transitionend', () => {
      path.style.strokeDasharray = 'none';
    }, { once: true });
  });
}

function show(el: Element) {
  el.classList.add('is-visible');
  el.querySelectorAll<SVGPathElement>('.draw-path').forEach((p) => {
    p.style.strokeDashoffset = '0';
  });
}

const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-draw]');

if (!('IntersectionObserver' in window)) {
  targets.forEach(show);
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          show(entry.target);
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.15 },
  );
  targets.forEach((el) => io.observe(el));
}
