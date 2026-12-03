import { track as vaTrack } from '@vercel/analytics';

type Props = Record<string, string | number | boolean | null>;

/** Envía un evento personalizado a Vercel Web Analytics. Nunca rompe la página. */
export function track(nombre: string, props: Props = {}) {
  try { vaTrack(nombre, props); } catch { /* analítica no disponible */ }
  if (import.meta.env.DEV) console.info('[evento]', nombre, props);
  (window as any).__eventos?.push([nombre, props]);
}
