import { faArrowUpRightFromSquare, faChevronDown, faTrashCan } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ANIMAL_STATUSES, type AdminAnimalDto, type AnimalStatus } from '@sanctuary/shared';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, Outlet, useNavigate, useOutletContext, useParams } from 'react-router';
import { adminApi } from '../../api/admin';
import { Alert } from '../../components/Alert';
import { AnimalStatusBadges } from '../../components/AnimalStatusBadges';
import { Button, ButtonLink } from '../../components/Button';
import { TextAreaField, TextField } from '../../components/FormFields';
import { Modal } from '../../components/Modal';
import { Switch } from '../../components/Switch';
import { ADMIN_KEY, adminAnimalKey, useAdminAnimal } from '../../hooks/useAdmin';
import { useSession } from '../../hooks/useSession';
import { ApiError } from '../../api/client';
import { errorMessage } from '../../utils/apiErrors';
import { flashState } from '../../utils/flash';
import { formatDate } from '../../utils/format';
import { esArchivado } from '../../utils/animal';
import { parseId } from '../../utils/routeParams';
import styles from './AnimalAdminPage.module.css';
import pageStyles from './AdminPage.module.css';

export type Aviso = { type: 'success' | 'error'; message: string };

/** RN-22: un fallecido o trasladado solo se consulta; el administrador puede corregir su estado. */
function AvisoSoloConsulta() {
  const { t } = useTranslation();
  const { user } = useSession();
  return (
    <Alert type="info">
      {t('admin.animal.readOnly')}
      {user?.role === 'admin' && ` ${t('admin.animal.readOnlyAdmin')}`}
    </Alert>
  );
}

/** Lo que reciben las pestañas de la ficha. */
export interface AnimalTabContext {
  animal: AdminAnimalDto;
  avisar: (aviso: Aviso | null) => void;
}

export const useAnimalTab = () => useOutletContext<AnimalTabContext>();

/** Hoy en el navegador, como `YYYY-MM-DD`. */
const hoyLocal = () => new Intl.DateTimeFormat('sv-SE').format(new Date());

// CU-28 ficha del animal en el panel (SCREENS §5.4): encabezado, estado,
// borrado y pestañas.
export function AnimalAdminPage() {
  const { t } = useTranslation();
  const id = parseId(useParams().id);
  const animal = useAdminAnimal(id);
  const [aviso, setAviso] = useState<Aviso | null>(null);

  if (animal.isError || id === undefined) {
    return (
      <div className={pageStyles.page}>
        <h1>{t('admin.animals.notFound')}</h1>
        <p>
          <Link to="/admin/animals">{t('admin.animals.backToList')}</Link>
        </p>
      </div>
    );
  }
  if (!animal.data) return <p aria-busy="true">{t('common.loading')}</p>;
  const datos = animal.data;

  return (
    <div className={pageStyles.page}>
      <nav aria-label={t('animalPage.breadcrumb')} className={pageStyles.muted}>
        <Link to="/admin/animals">{t('admin.animals.title')}</Link> › {datos.name}
      </nav>
      <Cabecera animal={datos} avisar={setAviso} />
      {esArchivado(datos.status) && <AvisoSoloConsulta />}
      {aviso && (
        <Alert type={aviso.type} onClose={() => setAviso(null)}>
          {aviso.message}
        </Alert>
      )}
      <nav aria-label={t('admin.animal.tabs')} className={styles.tabs}>
        <NavLink to={`/admin/animals/${datos.id}`} end className={styles.tab}>
          {t('admin.animal.tabData')}
        </NavLink>
        <NavLink to={`/admin/animals/${datos.id}/photos`} className={styles.tab}>
          {t('admin.animal.tabPhotos')}
        </NavLink>
        <NavLink to={`/admin/animals/${datos.id}/updates`} className={styles.tab}>
          {t('admin.animal.tabUpdates')}
        </NavLink>
        <NavLink to={`/admin/animals/${datos.id}/vet`} className={styles.tab}>
          {t('admin.animal.tabVet')}
        </NavLink>
        <NavLink to={`/admin/animals/${datos.id}/care`} className={styles.tab}>
          {t('admin.animal.tabCare')}
        </NavLink>
      </nav>
      <Outlet context={{ animal: datos, avisar: setAviso } satisfies AnimalTabContext} />
    </div>
  );
}

function Cabecera({ animal, avisar }: { animal: AdminAnimalDto; avisar: (a: Aviso | null) => void }) {
  const { t } = useTranslation();
  const { user } = useSession();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [menu, setMenu] = useState(false);
  const [archivarComo, setArchivarComo] = useState<AnimalStatus | null>(null);
  const [fecha, setFecha] = useState(hoyLocal);
  // CU-33 paso 3: mensaje para los adoptantes (fallecimiento con adopciones abiertas).
  const [mensaje, setMensaje] = useState('');
  const [errorMensaje, setErrorMensaje] = useState<string | null>(null);
  // CU-12: en un fallecimiento, mostrarlo en «En memoria».
  const [enMemoria, setEnMemoria] = useState(false);
  const [borrando, setBorrando] = useState(false);
  // CU-33: el administrador devuelve al santuario un animal archivado por error.
  const [devolverA, setDevolverA] = useState<AnimalStatus | null>(null);
  const archivado = esArchivado(animal.status);
  const puedeCambiarEstado = !archivado || user?.role === 'admin';

  const pideMensaje = archivarComo === 'deceased' && animal.openAdoptions > 0;

  const cambiarEstado = useMutation({
    mutationFn: (cambio: { status: AnimalStatus; date?: string; message?: string; showInMemorial?: boolean }) =>
      adminApi.animals.changeStatus(animal.id, cambio),
    onSuccess: async (actualizado) => {
      setArchivarComo(null);
      setDevolverA(null);
      queryClient.setQueryData(adminAnimalKey(animal.id), actualizado);
      avisar({
        type: 'success',
        message: t('admin.animal.statusChanged', { status: t(`admin.animalStatus.${actualizado.status}`) }),
      });
      await queryClient.invalidateQueries({ queryKey: [...ADMIN_KEY, 'animals', 'list'] });
    },
    onError: (e) => {
      // 3a: el error del mensaje se queda en el diálogo.
      const enMensaje = e instanceof ApiError ? e.details?.find((d) => d.field === 'message') : undefined;
      if (enMensaje) {
        setErrorMensaje(enMensaje.message);
        return;
      }
      setArchivarComo(null);
      setDevolverA(null);
      avisar({ type: 'error', message: errorMessage(t, e) });
    },
  });

  const registrar = () => {
    if (!archivarComo) return;
    if (pideMensaje && mensaje.trim() === '') {
      setErrorMensaje(t('admin.animal.farewellRequired'));
      return;
    }
    cambiarEstado.mutate({
      status: archivarComo,
      date: fecha,
      ...(pideMensaje ? { message: mensaje } : {}),
      ...(archivarComo === 'deceased' && enMemoria ? { showInMemorial: true } : {}),
    });
  };

  const borrar = useMutation({
    mutationFn: () => adminApi.animals.remove(animal.id),
    onSuccess: async () => {
      queryClient.removeQueries({ queryKey: adminAnimalKey(animal.id) });
      await queryClient.invalidateQueries({ queryKey: ADMIN_KEY });
      await navigate('/admin/animals', {
        state: flashState({ type: 'success', message: t('admin.animal.deleted', { name: animal.name }) }),
      });
    },
    onError: (e) => {
      setBorrando(false);
      avisar({ type: 'error', message: errorMessage(t, e) });
    },
  });

  const elegirEstado = (status: AnimalStatus) => {
    setMenu(false);
    avisar(null);
    if (esArchivado(status)) {
      setFecha(hoyLocal());
      setMensaje('');
      setErrorMensaje(null);
      setEnMemoria(false);
      setArchivarComo(status);
    } else if (archivado) {
      setDevolverA(status);
    } else {
      cambiarEstado.mutate({ status });
    }
  };

  /** A4 y RN-17: con historial de adopciones no se borra; se explica sin preguntar. */
  const pedirBorrado = () => {
    if (animal.hasAdoptionHistory) avisar({ type: 'error', message: t('errors.ANIMAL_HAS_ADOPTIONS') });
    else setBorrando(true);
  };

  return (
    <div className={pageStyles.header}>
      <div>
        <h1>{animal.name}</h1>
        <div className={pageStyles.badges}>
          <AnimalStatusBadges status={animal.status} isPublished={animal.isPublished} />
          {animal.statusChangedAt && (
            <span className={pageStyles.muted}>
              {t('admin.animal.statusSince', { date: formatDate(animal.statusChangedAt) })}
            </span>
          )}
        </div>
      </div>
      <div className={pageStyles.headerActions}>
        {animal.isPublished && !archivado && (
          <ButtonLink
            to={`/animals/${animal.id}`}
            variant="ghost"
            icon={faArrowUpRightFromSquare}
            target="_blank"
            rel="noopener"
          >
            {t('admin.animal.viewOnSite')}
          </ButtonLink>
        )}
        {puedeCambiarEstado && (
          <div className={styles.menu}>
            <Button variant="outline" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
              {t('admin.animal.changeStatus')}
              <FontAwesomeIcon icon={faChevronDown} aria-hidden="true" />
            </Button>
            {menu && (
              <ul className={styles.menuPanel}>
                {ANIMAL_STATUSES.filter((s) => s !== animal.status).map((s) => (
                  <li key={s}>
                    <button type="button" className={styles.menuItem} onClick={() => elegirEstado(s)}>
                      {t(`admin.animalStatus.${s}`)}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {user?.role === 'admin' && (
          <Button variant="ghost" icon={faTrashCan} onClick={pedirBorrado}>
            {t('admin.animal.delete')}
          </Button>
        )}
      </div>

      <Modal
        open={archivarComo !== null}
        title={t(archivarComo === 'deceased' ? 'admin.animal.confirmDeceased' : 'admin.animal.confirmTransferred', {
          name: animal.name,
        })}
        onClose={() => setArchivarComo(null)}
        dirty={mensaje !== '' || fecha !== hoyLocal() || enMemoria}
        footer={(pedirCierre) => (
          <>
            <Button variant="outline" onClick={pedirCierre}>
              {t('admin.common.cancel')}
            </Button>
            <Button disabled={cambiarEstado.isPending || fecha === ''} onClick={registrar}>
              {cambiarEstado.isPending ? t('admin.animal.registering') : t('admin.animal.register')}
            </Button>
          </>
        )}
      >
        <div className={pageStyles.modalForm}>
          <p>
            {animal.openAdoptions > 0
              ? t('admin.animal.closesAdoptions', { count: animal.openAdoptions })
              : t('admin.animal.noOpenAdoptions')}
          </p>
          <TextField
            type="date"
            label={t('admin.animal.eventDate')}
            value={fecha}
            max={hoyLocal()}
            onChange={(e) => setFecha(e.target.value)}
          />
          {archivarComo === 'transferred' && animal.openAdoptions > 0 && <p>{t('admin.animal.transferNotice')}</p>}
          {pideMensaje && (
            <TextAreaField
              label={t('admin.animal.farewellMessage')}
              help={t('admin.animal.farewellHelp')}
              required
              rows={5}
              value={mensaje}
              error={errorMensaje ?? undefined}
              onChange={(e) => {
                setMensaje(e.target.value);
                setErrorMensaje(null);
              }}
            />
          )}
          {archivarComo === 'deceased' && (
            <Switch
              label={t('admin.animal.showInMemorial')}
              help={t('admin.animal.showInMemorialHelp')}
              checked={enMemoria}
              onChange={(e) => setEnMemoria(e.target.checked)}
            />
          )}
        </div>
      </Modal>

      <Modal
        open={devolverA !== null}
        title={t('admin.animal.confirmRestore', {
          name: animal.name,
          status: devolverA ? t(`admin.animalStatus.${devolverA}`) : '',
        })}
        onClose={() => setDevolverA(null)}
        footer={
          <>
            <Button variant="outline" data-autofocus onClick={() => setDevolverA(null)}>
              {t('admin.common.cancel')}
            </Button>
            <Button
              disabled={cambiarEstado.isPending}
              onClick={() => devolverA && cambiarEstado.mutate({ status: devolverA })}
            >
              {t('admin.animal.changeStatus')}
            </Button>
          </>
        }
      >
        <p>{t('admin.animal.restoreText')}</p>
        {animal.showInMemorial && <p>{t('admin.animal.restoreMemorial')}</p>}
      </Modal>

      <Modal
        open={borrando}
        title={t('admin.animal.confirmDelete', { name: animal.name })}
        onClose={() => setBorrando(false)}
        footer={
          <>
            <Button variant="outline" onClick={() => setBorrando(false)}>
              {t('admin.common.cancel')}
            </Button>
            <Button disabled={borrar.isPending} onClick={() => borrar.mutate()}>
              {borrar.isPending ? t('admin.common.deleting') : t('admin.common.delete')}
            </Button>
          </>
        }
      >
        <p>{t('admin.animal.confirmDeleteText')}</p>
      </Modal>
    </div>
  );
}
