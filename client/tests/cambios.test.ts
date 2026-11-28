import { describe, expect, it } from 'vitest';
import { hayCambios } from '../src/utils/cambios';

describe('Cambios sin guardar en los formularios del panel', () => {
  it('los mismos valores no son cambios, aunque sean otros objetos', () => {
    expect(hayCambios({ a: '1', b: [1, 2], c: { d: true } }, { a: '1', b: [1, 2], c: { d: true } })).toBe(false);
  });

  it('cualquier valor distinto es un cambio', () => {
    expect(hayCambios({ a: '1' }, { a: '2' })).toBe(true);
    expect(hayCambios({ b: [1, 2] }, { b: [2, 1] })).toBe(true);
    expect(hayCambios({ c: false }, { c: true })).toBe(true);
  });
});
