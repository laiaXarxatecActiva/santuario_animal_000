import { zodResolver } from '@hookform/resolvers/zod';
import {
  ANIMAL_SEXES,
  animalBodySchema,
  type AdminAnimalDto,
  type AnimalBody,
  type AnimalData,
} from '@sanctuary/shared';
import { Controller, useForm, type UseFormSetError } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useAdminSpecies } from '../../hooks/useAdmin';
import { useZones } from '../../hooks/useWork';
import { useUnsavedChanges } from '../../hooks/useUnsavedChanges';
import { Button, ButtonLink } from '../Button';
import { SelectField, TextAreaField, TextField } from '../FormFields';
import { Switch } from '../Switch';
import { SaveBar } from './SaveBar';
import styles from './AnimalForm.module.css';

export const ANIMAL_FIELDS = [
  'name',
  'speciesId',
  'sex',
  'approxBirthDate',
  'arrivalDate',
  'rescueStory',
  'temperament',
  'specialNeeds',
  'healthSummary',
  'isAdoptable',
  'isPublished',
  'zoneId',
] as const;

/** Lo que puede hacer quien envía el formulario cuando responde el servidor. */
export interface AccionesAnimalForm {
  setError: UseFormSetError<AnimalBody>;
  /** Edición guardada: lo escrito pasa a ser lo guardado (sin cambios pendientes). */
  guardado: () => void;
  /** Alta creada: se puede ir a la ficha sin el aviso de cambios sin guardar. */
  permitirSalida: () => void;
}

interface AnimalFormProps {
  /** Con animal, edición ([Descartar cambios] [■ Guardar cambios]); sin él, alta. */
  animal?: AdminAnimalDto;
  /** En el alta, adónde lleva «Cancelar». */
  cancelTo?: string;
  submitLabel: string;
  submittingLabel: string;
  pending: boolean;
  onSubmit: (datos: AnimalData, acciones: AccionesAnimalForm) => void;
}

const valoresIniciales = (a?: AdminAnimalDto): AnimalBody => ({
  name: a?.name ?? '',
  speciesId: a?.species.id ?? '',
  sex: a?.sex ?? '',
  approxBirthDate: a?.approxBirthDate ?? '',
  arrivalDate: a?.arrivalDate ?? '',
  rescueStory: a?.rescueStory ?? '',
  temperament: a?.temperament ?? '',
  specialNeeds: a?.specialNeeds ?? '',
  healthSummary: a?.healthSummary ?? '',
  isAdoptable: a?.isAdoptable ?? true,
  isPublished: a?.isPublished ?? false,
  zoneId: a?.zone?.id ?? '',
});

// Formulario de alta y edición de un animal (CU-28, SCREENS §5.4 pestaña «Datos»).
// Un animal fallecido o trasladado no lo usa: sus datos solo se consultan (RN-22).
export function AnimalForm({ animal, cancelTo, submitLabel, submittingLabel, pending, onSubmit }: AnimalFormProps) {
  const { t } = useTranslation();
  const especies = useAdminSpecies();
  const zonas = useZones();
  // CU-52: las zonas activas y, si está en una desactivada, también esa.
  const opcionesZona = (zonas.data ?? []).filter((z) => z.isActive || z.id === animal?.zone?.id);
  const {
    register,
    control,
    handleSubmit,
    setError,
    reset,
    getValues,
    formState: { errors, isDirty },
  } = useForm<AnimalBody, unknown, AnimalData>({
    resolver: zodResolver(animalBodySchema),
    defaultValues: valoresIniciales(animal),
  });
  const { ventana, permitirSalida } = useUnsavedChanges(isDirty && !pending);
  const acciones: AccionesAnimalForm = { setError, guardado: () => reset(getValues()), permitirSalida };
  const opcional = (clave: string) => t('form.optional', { label: t(clave) });

  return (
    <form noValidate className={styles.form} onSubmit={handleSubmit((datos) => onSubmit(datos, acciones))}>
      <div className={styles.columns}>
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>{t('admin.animal.identification')}</legend>
          <TextField label={t('admin.animal.name')} error={errors.name?.message} {...register('name')} />
          <SelectField label={t('admin.animal.species')} error={errors.speciesId?.message} {...register('speciesId')}>
            <option value="">{t('form.choose')}</option>
            {especies.data?.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </SelectField>
          <SelectField label={opcional('admin.animal.zone')} error={errors.zoneId?.message} {...register('zoneId')}>
            <option value="">{t('form.choose')}</option>
            {opcionesZona.map((z) => (
              <option key={z.id} value={z.id}>
                {z.name}
              </option>
            ))}
          </SelectField>
          <SelectField label={t('admin.animal.sex')} error={errors.sex?.message} {...register('sex')}>
            <option value="">{t('form.choose')}</option>
            {ANIMAL_SEXES.map((s) => (
              <option key={s} value={s}>
                {t(`animal.sex.${s}`)}
              </option>
            ))}
          </SelectField>
          <TextField
            type="date"
            label={opcional('admin.animal.approxBirthDate')}
            error={errors.approxBirthDate?.message}
            {...register('approxBirthDate')}
          />
          <TextField
            type="date"
            label={t('admin.animal.arrivalDate')}
            error={errors.arrivalDate?.message}
            {...register('arrivalDate')}
          />
        </fieldset>
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>{t('admin.animal.publication')}</legend>
          <Controller
            control={control}
            name="isPublished"
            render={({ field }) => (
              <Switch
                label={t('admin.animal.isPublished')}
                help={t('admin.animal.isPublishedHelp')}
                name={field.name}
                ref={field.ref}
                checked={Boolean(field.value)}
                onChange={(e) => field.onChange(e.target.checked)}
              />
            )}
          />
          <Controller
            control={control}
            name="isAdoptable"
            render={({ field }) => (
              <Switch
                label={t('admin.animal.isAdoptable')}
                help={t('admin.animal.isAdoptableHelp')}
                name={field.name}
                ref={field.ref}
                checked={Boolean(field.value)}
                onChange={(e) => field.onChange(e.target.checked)}
              />
            )}
          />
          {errors.isAdoptable?.message && (
            <p className={styles.error} role="alert">
              {errors.isAdoptable.message}
            </p>
          )}
        </fieldset>
      </div>
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>{t('admin.animal.texts')}</legend>
        <TextAreaField
          label={opcional('admin.animal.rescueStory')}
          error={errors.rescueStory?.message}
          {...register('rescueStory')}
        />
        <TextAreaField
          label={opcional('admin.animal.temperament')}
          rows={4}
          error={errors.temperament?.message}
          {...register('temperament')}
        />
        <TextAreaField
          label={opcional('admin.animal.specialNeeds')}
          rows={4}
          error={errors.specialNeeds?.message}
          {...register('specialNeeds')}
        />
        <TextAreaField
          label={opcional('admin.animal.healthSummary')}
          help={t('admin.animal.healthHelp')}
          rows={4}
          error={errors.healthSummary?.message}
          {...register('healthSummary')}
        />
      </fieldset>
      {/* Siempre a la vista, pegada abajo (DESIGN_SYSTEM §8.9). */}
      <SaveBar dirty={animal !== undefined && isDirty}>
        <Button type="submit" disabled={pending || (animal !== undefined && !isDirty)}>
          {pending ? submittingLabel : submitLabel}
        </Button>
        {animal ? (
          <Button variant="outline" disabled={!isDirty || pending} onClick={() => reset()}>
            {t('admin.common.discard')}
          </Button>
        ) : (
          // «Cancelar» cancela: vuelve al listado sin preguntar.
          <ButtonLink variant="outline" to={cancelTo ?? '/admin/animals'} onClick={permitirSalida}>
            {t('admin.common.cancel')}
          </ButtonLink>
        )}
      </SaveBar>
      {ventana}
    </form>
  );
}
