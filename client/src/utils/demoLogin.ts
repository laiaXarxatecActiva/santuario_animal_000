// Acceso rápido de demostración en `/login` (CU-09, SCREENS §3.8).
// Proyecto académico: deja entrar con un clic como uno de los usuarios de prueba de
// `database/TEST_DATA.sql` para quien pruebe la web en la presentación. NO es seguro
// en una web real: se enciende solo con `VITE_DEMO_LOGIN=true` en el `.env`.

export type RolDemo = 'admin' | 'caretaker' | 'adopter';

export interface UsuarioDemo {
  nombre: string;
  rol: RolDemo;
  email: string;
  password: string;
}

/** Uno por rol; las contraseñas son las de la cabecera de TEST_DATA.sql. */
export const USUARIOS_DEMO: readonly UsuarioDemo[] = [
  { nombre: 'Marta Soler', rol: 'admin', email: 'marta.soler@santuario.test', password: 'MartaSoler26#!' },
  { nombre: 'Nuria Peris', rol: 'caretaker', email: 'nuria.peris@santuario.test', password: 'NuriaPeris26#!' },
  { nombre: 'Lucía Martínez', rol: 'adopter', email: 'lucia.martinez@correo.test', password: 'Lucia.buitres1' },
];

/** Si el bloque de acceso rápido está encendido (se lee en cada render para poder probarlo). */
export function accesoRapidoActivo(): boolean {
  return import.meta.env.VITE_DEMO_LOGIN === 'true';
}
