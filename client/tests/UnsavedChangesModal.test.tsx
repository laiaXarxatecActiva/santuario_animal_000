import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { UnsavedChangesModal } from '../src/components/UnsavedChangesModal';

function abrir() {
  const onStay = vi.fn();
  const onLeave = vi.fn();
  render(
    <UnsavedChangesModal
      open
      title="Tienes cambios sin guardar"
      text="Si sales ahora, se perderán los cambios de tu perfil."
      stayLabel="Seguir editando"
      leaveLabel="Salir sin guardar"
      onStay={onStay}
      onLeave={onLeave}
    />,
  );
  return { onStay, onLeave, dialogo: screen.getByRole('dialog', { name: 'Tienes cambios sin guardar' }) };
}

describe('CU-23 3d, CU-40 Ventana de cambios sin guardar', () => {
  it('lleva un icono de advertencia decorativo junto al título, que no cambia su nombre', () => {
    const { dialogo } = abrir();
    const titulo = within(dialogo).getByRole('heading', { name: 'Tienes cambios sin guardar' });
    const icono = titulo.querySelector('svg');
    expect(icono).not.toBeNull();
    expect(icono).toHaveAttribute('aria-hidden', 'true');
    expect(icono?.getAttribute('data-icon')).toBe('triangle-exclamation');
    expect(within(dialogo).getByText('Si sales ahora, se perderán los cambios de tu perfil.')).toBeInTheDocument();
  });

  it('«Salir sin guardar» va a la izquierda sin resaltar y «Seguir editando» a la derecha, resaltado y con el foco', () => {
    const { dialogo } = abrir();
    const salir = within(dialogo).getByRole('button', { name: 'Salir sin guardar' });
    const seguir = within(dialogo).getByRole('button', { name: 'Seguir editando' });
    // En el documento, «Salir sin guardar» va antes (a la izquierda en escritorio).
    expect(salir.compareDocumentPosition(seguir) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(salir.className).toMatch(/outline/);
    expect(seguir.className).toMatch(/primary/);
    expect(seguir.className).not.toMatch(/outline/);
    expect(seguir).toHaveFocus();
  });

  it('cada botón llama a su acción, y la ✕ es como «Seguir editando»', async () => {
    const { dialogo, onStay, onLeave } = abrir();
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Seguir editando' }));
    expect(onStay).toHaveBeenCalledTimes(1);
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Cerrar' }));
    expect(onStay).toHaveBeenCalledTimes(2);
    expect(onLeave).not.toHaveBeenCalled();
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Salir sin guardar' }));
    expect(onLeave).toHaveBeenCalledTimes(1);
  });

  it('cerrada, no se ve', () => {
    render(
      <UnsavedChangesModal
        open={false}
        title="Tienes cambios sin guardar"
        text="x"
        stayLabel="Seguir editando"
        leaveLabel="Salir sin guardar"
        onStay={() => {}}
        onLeave={() => {}}
      />,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
