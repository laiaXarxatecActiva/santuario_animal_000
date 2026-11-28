import { faTriangleExclamation, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from './Button';
import iconStyles from './IconButton.module.css';
import styles from './Modal.module.css';

// Ventana emergente sobre <dialog> nativo (DESIGN_SYSTEM §8.4). El navegador
// atrapa el foco y lo devuelve al botón que la abrió al cerrarse. La cabecera y
// el pie quedan siempre a la vista: solo el contenido se desplaza.
interface ModalProps {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  /** `false` mientras no se puede cerrar (por ejemplo, durante un pago en curso). */
  closable?: boolean;
  /**
   * Hay algo escrito sin guardar: cerrarla con ✕ o Esc pregunta antes, dentro de la
   * misma ventana, con [Salir sin guardar] [■ Seguir editando]. «Cancelar» (del pie)
   * cancela sin preguntar.
   */
  dirty?: boolean;
  /**
   * Los botones del pie van con la acción principal la primera (así, con el tabulador,
   * desde el último campo se llega antes a «Guardar» que a «Cancelar»), pero se ven en
   * el orden de siempre: «Cancelar» a la izquierda y «Guardar» a la derecha (arriba en móvil).
   */
  primaryFirst?: boolean;
  children: ReactNode;
  /** Botones del pie. */
  footer?: ReactNode;
}

export function Modal({ open, ...props }: ModalProps) {
  return open ? <Ventana {...props} /> : null;
}

function Ventana({
  title,
  onClose,
  closable = true,
  dirty = false,
  primaryFirst = false,
  children,
  footer,
}: Omit<ModalProps, 'open'>) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDialogElement>(null);
  const seguirRef = useRef<HTMLButtonElement>(null);
  const tituloId = useId();
  const [confirmando, setConfirmando] = useState(false);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    dialogo.showModal();
    // DESIGN_SYSTEM §8.4: en una confirmación destructiva, el foco empieza en «Cancelar».
    dialogo.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    return () => dialogo.close();
  }, []);

  // Al preguntar, el foco va a «Seguir editando» (pulsar Intro sin leer no pierde nada).
  useEffect(() => {
    if (confirmando) seguirRef.current?.focus();
  }, [confirmando]);

  const pedirCierre = () => {
    if (!closable) return;
    if (dirty) setConfirmando(true);
    else onClose();
  };

  return (
    <dialog
      ref={ref}
      className={styles.modal}
      aria-labelledby={tituloId}
      onCancel={(e) => {
        // Esc: se cierra desde React (o no se cierra si no se puede). Mientras se
        // pregunta, Esc es «Seguir editando».
        e.preventDefault();
        if (confirmando) setConfirmando(false);
        else pedirCierre();
      }}
    >
      <div className={styles.header}>
        <h2 id={tituloId} className={styles.title}>
          {title}
        </h2>
        {closable && (
          <button type="button" className={iconStyles.iconButton} aria-label={t('modal.close')} onClick={pedirCierre}>
            <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className={styles.body} data-modal-body>
        {children}
      </div>
      {confirmando ? (
        <div className={`${styles.footer} ${styles.confirm}`} data-modal-footer>
          <div className={styles.confirmText}>
            <p className={styles.confirmTitle}>
              <FontAwesomeIcon icon={faTriangleExclamation} className={styles.confirmIcon} aria-hidden="true" />
              {t('admin.unsaved.title')}
            </p>
            <p>{t('admin.unsaved.text')}</p>
          </div>
          <div className={styles.actions}>
            <Button variant="outline" onClick={onClose}>
              {t('admin.unsaved.leave')}
            </Button>
            <Button ref={seguirRef} onClick={() => setConfirmando(false)}>
              {t('admin.unsaved.stay')}
            </Button>
          </div>
        </div>
      ) : (
        footer && (
          <div className={styles.footer} data-modal-footer>
            <div className={`${styles.actions} ${primaryFirst ? styles.primaryFirst : ''}`}>{footer}</div>
          </div>
        )
      )}
    </dialog>
  );
}
