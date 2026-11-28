import type { AdminUpdateDto } from '@sanctuary/shared';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import {
  admin,
  adminAdoptionDetail,
  adminAnimal,
  adminPlans,
  adminSpecies,
  adminUserDetail,
  adminUsers,
  caretaker,
  dashboard,
} from './helpers/fixtures';
import { mockApi, renderRoute } from './helpers/render';
import { elegirOpcion } from './helpers/select';
import { cualificaciones, zonas } from './helpers/work-fixtures';

// Formularios del panel con la barra de guardar siempre visible y el aviso
// «Tienes cambios sin guardar» al salir (DESIGN_SYSTEM §8.9, §8.4).

const barra = () => screen.getByRole('region', { name: 'Cambios del formulario' });
const boton = (nombre: string) => within(barra()).getByRole('button', { name: nombre });
const ventana = () => screen.findByRole('dialog', { name: 'Tienes cambios sin guardar' });
const migas = () => screen.getByRole('navigation', { name: 'Migas de pan' });

async function seguirEditando() {
  await userEvent.click(within(await ventana()).getByRole('button', { name: 'Seguir editando' }));
}

const listaVacia = { data: [], meta: { page: 1, pageSize: 20, total: 0, totalPages: 0 } };

function apiAnimal() {
  const animal = adminAnimal();
  return mockApi({
    '/api/auth/me': { body: { user: caretaker() } },
    '/api/admin/species': { body: { data: adminSpecies } },
    '/api/admin/animals': { body: listaVacia },
    [`/api/admin/animals/${animal.id}`]: (_u, p) =>
      p.method === 'GET' ? { body: animal } : { body: { ...animal, ...(p.body as object) } },
  });
}

describe('CU-28 Datos del animal: descartar y aviso al salir', () => {
  it('«Descartar cambios» y «Guardar cambios», siempre visibles y desactivados sin cambios', async () => {
    apiAnimal();
    renderRoute('/admin/animals/1');
    const caracter = await screen.findByLabelText('Carácter (opcional)');
    expect(boton('Descartar cambios')).toBeDisabled();
    expect(boton('Guardar cambios')).toBeDisabled();
    expect(within(barra()).queryByText('Tienes cambios sin guardar')).not.toBeInTheDocument();

    await userEvent.type(caracter, ' Mucho.');
    expect(boton('Guardar cambios')).toBeEnabled();
    expect(within(barra()).getByText('Tienes cambios sin guardar')).toBeInTheDocument();
    await userEvent.click(boton('Descartar cambios'));
    expect(caracter).toHaveValue('Tranquilo.');
    expect(boton('Guardar cambios')).toBeDisabled();
  });

  it('cambiar de pestaña con cambios avisa; tras guardar, ya no', async () => {
    apiAnimal();
    const { router } = renderRoute('/admin/animals/1');
    const caracter = await screen.findByLabelText('Carácter (opcional)');
    await userEvent.type(caracter, ' Mucho.');
    await userEvent.click(screen.getByRole('link', { name: 'Fotos' }));
    await seguirEditando();
    expect(router.state.location.pathname).toBe('/admin/animals/1');
    expect(caracter).toHaveValue('Tranquilo. Mucho.');

    await userEvent.click(boton('Guardar cambios'));
    expect(await screen.findByText('Cambios guardados')).toBeInTheDocument();
    await waitFor(() => expect(boton('Guardar cambios')).toBeDisabled());
    await userEvent.click(screen.getByRole('link', { name: 'Fotos' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/admin/animals/1/photos'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('CU-28 Nuevo animal: «Cancelar» y aviso al salir', () => {
  it('con algo escrito, salir por las migas avisa; «Cancelar» cancela sin preguntar', async () => {
    apiAnimal();
    const { router } = renderRoute('/admin/animals/new');
    await userEvent.type(await screen.findByLabelText('Nombre'), 'Nube');
    expect(boton('Crear animal')).toBeEnabled();
    await userEvent.click(within(migas()).getByRole('link', { name: 'Animales' }));
    await seguirEditando();
    expect(router.state.location.pathname).toBe('/admin/animals/new');

    await userEvent.click(within(barra()).getByRole('link', { name: 'Cancelar' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/admin/animals'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

const actualizacion = (overrides: Partial<AdminUpdateDto> = {}): AdminUpdateDto => ({
  id: 2,
  animal: { id: 1, name: 'Rufo' },
  author: { id: 3, name: 'Nuria Peris Gil' },
  title: 'Revisión del ala',
  body: 'Todo en orden.',
  visibility: 'adopters',
  publishedAt: '2026-11-11T11:30:00.000Z',
  updatedAt: '2026-11-11T11:30:00.000Z',
  photoCount: 1,
  canEdit: true,
  photos: [
    {
      id: 19,
      mediaType: 'image',
      url: '/uploads/animals/1/update_2.jpg',
      thumbnailUrl: '/uploads/animals/1/thumb_update_2.jpg',
      altText: 'La veterinaria revisa el ala de Rufo',
      visibility: 'adopters',
      sortOrder: 0,
      isCover: false,
    },
  ],
  ...overrides,
});

function apiActualizaciones() {
  return mockApi({
    '/api/auth/me': { body: { user: caretaker() } },
    '/api/admin/animals': { body: { ...listaVacia, data: [adminAnimal({ id: 1, name: 'Rufo' })] } },
    '/api/admin/updates': { body: listaVacia },
    '/api/admin/updates/2': (_u, p) => ({ body: p.method === 'PUT' ? actualizacion() : actualizacion() }),
  });
}

describe('CU-32 Editar una actualización: descartar y aviso al salir', () => {
  it('«Descartar cambios» deja el texto y las fotos como estaban', async () => {
    apiActualizaciones();
    renderRoute('/admin/updates/2');
    const titulo = await screen.findByDisplayValue('Revisión del ala');
    expect(boton('Descartar cambios')).toBeDisabled();
    expect(boton('Guardar cambios')).toBeDisabled();
    await userEvent.type(titulo, ' derecha');
    await userEvent.click(screen.getByRole('button', { name: 'Quitar La veterinaria revisa el ala de Rufo' }));
    expect(boton('Guardar cambios')).toBeEnabled();
    await userEvent.click(boton('Descartar cambios'));
    expect(titulo).toHaveValue('Revisión del ala');
    expect(screen.getByRole('img', { name: 'La veterinaria revisa el ala de Rufo' })).toBeInTheDocument();
    expect(boton('Guardar cambios')).toBeDisabled();
  });

  it('salir con cambios avisa; tras guardar, vuelve al listado sin aviso', async () => {
    apiActualizaciones();
    const { router } = renderRoute('/admin/updates/2');
    await userEvent.type(await screen.findByDisplayValue('Revisión del ala'), ' derecha');
    await userEvent.click(within(migas()).getByRole('link', { name: 'Actualizaciones' }));
    await seguirEditando();
    expect(router.state.location.pathname).toBe('/admin/updates/2');

    await userEvent.click(boton('Guardar cambios'));
    await waitFor(() => expect(router.state.location.pathname).toBe('/admin/updates'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('CU-31 Nueva actualización: «Cancelar» y aviso al salir', () => {
  it('«Cancelar» vuelve al listado; con algo escrito, avisa antes', async () => {
    apiActualizaciones();
    const { router } = renderRoute('/admin/updates/new?animalId=1');
    // El animal que llega elegido no cuenta como cambio.
    await screen.findByLabelText('Título');
    expect(boton('Publicar')).toBeEnabled();
    await userEvent.click(within(barra()).getByRole('link', { name: 'Cancelar' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/admin/updates'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('con un título escrito, salir por las migas pregunta', async () => {
    apiActualizaciones();
    const { router } = renderRoute('/admin/updates/new');
    await userEvent.type(await screen.findByLabelText('Título'), 'Paseo');
    await userEvent.click(within(migas()).getByRole('link', { name: 'Actualizaciones' }));
    await seguirEditando();
    expect(router.state.location.pathname).toBe('/admin/updates/new');
  });
});

const AJUSTES = {
  emailAlertTypes: ['coverage_gap', 'low_intake', 'medication_missed', 'incident_reported'],
  dailySummaryEnabled: false,
  dailySummaryTime: '20:00',
  lowIntakeMeals: 2,
};

describe('CU-73 Avisos: descartar y aviso al salir', () => {
  it('«Guardar» y «Descartar cambios» se activan con cambios; tras guardar se desactivan', async () => {
    mockApi({
      '/api/auth/me': { body: { user: admin() } },
      '/api/admin/alert-settings': (_u, p) => ({ body: p.method === 'PUT' ? p.body : AJUSTES }),
    });
    renderRoute('/admin/alert-settings');
    const visita = await screen.findByRole('checkbox', { name: 'Visita veterinaria de hoy' });
    expect(boton('Guardar')).toBeDisabled();
    expect(boton('Descartar cambios')).toBeDisabled();

    await userEvent.click(visita);
    expect(within(barra()).getByText('Tienes cambios sin guardar')).toBeInTheDocument();
    await userEvent.click(boton('Descartar cambios'));
    expect(visita).not.toBeChecked();
    expect(boton('Guardar')).toBeDisabled();

    await userEvent.click(visita);
    await userEvent.click(boton('Guardar'));
    expect(await screen.findByText('Ajustes guardados')).toBeInTheDocument();
    expect(boton('Guardar')).toBeDisabled();
    expect(visita).toBeChecked();
  });

  it('salir con cambios avisa', async () => {
    mockApi({
      '/api/auth/me': { body: { user: admin() } },
      '/api/admin/alert-settings': { body: AJUSTES },
    });
    const { router } = renderRoute('/admin/alert-settings');
    await userEvent.click(await screen.findByRole('checkbox', { name: 'Visita veterinaria de hoy' }));
    await userEvent.click(screen.getByRole('link', { name: 'Escritorio' }));
    await seguirEditando();
    expect(router.state.location.pathname).toBe('/admin/alert-settings');
  });
});

describe('CU-36, CU-37, CU-39 Altas del panel: «Cancelar» y aviso al salir', () => {
  it('nuevo trabajador', async () => {
    mockApi({ '/api/auth/me': { body: { user: admin() } }, '/api/admin/users': { body: listaVacia } });
    const { router } = renderRoute('/admin/users/new');
    await userEvent.type(await screen.findByLabelText('Nombre'), 'Rosa');
    expect(boton('Crear cuenta')).toBeEnabled();
    await userEvent.click(within(migas()).getByRole('link', { name: 'Usuarios' }));
    await userEvent.click(within(await ventana()).getByRole('button', { name: 'Salir sin guardar' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/admin/users'));
  });

  it('nueva adopción: elegir al adoptante ya cuenta como cambio', async () => {
    mockApi({
      '/api/auth/me': { body: { user: admin() } },
      '/api/admin/animals': { body: listaVacia },
      '/api/admin/plans': { body: { data: adminPlans } },
      '/api/admin/users': { body: { data: [adminUsers[0]], meta: { page: 1, pageSize: 10, total: 1, totalPages: 1 } } },
      '/api/admin/adoptions': { body: listaVacia },
    });
    const { router } = renderRoute('/admin/adoptions/new');
    await screen.findByLabelText('Buscar adoptante por nombre o email');
    await userEvent.type(screen.getByLabelText('Buscar adoptante por nombre o email'), 'lucia');
    const opciones = await screen.findByRole('group', { name: 'Adoptante' });
    await userEvent.click(within(opciones).getByRole('radio', { name: /Lucía Martínez Navarro/ }));
    await userEvent.click(within(migas()).getByRole('link', { name: 'Adopciones' }));
    await seguirEditando();
    expect(router.state.location.pathname).toBe('/admin/adoptions/new');
  });

  it('nueva donación: la fecha propuesta no cuenta como cambio', async () => {
    mockApi({
      '/api/auth/me': { body: { user: admin() } },
      '/api/admin/donations': { body: { ...listaVacia, totalCollected: '0.00' } },
    });
    const { router } = renderRoute('/admin/donations/new');
    await userEvent.type(await screen.findByLabelText('Importe (€)'), '10');
    await userEvent.click(within(migas()).getByRole('link', { name: 'Donaciones' }));
    await seguirEditando();
    await userEvent.clear(screen.getByLabelText('Importe (€)'));
    await userEvent.click(within(migas()).getByRole('link', { name: 'Donaciones' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/admin/donations'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('con el teclado, desde el último campo se llega antes al botón de crear que a «Cancelar»', async () => {
    mockApi({
      '/api/auth/me': { body: { user: admin() } },
      '/api/admin/donations': { body: { ...listaVacia, totalCollected: '0.00' } },
    });
    renderRoute('/admin/donations/new');
    await userEvent.click(await screen.findByLabelText('Mensaje (opcional)'));
    await userEvent.tab();
    expect(boton('Registrar donación')).toHaveFocus();
    await userEvent.tab();
    expect(within(barra()).getByRole('link', { name: 'Cancelar' })).toHaveFocus();
  });
});

describe('Ventanas del panel: «Cancelar» cancela; ✕ y Esc con algo escrito preguntan', () => {
  it('CU-52 Nueva zona: con un nombre escrito, ✕ pregunta y «Cancelar» cierra sin preguntar', async () => {
    mockApi({
      '/api/auth/me': { body: { user: admin() } },
      '/api/admin/zones': { body: { data: zonas } },
      '/api/admin/qualifications': { body: { data: cualificaciones } },
    });
    renderRoute('/admin/zones');
    await userEvent.click(await screen.findByRole('button', { name: 'Nueva zona' }));
    let dialogo = screen.getByRole('dialog', { name: 'Nueva zona' });
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Cancelar' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Nueva zona' }));
    dialogo = screen.getByRole('dialog', { name: 'Nueva zona' });
    await userEvent.type(within(dialogo).getByLabelText('Nombre'), 'Cuarentena');
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Cerrar' }));
    expect(within(dialogo).getByText('Tienes cambios sin guardar')).toBeInTheDocument();
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Seguir editando' }));
    expect(within(dialogo).getByLabelText('Nombre')).toHaveValue('Cuarentena');
    // Con el teclado, desde el último campo se llega antes a «Guardar» que a «Cancelar».
    await userEvent.click(within(dialogo).getByRole('switch', { name: 'Activa' }));
    await userEvent.tab();
    expect(within(dialogo).getByRole('button', { name: 'Guardar' })).toHaveFocus();
    await userEvent.tab();
    expect(within(dialogo).getByRole('button', { name: 'Cancelar' })).toHaveFocus();
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Cancelar' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('CU-37 A1: con el motivo escrito, ✕ pregunta; «Volver» cierra sin preguntar', async () => {
    mockApi({
      '/api/auth/me': { body: { user: admin() } },
      '/api/admin/adoptions/4': { body: adminAdoptionDetail() },
    });
    renderRoute('/admin/adoptions/4');
    await userEvent.click(await screen.findByRole('button', { name: 'Pausar' }));
    const dialogo = await screen.findByRole('dialog', { name: '¿Pausar la adopción?' });
    await userEvent.type(within(dialogo).getByLabelText('Motivo (nota interna)'), 'Lo pidió.');
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Cerrar' }));
    expect(within(dialogo).getByText('Tienes cambios sin guardar')).toBeInTheDocument();
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Seguir editando' }));
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Volver' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('CU-27 Accesos rápidos: con algo marcado o desmarcado, ✕ pregunta y «Cancelar» no', async () => {
    mockApi({ '/api/auth/me': { body: { user: caretaker() } }, '/api/admin/dashboard': { body: dashboard() } });
    renderRoute('/admin');
    const seccion = await screen.findByRole('region', { name: 'Accesos rápidos' });
    await userEvent.click(within(seccion).getByRole('button', { name: 'Personalizar' }));
    const dialogo = screen.getByRole('dialog', { name: 'Personalizar accesos rápidos' });
    await userEvent.click(within(dialogo).getByRole('checkbox', { name: 'Mi día' }));
    await userEvent.click(within(dialogo).getByRole('checkbox', { name: 'Mi día' }));
    // Volver a dejarlo como estaba no es un cambio.
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Cerrar' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await userEvent.click(within(seccion).getByRole('button', { name: 'Personalizar' }));
    const otra = screen.getByRole('dialog', { name: 'Personalizar accesos rápidos' });
    await userEvent.click(within(otra).getByRole('checkbox', { name: 'Mi día' }));
    await userEvent.click(within(otra).getByRole('button', { name: 'Cerrar' }));
    expect(within(otra).getByText('Tienes cambios sin guardar')).toBeInTheDocument();
    await userEvent.click(within(otra).getByRole('button', { name: 'Seguir editando' }));
    await userEvent.click(within(otra).getByRole('button', { name: 'Cancelar' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('CU-35 A1, CU-53 Ficha del trabajador: aviso al salir', () => {
  it('con otro rol elegido sin pulsar «Cambiar rol», salir pregunta', async () => {
    const nuria = adminUserDetail({
      id: 3,
      firstName: 'Nuria',
      lastName: 'Peris Gil',
      email: 'nuria.peris@santuario.test',
      role: 'caretaker',
      adoptions: [],
    });
    mockApi({
      '/api/auth/me': { body: { user: admin() } },
      '/api/admin/users/3': { body: nuria },
      '/api/admin/users': { body: listaVacia },
    });
    const { router } = renderRoute('/admin/users/3');
    await elegirOpcion(await screen.findByLabelText('Rol'), 'Administrador');
    await userEvent.click(within(migas()).getByRole('link', { name: 'Usuarios' }));
    await seguirEditando();
    expect(router.state.location.pathname).toBe('/admin/users/3');
    await elegirOpcion(screen.getByLabelText('Rol'), 'Cuidador');
    await userEvent.click(within(migas()).getByRole('link', { name: 'Usuarios' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/admin/users'));
  });
});

describe('CU-37 Nueva adopción: lo escrito en el buscador cuenta', () => {
  it('con algo escrito en el buscador de adoptante, salir por las migas pregunta', async () => {
    mockApi({
      '/api/auth/me': { body: { user: admin() } },
      '/api/admin/animals': { body: listaVacia },
      '/api/admin/plans': { body: { data: adminPlans } },
      '/api/admin/users': { body: listaVacia },
      '/api/admin/adoptions': { body: listaVacia },
    });
    const { router } = renderRoute('/admin/adoptions/new');
    await userEvent.type(await screen.findByLabelText('Buscar adoptante por nombre o email'), 'luc');
    await userEvent.click(within(migas()).getByRole('link', { name: 'Adopciones' }));
    await seguirEditando();
    expect(router.state.location.pathname).toBe('/admin/adoptions/new');
  });
});
