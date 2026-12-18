export const LUA_FACES = [
  'atenta',
  'alegria',
  'calma',
  'celebracion',
  'amor',
  'ronroneo',
  'neutra',
  'dormida'
] as const;

export type LuaFaceName = (typeof LUA_FACES)[number];

/** Cambia la expresión que muestra un visor de Lúa (`[data-lua-face]`). */
export function setLuaFace(visor: HTMLElement, face: LuaFaceName): void {
  if (visor.dataset.face === face) return;
  visor.dataset.face = face;
  visor.querySelectorAll<HTMLElement>('[data-face-name]').forEach((frame) => {
    frame.classList.toggle('is-on', frame.dataset.faceName === face);
  });
}
