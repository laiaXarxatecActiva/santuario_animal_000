import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { sessionUser } from './helpers/fixtures';
import { mockApi, renderRoute } from './helpers/render';
import { WORKER_HOME } from '../src/utils/redirect';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('CU-09 Acceso rápido de demostración en el login', () => {
  it('sin VITE_DEMO_LOGIN=true no aparece', async () => {
    vi.stubEnv('VITE_DEMO_LOGIN', 'false');
    mockApi({});
    renderRoute('/login');
    await screen.findByRole('heading', { level: 1, name: 'Iniciar sesión' });
    expect(screen.queryByRole('region', { name: 'Acceso rápido para probar la web' })).not.toBeInTheDocument();
  });

  it('con VITE_DEMO_LOGIN=true muestra los tres usuarios con su email y contraseña', async () => {
    vi.stubEnv('VITE_DEMO_LOGIN', 'true');
    mockApi({});
    renderRoute('/login');
    const bloque = await screen.findByRole('region', { name: 'Acceso rápido para probar la web' });
    const botones = within(bloque).getAllByRole('button');
    expect(botones.map((b) => b.textContent)).toEqual([
      expect.stringContaining('Marta Soler'),
      expect.stringContaining('Nuria Peris'),
      expect.stringContaining('Lucía Martínez'),
    ]);
    expect(within(bloque).getByText(/MartaSoler26#!/)).toBeInTheDocument();
    expect(within(bloque).getByText(/nuria\.peris@santuario\.test/)).toBeInTheDocument();
    expect(within(bloque).getByText(/Lucia\.buitres1/)).toBeInTheDocument();
  });

  it('un clic entra por el login normal con las credenciales de ese usuario', async () => {
    vi.stubEnv('VITE_DEMO_LOGIN', 'true');
    const { enviados } = mockApi({ '/api/auth/login': { body: { user: sessionUser({ role: 'admin' }) } } });
    const { router } = renderRoute('/login');
    await userEvent.click(await screen.findByRole('button', { name: /Marta Soler/ }));
    await waitFor(() => expect(router.state.location.pathname).toBe(WORKER_HOME));
    expect(enviados('/api/auth/login')).toEqual([{ email: 'marta.soler@santuario.test', password: 'MartaSoler26#!' }]);
  });

  it('respeta la página de origen (?next=) igual que el formulario', async () => {
    vi.stubEnv('VITE_DEMO_LOGIN', 'true');
    const { enviados } = mockApi({ '/api/auth/login': { body: { user: sessionUser() } } });
    const { router } = renderRoute('/login?next=/animals/3');
    await userEvent.click(await screen.findByRole('button', { name: /Lucía Martínez/ }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/animals/3'));
    expect(enviados('/api/auth/login')).toEqual([{ email: 'lucia.martinez@correo.test', password: 'Lucia.buitres1' }]);
  });
});
