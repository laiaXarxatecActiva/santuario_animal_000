import { faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Button } from './Button';
import { Modal } from './Modal';
import styles from './UnsavedChangesModal.module.css';

// Ventana «Tienes cambios sin guardar» (DESIGN_SYSTEM §8.4): al salir de una página
// con cambios sin guardar. Lo resaltado es quedarse; salir va a la izquierda, sin resaltar.
interface UnsavedChangesModalProps {
  open: boolean;
  title: string;
  text: string;
  stayLabel: string;
  leaveLabel: string;
  /** Seguir editando (también con la ✕ y Esc). */
  onStay: () => void;
  /** Salir sin guardar. */
  onLeave: () => void;
}

export function UnsavedChangesModal({
  open,
  title,
  text,
  stayLabel,
  leaveLabel,
  onStay,
  onLeave,
}: UnsavedChangesModalProps) {
  return (
    <Modal
      open={open}
      title={
        <span className={styles.title}>
          <FontAwesomeIcon icon={faTriangleExclamation} className={styles.icon} aria-hidden="true" />
          {title}
        </span>
      }
      onClose={onStay}
      footer={
        <>
          <Button variant="outline" onClick={onLeave}>
            {leaveLabel}
          </Button>
          <Button data-autofocus onClick={onStay}>
            {stayLabel}
          </Button>
        </>
      }
    >
      <p>{text}</p>
    </Modal>
  );
}
