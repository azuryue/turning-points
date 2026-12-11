import { ANALYTICS_PROVIDER } from '../config';

export type TrackEvent =
  | 'cta_hero_click'
  | 'cta_header_click'
  | 'storyboard_scrolled'
  | 'form_viewed'
  | 'candidature_envoyee';

declare global {
  interface Window {
    plausible?: (event: string, options?: Record<string, unknown>) => void;
    umami?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

/**
 * Envoie un événement à l'outil d'analytics configuré dans src/config.ts.
 * Sans cookie. Ne lève jamais d'erreur : la mesure ne doit pas casser la page.
 */
export function track(eventName: TrackEvent): void {
  try {
    if (ANALYTICS_PROVIDER === 'plausible') {
      window.plausible?.(eventName);
    } else if (ANALYTICS_PROVIDER === 'umami') {
      window.umami?.track(eventName);
    }
    if (import.meta.env.DEV) {
      console.info(`[track] ${eventName} → ${ANALYTICS_PROVIDER}`);
    }
  } catch {
    /* silencieux */
  }
}
