import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const cliente = (ruta: string) => resolve(import.meta.dirname, '..', ruta);
const html = readFileSync(cliente('index.html'), 'utf8');

describe('index.html: icono de la pestaña', () => {
  it('enlaza el logo para la pestaña y para la pantalla de inicio del móvil, y los archivos existen', () => {
    expect(html).toContain('<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />');
    expect(html).toContain('<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />');
    expect(existsSync(cliente('public/favicon-32.png'))).toBe(true);
    expect(existsSync(cliente('public/apple-touch-icon.png'))).toBe(true);
  });
});
