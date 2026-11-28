/**
 * ¿Lo que hay ahora en un formulario es distinto de lo que había al abrirlo?
 * Para formularios guardados en `useState` (los de react-hook-form usan `isDirty`).
 * Valores planos (textos, números, booleanos, listas y objetos simples).
 */
export function hayCambios<T>(inicial: T, actual: T): boolean {
  return JSON.stringify(inicial) !== JSON.stringify(actual);
}
