import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './SaveBar.module.css';

// Barra de guardar del panel (DESIGN_SYSTEM §8.9): al final del formulario y pegada
// al borde inferior de la pantalla, para que los botones se vean siempre sin bajar.
interface SaveBarProps {
  /** Hay cambios sin guardar (solo al editar): se dice a la izquierda de los botones. */
  dirty?: boolean;
  /** Avisos (por ejemplo, el error al guardar), a la izquierda de los botones. */
  messages?: ReactNode;
  /**
   * Los botones, con la acción principal la primera: [■ Guardar cambios] [Descartar cambios]
   * o [■ Crear…] [Cancelar]. Se ven al revés: la principal a la derecha.
   */
  children: ReactNode;
}

export function SaveBar({ dirty = false, messages, children }: SaveBarProps) {
  const { t } = useTranslation();
  return (
    <div role="region" aria-label={t('admin.saveBar.label')} className={styles.saveBar}>
      <div className={styles.content}>
        {(messages || dirty) && (
          <div className={styles.messages}>
            {messages}
            {dirty && <p className={styles.text}>{t('admin.saveBar.unsaved')}</p>}
          </div>
        )}
        <div className={styles.actions}>{children}</div>
      </div>
    </div>
  );
}
