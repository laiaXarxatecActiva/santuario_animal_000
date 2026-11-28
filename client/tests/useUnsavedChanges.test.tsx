import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { createMemoryRouter, Link, RouterProvider, useNavigate } from 'react-router';
import { describe, expect, it } from 'vitest';
import { useUnsavedChanges } from '../src/hooks/useUnsavedChanges';

function Formulario() {
  const [texto, setTexto] = useState('');
  const navigate = useNavigate();
  const { ventana, permitirSalida } = useUnsavedChanges(texto !== '');
  return (
    <>
      <label>
        Nombre
        <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      </label>
      <Link to="/otra">Otra página</Link>
      <button
        type="button"
        onClick={() => {
          permitirSalida();
          void navigate('/otra');
        }}
      >
        Guardar y salir
      </button>
      {ventana}
    </>
  );
}

function montar() {
  const router = createMemoryRouter(
    [
      { path: '/form', element: <Formulario /> },
      { path: '/otra', element: <p>Otra</p> },
    ],
    { initialEntries: ['/form'] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

describe('CU-23 3d, CU-28, CU-32, CU-40, CU-73 Aviso al salir con cambios sin guardar', () => {
  it('sin cambios se sale sin aviso', async () => {
    const router = montar();
    await userEvent.click(screen.getByRole('link', { name: 'Otra página' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/otra'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('con cambios pregunta: «Seguir editando» se queda y «Salir sin guardar» sale', async () => {
    const router = montar();
    await userEvent.type(screen.getByLabelText('Nombre'), 'Rufo');
    await userEvent.click(screen.getByRole('link', { name: 'Otra página' }));
    const ventana = await screen.findByRole('dialog', { name: 'Tienes cambios sin guardar' });
    expect(ventana).toHaveTextContent('Si sales ahora, se perderán los cambios que no has guardado.');
    await userEvent.click(within(ventana).getByRole('button', { name: 'Seguir editando' }));
    expect(router.state.location.pathname).toBe('/form');
    expect(screen.getByLabelText('Nombre')).toHaveValue('Rufo');

    await userEvent.click(screen.getByRole('link', { name: 'Otra página' }));
    await userEvent.click(
      within(await screen.findByRole('dialog', { name: 'Tienes cambios sin guardar' })).getByRole('button', {
        name: 'Salir sin guardar',
      }),
    );
    await waitFor(() => expect(router.state.location.pathname).toBe('/otra'));
  });

  it('tras guardar, la página puede llevar a otra sin aviso', async () => {
    const router = montar();
    await userEvent.type(screen.getByLabelText('Nombre'), 'Rufo');
    await userEvent.click(screen.getByRole('button', { name: 'Guardar y salir' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/otra'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('con cambios, cerrar o recargar la pestaña pide el aviso del navegador', async () => {
    montar();
    const sinCambios = new Event('beforeunload', { cancelable: true });
    window.dispatchEvent(sinCambios);
    expect(sinCambios.defaultPrevented).toBe(false);
    await userEvent.type(screen.getByLabelText('Nombre'), 'R');
    const conCambios = new Event('beforeunload', { cancelable: true });
    window.dispatchEvent(conCambios);
    expect(conCambios.defaultPrevented).toBe(true);
  });
});
