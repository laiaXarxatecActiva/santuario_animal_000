import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Modal } from '../src/components/Modal';

describe('Modal (DESIGN_SYSTEM §8.4)', () => {
  it('abierta, muestra el título y el contenido como diálogo', () => {
    render(
      <Modal open title="Pago simulado" onClose={() => {}}>
        <p>Contenido</p>
      </Modal>,
    );
    const dialogo = screen.getByRole('dialog', { name: 'Pago simulado' });
    expect(dialogo).toHaveAttribute('open');
    expect(screen.getByText('Contenido')).toBeInTheDocument();
  });

  it('cerrada, no se ve', () => {
    render(
      <Modal open={false} title="Pago simulado" onClose={() => {}}>
        <p>Contenido</p>
      </Modal>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('el botón ✕ la cierra', async () => {
    const onClose = vi.fn();
    render(
      <Modal open title="Pago simulado" onClose={onClose}>
        <p>Contenido</p>
      </Modal>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('si no se puede cerrar, no hay botón ✕', () => {
    render(
      <Modal open title="Pago simulado" onClose={() => {}} closable={false}>
        <p>Contenido</p>
      </Modal>,
    );
    expect(screen.queryByRole('button', { name: 'Cerrar' })).not.toBeInTheDocument();
  });
});

/** Esc sobre el <dialog> (jsdom no lanza «cancel» con la tecla). */
const esc = () => fireEvent(screen.getByRole('dialog'), new Event('cancel', { cancelable: true }));

function ConCambios({ onClose }: { onClose: () => void }) {
  const [texto, setTexto] = useState('');
  return (
    <Modal
      open
      title="Nueva zona"
      dirty={texto !== ''}
      primaryFirst
      onClose={onClose}
      footer={
        <>
          <button type="submit">Guardar</button>
          <button type="button" onClick={onClose}>
            Cancelar
          </button>
        </>
      }
    >
      <label>
        Nombre
        <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      </label>
    </Modal>
  );
}

describe('CU-52 y demás formularios del panel: cerrar una ventana con cambios sin guardar', () => {
  it('los botones van en un pie aparte del contenido, que es lo único que se desplaza', () => {
    render(<ConCambios onClose={() => {}} />);
    const contenido = screen.getByLabelText('Nombre').closest('[data-modal-body]');
    expect(contenido).not.toBeNull();
    const pie = screen.getByRole('button', { name: 'Guardar' }).closest('[data-modal-footer]');
    expect(pie).not.toBeNull();
    expect(contenido?.contains(pie as Node)).toBe(false);
  });

  it('con el teclado, desde el último campo se llega antes a «Guardar» que a «Cancelar»', async () => {
    render(<ConCambios onClose={() => {}} />);
    await userEvent.click(screen.getByLabelText('Nombre'));
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Guardar' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Cancelar' })).toHaveFocus();
  });

  it('sin cambios, «Cancelar», ✕ y Esc la cierran sin preguntar', async () => {
    const onClose = vi.fn();
    render(<ConCambios onClose={onClose} />);
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }));
    esc();
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('con cambios, «Cancelar» cancela: cierra sin preguntar', async () => {
    const onClose = vi.fn();
    render(<ConCambios onClose={onClose} />);
    await userEvent.type(screen.getByLabelText('Nombre'), 'Voladero');
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(onClose).toHaveBeenCalledOnce();
    expect(screen.queryByText('Tienes cambios sin guardar')).not.toBeInTheDocument();
  });

  it('con cambios, ✕ pregunta dentro de la ventana; «Seguir editando» conserva lo escrito', async () => {
    const onClose = vi.fn();
    render(<ConCambios onClose={onClose} />);
    await userEvent.type(screen.getByLabelText('Nombre'), 'Voladero');
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }));
    expect(onClose).not.toHaveBeenCalled();
    const dialogo = screen.getByRole('dialog', { name: 'Nueva zona' });
    expect(within(dialogo).getByText('Tienes cambios sin guardar')).toBeInTheDocument();
    // Los botones del pie se sustituyen por los del aviso.
    expect(within(dialogo).queryByRole('button', { name: 'Guardar' })).not.toBeInTheDocument();
    const salir = within(dialogo).getByRole('button', { name: 'Salir sin guardar' });
    const seguir = within(dialogo).getByRole('button', { name: 'Seguir editando' });
    expect(salir.compareDocumentPosition(seguir) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(seguir).toHaveFocus();
    await userEvent.click(seguir);
    expect(screen.getByLabelText('Nombre')).toHaveValue('Voladero');
    expect(within(dialogo).getByRole('button', { name: 'Guardar' })).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('con cambios, Esc también pregunta, y «Salir sin guardar» la cierra', async () => {
    const onClose = vi.fn();
    render(<ConCambios onClose={onClose} />);
    await userEvent.type(screen.getByLabelText('Nombre'), 'Voladero');
    esc();
    expect(screen.getByText('Tienes cambios sin guardar')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Salir sin guardar' }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
