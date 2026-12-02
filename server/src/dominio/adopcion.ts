import {
  PUBLIC_ANIMAL_STATUSES,
  type AdoptionStatus,
  type AnimalStatus,
  type PaymentMode,
  type PaymentStatus,
} from '@sanctuary/shared';

// Reglas de las adopciones (RN-06, RN-07) y de las fechas de sus cuotas.

export const DIAS_PARA_COMPLETAR_PAGO = 7;
/** RN-14: compromiso de una actualización cada 14 días. */
export const DIAS_ENTRE_ACTUALIZACIONES = 14;
const DIA_MS = 24 * 60 * 60 * 1000;

/** RN-06: disponible para adoptar y en el santuario o en tratamiento (la publicación la filtra la consulta). */
export function esAdoptable(animal: { status: AnimalStatus; isAdoptable: boolean }): boolean {
  return animal.isAdoptable && (PUBLIC_ANIMAL_STATUSES as readonly AnimalStatus[]).includes(animal.status);
}

/** CU-50: la cuota manual se avisa (y se puede pagar) desde 7 días antes. */
export const DIAS_AVISO_CUOTA_MANUAL = 7;
/** CU-50: días de margen tras la cuota manual antes de pausar la adopción. */
export const DIAS_MARGEN_CUOTA_MANUAL = 7;

/** Datos de una adopción que deciden sus cuotas (CU-43, CU-49, CU-50). Sin forma de pago, automática. */
interface EstadoCuotas {
  status: AdoptionStatus;
  paymentMode?: PaymentMode;
  cancelRequested?: boolean;
  nextBillingDate?: string | null;
}

/** Activa, con pago manual, sin baja y con una próxima cuota. */
const manualEnCurso = (a: EstadoCuotas): a is EstadoCuotas & { nextBillingDate: string } =>
  a.status === 'active' && a.paymentMode === 'manual' && !a.cancelRequested && !!a.nextBillingDate;

/**
 * CU-14: se puede pagar una pendiente creada hace 7 días o menos (RN-07) o una
 * pausada (RN-08). CU-49: una activa con pago manual, desde 7 días antes de la
 * cuota (hace falta `hoy`).
 */
export function puedePagar(adopcion: EstadoCuotas & { createdAt: Date }, ahora: Date, hoy?: string): boolean {
  if (adopcion.status === 'paused') return true;
  if (adopcion.status === 'active') {
    return (
      hoy !== undefined &&
      manualEnCurso(adopcion) &&
      adopcion.nextBillingDate <= sumarDias(hoy, DIAS_AVISO_CUOTA_MANUAL)
    );
  }
  if (adopcion.status !== 'pending') return false;
  return ahora.getTime() - adopcion.createdAt.getTime() <= DIAS_PARA_COMPLETAR_PAGO * DIA_MS;
}

/** CU-50: último día para pagar la cuota manual de `fecha` sin que se pause la adopción. */
export function limiteCuotaManual(fecha: string): string {
  return sumarDias(fecha, DIAS_MARGEN_CUOTA_MANUAL - 1);
}

/** CU-50: pasado el margen sin pagar, la cuota manual está vencida y la adopción se pausa. */
export function cuotaManualVencida(adopcion: EstadoCuotas, hoy: string): boolean {
  return manualEnCurso(adopcion) && limiteCuotaManual(adopcion.nextBillingDate) < hoy;
}

/** CU-50: se avisa una sola vez de cada cuota manual, desde 7 días antes y mientras no esté vencida. */
export function debeAvisarCuotaManual(
  adopcion: EstadoCuotas & { reminderSentFor: string | null },
  hoy: string,
): boolean {
  return (
    manualEnCurso(adopcion) &&
    adopcion.reminderSentFor !== adopcion.nextBillingDate &&
    adopcion.nextBillingDate <= sumarDias(hoy, DIAS_AVISO_CUOTA_MANUAL) &&
    !cuotaManualVencida(adopcion, hoy)
  );
}

/** CU-49: la forma de pago se cambia en una adopción abierta, salvo con la baja pedida. */
export function puedeCambiarFormaDePago(adopcion: { status: AdoptionStatus; cancelRequested: boolean }): boolean {
  if (adopcion.status === 'active') return !adopcion.cancelRequested;
  return adopcion.status === 'pending' || adopcion.status === 'paused';
}

const aFecha = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d)).toISOString().slice(0, 10);

/** Suma meses a una fecha `YYYY-MM-DD`; si el día no existe, usa el último del mes (como PostgreSQL). */
export function sumarMeses(fecha: string, meses: number): string {
  const [y = 0, m = 1, d = 1] = fecha.split('-').map(Number);
  const ultimoDia = new Date(Date.UTC(y, m - 1 + meses + 1, 0)).getUTCDate();
  return aFecha(y, m - 1 + meses, Math.min(d, ultimoDia));
}

/** Suma (o resta) días a una fecha `YYYY-MM-DD`. */
export function sumarDias(fecha: string, dias: number): string {
  const [y = 0, m = 1, d = 1] = fecha.split('-').map(Number);
  return aFecha(y, m - 1, d + dias);
}

const restarDia = (fecha: string) => sumarDias(fecha, -1);

/** La fecha del mismo mes que `fecha` con el día `dia`, o el último del mes si no existe. */
function conDia(fecha: string, dia: number): string {
  const [y = 0, m = 1] = fecha.split('-').map(Number);
  const ultimoDia = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return aFecha(y, m - 1, Math.min(dia, ultimoDia));
}

/**
 * Mes que cubre una cuota que empieza en `inicio` y fecha del siguiente cobro.
 * Si `inicio` se recortó al último día de un mes corto, con `inicioAdopcion` el
 * siguiente cobro recupera el día en que empezó la adopción (o el último del mes
 * si no existe): una adopción del día 31 cobrada el 30 de noviembre vuelve a
 * cobrarse el 31 de diciembre, sin ir perdiendo días.
 */
export function periodoCuota(
  inicio: string,
  inicioAdopcion?: string | null,
): { periodStart: string; periodEnd: string; nextBillingDate: string } {
  const unMesDespues = sumarMeses(inicio, 1);
  const diaInicio = Number(inicio.slice(8, 10));
  const diaAdopcion = inicioAdopcion ? Number(inicioAdopcion.slice(8, 10)) : diaInicio;
  const recortado = diaAdopcion > diaInicio && sumarDias(inicio, 1).endsWith('-01');
  const nextBillingDate = recortado ? conDia(unMesDespues, diaAdopcion) : unMesDespues;
  return { periodStart: inicio, periodEnd: restarDia(nextBillingDate), nextBillingDate };
}

/** RN-15 y TECH_SPEC §18.2: solo una adopción activa da acceso al contenido exclusivo. */
export function veContenidoExclusivo(status: AdoptionStatus): boolean {
  return status === 'active';
}

/**
 * CU-15: fecha prevista de la próxima actualización (RN-14): la última del
 * animal + 14 días o, si no hay ninguna, el inicio de la adopción + 14 días.
 * Solo se muestra en las adopciones activas.
 */
export function proximaActualizacionPrevista(
  adopcion: { status: AdoptionStatus; startDate: string | null },
  ultimaActualizacion: string | null,
): string | null {
  if (!veContenidoExclusivo(adopcion.status)) return null;
  const desde = ultimaActualizacion ?? adopcion.startDate;
  return desde === null ? null : sumarDias(desde, DIAS_ENTRE_ACTUALIZACIONES);
}

/** CU-43: activa, con pago automático, sin baja solicitada y con la cuota vencida hoy o antes (RN-08). */
export function debeCobrarse(
  adopcion: {
    status: AdoptionStatus;
    cancelRequested: boolean;
    nextBillingDate: string | null;
    paymentMode?: PaymentMode;
  },
  hoy: string,
): boolean {
  return (
    adopcion.status === 'active' &&
    adopcion.paymentMode !== 'manual' &&
    !adopcion.cancelRequested &&
    adopcion.nextBillingDate !== null &&
    adopcion.nextBillingDate <= hoy
  );
}

/** CU-44 (RN-07): las pendientes creadas antes de este instante ya no se pueden pagar. */
export function limitePagoPendiente(ahora: Date): Date {
  return new Date(ahora.getTime() - DIAS_PARA_COMPLETAR_PAGO * DIA_MS);
}

/** CU-45 (RN-10): la baja termina el día siguiente al último pagado (`end_date`). */
export function bajaVencida(
  adopcion: { status: AdoptionStatus; cancelRequested: boolean; endDate: string | null },
  hoy: string,
): boolean {
  return (
    adopcion.status === 'active' && adopcion.cancelRequested && adopcion.endDate !== null && adopcion.endDate < hoy
  );
}

/** CU-20 1a: solo se cambia el plan de una adopción activa sin baja solicitada. */
export function puedeCambiarPlan(adopcion: { status: AdoptionStatus; cancelRequested: boolean }): boolean {
  return adopcion.status === 'active' && !adopcion.cancelRequested;
}

export type CambioDePlan =
  | { tipo: 'programado'; nextPlanId: number }
  | { tipo: 'anulado'; nextPlanId: null }
  | { tipo: 'ninguno'; nextPlanId: number | null };

/** CU-20 pasos 3-4: qué pasa con `next_plan_id` al elegir un plan (3a, 3b). */
export function cambioDePlan(actual: { planId: number; nextPlanId: number | null }, elegido: number): CambioDePlan {
  if (elegido === actual.planId) {
    return actual.nextPlanId === null ? { tipo: 'ninguno', nextPlanId: null } : { tipo: 'anulado', nextPlanId: null };
  }
  if (elegido === actual.nextPlanId) return { tipo: 'ninguno', nextPlanId: elegido };
  return { tipo: 'programado', nextPlanId: elegido };
}

/**
 * CU-21 (RN-10): cómo queda la adopción tras la baja. La activa sigue activa
 * hasta el último día pagado; la pendiente se cancela (1a) y la pausada termina
 * el último día pagado (1b). `null` si ya no admite baja. CU-35 4a usa la misma
 * baja al desactivar a un adoptante, con el motivo `admin_cancelled`.
 */
export function bajaAdopcion(
  adopcion: { status: AdoptionStatus; cancelRequested: boolean; nextBillingDate: string | null },
  hoy: string,
  motivo: 'user_cancelled' | 'admin_cancelled' = 'user_cancelled',
): { status: AdoptionStatus; endReason: 'user_cancelled' | 'admin_cancelled' | null; endDate: string } | null {
  const ultimoPagado = adopcion.nextBillingDate === null ? null : sumarDias(adopcion.nextBillingDate, -1);
  if (adopcion.status === 'pending') return { status: 'cancelled', endReason: motivo, endDate: hoy };
  if (ultimoPagado === null || adopcion.cancelRequested) return null;
  if (adopcion.status === 'active') return { status: 'active', endReason: null, endDate: ultimoPagado };
  if (adopcion.status === 'paused') return { status: 'finished', endReason: motivo, endDate: ultimoPagado };
  return null;
}

/** CU-19 4a, 4b: solo los pagos cobrados o devueltos tienen recibo. */
export function tieneRecibo(status: PaymentStatus): status is 'completed' | 'refunded' {
  return status === 'completed' || status === 'refunded';
}
