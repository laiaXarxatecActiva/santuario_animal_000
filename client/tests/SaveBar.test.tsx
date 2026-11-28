import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SaveBar } from '../src/components/admin/SaveBar';

describe('CU-28, CU-32, CU-73 Barra de guardar del panel (DESIGN_SYSTEM §8.9)', () => {
  it('es una región con nombre que contiene los botones', () => {
    render(
      <SaveBar>
        <button type="button">Guardar cambios</button>
      </SaveBar>,
    );
    const barra = screen.getByRole('region', { name: 'Cambios del formulario' });
    expect(within(barra).getByRole('button', { name: 'Guardar cambios' })).toBeInTheDocument();
    expect(within(barra).queryByText('Tienes cambios sin guardar')).not.toBeInTheDocument();
  });

  it('con cambios, dice que hay cambios sin guardar', () => {
    render(
      <SaveBar dirty>
        <button type="button">Guardar cambios</button>
      </SaveBar>,
    );
    expect(
      within(screen.getByRole('region', { name: 'Cambios del formulario' })).getByText('Tienes cambios sin guardar'),
    ).toBeInTheDocument();
  });

  it('muestra los avisos que se le pasan', () => {
    render(
      <SaveBar messages={<p role="alert">No se ha podido guardar.</p>}>
        <button type="button">Guardar cambios</button>
      </SaveBar>,
    );
    expect(within(screen.getByRole('region', { name: 'Cambios del formulario' })).getByRole('alert')).toHaveTextContent(
      'No se ha podido guardar.',
    );
  });
});
