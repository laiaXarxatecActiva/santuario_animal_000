import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { USUARIOS_DEMO, type UsuarioDemo } from '../utils/demoLogin';
import styles from './DemoLogin.module.css';

/**
 * Acceso rápido de demostración en `/login` (CU-09, SCREENS §3.8). Cada botón entra
 * por el login normal (mismas comprobaciones y límites de intentos) como un usuario
 * de prueba. Solo se muestra con `VITE_DEMO_LOGIN=true`.
 */
export function DemoLogin({ onEntrar, disabled }: { onEntrar: (usuario: UsuarioDemo) => void; disabled: boolean }) {
  const { t } = useTranslation();
  const tituloId = useId();
  return (
    <section className={styles.demo} aria-labelledby={tituloId}>
      <h2 id={tituloId} className={styles.title}>
        {t('auth.login.demo.title')}
      </h2>
      <p className={styles.intro}>{t('auth.login.demo.intro')}</p>
      <ul className={styles.list}>
        {USUARIOS_DEMO.map((usuario) => (
          <li key={usuario.email}>
            <button type="button" className={styles.user} disabled={disabled} onClick={() => onEntrar(usuario)}>
              <span className={styles.name}>
                {usuario.nombre} · {t(`auth.login.demo.roles.${usuario.rol}`)}
              </span>
              <span className={styles.credentials}>
                {usuario.email} · {usuario.password}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
