export const REPOS = ["LuisVilladiego/primeraprueba"] as const;

export function watches(fullName: string): boolean {
  return (REPOS as readonly string[]).includes(fullName);
}

/** Raíz de la app Pinguiñoño respecto al directorio del agente en el monorepo. */
export const PLATFORM_ROOT = "..";