/**
 * Situaciones que acompaña Valeria+, en el mismo orden que `audience.profiles` de products.json.
 * Cada una tiene su campo de color y su espécimen tipográfico.
 */
export const VALERIA_PROFILES = [
  { id: 'hipoacusia', field: 'field-sky' },
  { id: 'dislalias', field: 'field-coral' },
  { id: 'retraso', field: 'field-turquoise' },
  { id: 'tea', field: 'field-lilac' },
  { id: 'dislexia', field: 'field-green' },
  { id: 'sensorial', field: 'field-pink' }
] as const;

export type ValeriaProfileId = (typeof VALERIA_PROFILES)[number]['id'];

const EVERY_PROFILE: readonly ValeriaProfileId[] = VALERIA_PROFILES.map((profile) => profile.id);

/** Situaciones a las que responde cada bloque, por su número publicado. */
export const VALERIA_BLOCK_PROFILES: Record<string, readonly ValeriaProfileId[]> = {
  '01': EVERY_PROFILE,
  '02': ['hipoacusia'],
  '03': ['hipoacusia', 'retraso', 'tea'],
  '04': ['tea'],
  '05': ['dislexia'],
  '06': ['dislalias'],
  '07': ['retraso'],
  '08': ['sensorial'],
  '09': ['dislexia'],
  '10': EVERY_PROFILE
};
