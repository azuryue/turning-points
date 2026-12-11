/**
 * Apparition au scroll des éléments [data-reveal] et tracé des [data-draw].
 * Le CSS ne masque ces éléments que si JS est actif et le mouvement autorisé.
 */
const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-draw]');

if (!('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.15 },
  );
  targets.forEach((el) => io.observe(el));
}
