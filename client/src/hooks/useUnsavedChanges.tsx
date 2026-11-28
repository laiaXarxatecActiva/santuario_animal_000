import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useBlocker } from 'react-router';
import { UnsavedChangesModal } from '../components/UnsavedChangesModal';

/** Textos de la ventana; si no se indican, los generales del panel (`admin.unsaved.*`). */
export interface TextosSinGuardar {
  title: string;
  text: string;
  stay: string;
  leave: string;
}

// Salir de una página con cambios sin guardar (DESIGN_SYSTEM §8.4): ir a otra página
// o pestaña abre «Tienes cambios sin guardar», y cerrar o recargar la pestaña del
// navegador pide su aviso. `permitirSalida` deja salir sin preguntar (tras guardar o crear,
// cuando la página lleva sola a otra).
export function useUnsavedChanges(
  hayCambios: boolean,
  textos?: TextosSinGuardar,
): { ventana: ReactNode; permitirSalida: () => void } {
  const { t } = useTranslation();
  const salidaPermitida = useRef(false);

  const bloqueo = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hayCambios && !salidaPermitida.current && currentLocation.pathname !== nextLocation.pathname,
  );
  useEffect(() => {
    if (!hayCambios) return;
    const avisar = (evento: BeforeUnloadEvent) => evento.preventDefault();
    window.addEventListener('beforeunload', avisar);
    return () => window.removeEventListener('beforeunload', avisar);
  }, [hayCambios]);

  const permitirSalida = useCallback(() => {
    salidaPermitida.current = true;
  }, []);

  const ventana = (
    <UnsavedChangesModal
      open={bloqueo.state === 'blocked'}
      title={textos?.title ?? t('admin.unsaved.title')}
      text={textos?.text ?? t('admin.unsaved.text')}
      stayLabel={textos?.stay ?? t('admin.unsaved.stay')}
      leaveLabel={textos?.leave ?? t('admin.unsaved.leave')}
      onStay={() => bloqueo.reset?.()}
      onLeave={() => bloqueo.proceed?.()}
    />
  );
  return { ventana, permitirSalida };
}
