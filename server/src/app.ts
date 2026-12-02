import express, { type Express } from 'express';
import helmet from 'helmet';
import type { Pool } from 'pg';
import type { Logger } from 'pino';
import { pinoHttp } from 'pino-http';
import { DEFAULT_SANCTUARY_EMAIL } from './config/env.js';
import type { Reloj } from './dominio/reloj.js';
import { createJobRunner, type JobRunner } from './jobs/registry.js';
import { createLoadUser } from './middlewares/auth.js';
import { createErrorHandler, notFoundHandler } from './middlewares/error-handler.js';
import { requireJson } from './middlewares/require-json.js';
import { createRequireSameOrigin } from './middlewares/require-same-origin.js';
import { createSessionMiddleware } from './middlewares/session.js';
import { createAdminRoutes } from './routes/admin.routes.js';
import { createAdoptionRoutes } from './routes/adoption.routes.js';
import { createAuthRoutes } from './routes/auth.routes.js';
import { createContributionRoutes } from './routes/contribution.routes.js';
import { createDocumentRoutes } from './routes/document.routes.js';
import { createDonationRoutes } from './routes/donation.routes.js';
import { createFeedRoutes } from './routes/feed.routes.js';
import { createHistoryRoutes } from './routes/history.routes.js';
import { createNotificationRoutes } from './routes/notification.routes.js';
import { createProfileRoutes } from './routes/profile.routes.js';
import { createPublicRoutes } from './routes/public.routes.js';
import type { EmailService } from './services/email/email.service.js';
import type { PaymentGateway } from './services/payment/payment.service.js';
import { createActivityLogService } from './services/activity-log.service.js';
import { createPdfService } from './services/pdf/pdf.service.js';
import { createLocalStorage } from './services/storage/local.storage.js';
import { createActivityAdminService } from './servicios/activity-admin.service.js';
import { createStatsAdminService } from './servicios/stats-admin.service.js';
import { createAdoptionService } from './servicios/adoption.service.js';
import { createAuthService } from './servicios/auth.service.js';
import { createAnimalAdminService } from './servicios/animal-admin.service.js';
import { createContactService } from './servicios/contact.service.js';
import { createContributionService } from './servicios/contribution.service.js';
import { createDocumentService } from './servicios/document.service.js';
import { createDonationService } from './servicios/donation.service.js';
import { createDashboardService } from './servicios/dashboard.service.js';
import { createPlanAdminService } from './servicios/plan-admin.service.js';
import { createUserAdminService } from './servicios/user-admin.service.js';
import { createAdoptionAdminService } from './servicios/adoption-admin.service.js';
import { createDonationAdminService } from './servicios/donation-admin.service.js';
import { createPaymentAdminService } from './servicios/payment-admin.service.js';
import { createHistoryService } from './servicios/history.service.js';
import { createFeedService } from './servicios/feed.service.js';
import { createNotificationService } from './servicios/notification.service.js';
import { createMediaUploader } from './servicios/media-upload.service.js';
import { createPhotoAdminService } from './servicios/photo-admin.service.js';
import { createProfileService } from './servicios/profile.service.js';
import { createPublicCatalogService } from './servicios/public-catalog.service.js';
import { createSpeciesAdminService } from './servicios/species-admin.service.js';
import { createUpdateAdminService } from './servicios/update-admin.service.js';
import { createVetRecordAdminService } from './servicios/vet-record-admin.service.js';
import { createTaskTemplateAdminService } from './servicios/task-template-admin.service.js';
import { createShiftService } from './servicios/shift.service.js';
import { createTaskService } from './servicios/task.service.js';
import { createCareService } from './servicios/care.service.js';
import { createAlertSettingsService } from './servicios/alert-settings.service.js';
import { createHandoverService } from './servicios/handover.service.js';
import { createIncidentService } from './servicios/incident.service.js';
import { createTodayService } from './servicios/today.service.js';
import { createZoneAdminService } from './servicios/zone-admin.service.js';

export interface AppOptions {
  db: Pool;
  reloj: Reloj;
  /** Carpeta de los archivos subidos, servida en `/uploads`. */
  uploadsDir: string;
  /** Firma de la cookie de sesión (SESSION_SECRET). */
  sessionSecret: string;
  /** URL del cliente, para los enlaces de los emails. */
  clientUrl: string;
  /** Otras direcciones desde las que se abre la web (EXTRA_ORIGINS), además de `clientUrl`. */
  extraOrigins?: string[];
  email: EmailService;
  /** Pasarela de pago (simulada; TECH_SPEC §11.1). */
  payments: PaymentGateway;
  /** Producción: cookie `secure` y `trust proxy` (TECH_SPEC §13). */
  production?: boolean;
  /** Borra periódicamente las sesiones caducadas. Desactivado en las pruebas. */
  pruneSessions?: boolean;
  /** Registra las peticiones y los errores inesperados. */
  logger?: Logger;
  /** Sustituye el registro de errores inesperados (500). */
  logError?: (error: unknown) => void;
  /** Buzón del santuario para el formulario de contacto (SANCTUARY_EMAIL). */
  sanctuaryEmail?: string;
  /** Ejecutor de las tareas programadas; por defecto, uno con estas mismas dependencias. */
  jobs?: JobRunner;
}

// Configuración de Express sin `listen`, para que Supertest pueda importarla.
export function createApp(options: AppOptions): Express {
  const { db, reloj, uploadsDir, logger, production = false } = options;
  const app = express();

  app.disable('x-powered-by');
  if (production) app.set('trust proxy', 1);
  // Cabeceras de seguridad (TECH_SPEC §13): CSP, nosniff, Referrer-Policy no-referrer
  // (los enlaces con token no se filtran por el Referer), HSTS, etc.
  app.use(helmet());
  if (logger) {
    app.use(pinoHttp({ logger }));
  }

  const logEmailError = logger
    ? (error: unknown) => logger.error({ err: error }, 'No se ha podido enviar un email')
    : undefined;
  const authService = createAuthService({
    db,
    reloj,
    email: options.email,
    clientUrl: options.clientUrl,
    logEmailError,
  });
  const adoptionService = createAdoptionService({
    db,
    reloj,
    payments: options.payments,
    email: options.email,
    clientUrl: options.clientUrl,
    logEmailError,
  });

  // Fotos y vídeos (TECH_SPEC §11.3), en la carpeta que se sirve en /uploads.
  const storage = createLocalStorage(uploadsDir);
  const media = createMediaUploader(
    storage,
    logger ? (error) => logger.error({ err: error }, 'No se ha podido borrar un archivo subido') : undefined,
  );

  const tasks = createTaskService({ db, reloj });

  const jobs =
    options.jobs ??
    createJobRunner({
      db,
      reloj,
      payments: options.payments,
      email: options.email,
      clientUrl: options.clientUrl,
      logError: logger ? (error, contexto) => logger.error({ err: error }, contexto) : undefined,
    });

  app.use(
    '/api',
    createRequireSameOrigin([options.clientUrl, ...(options.extraOrigins ?? [])]),
    express.json({ limit: '100kb' }),
    requireJson,
  );
  app.use(
    '/api',
    createSessionMiddleware({
      pool: db,
      secret: options.sessionSecret,
      secure: production,
      prune: options.pruneSessions ?? false,
      logError: logger
        ? (error) => logger.error({ err: error }, 'No se han podido borrar las sesiones caducadas')
        : undefined,
    }),
    createLoadUser(authService.findSessionUser),
  );

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });
  app.use('/api/auth', createAuthRoutes(authService, { secureCookies: production }));
  app.use('/api', createAdoptionRoutes(adoptionService));
  app.use('/api', createFeedRoutes(createFeedService({ db })));
  app.use('/api', createHistoryRoutes(createHistoryService({ db, reloj })));
  const contributionService = createContributionService({ db });
  app.use('/api', createContributionRoutes(contributionService));
  const donationService = createDonationService({
    db,
    reloj,
    payments: options.payments,
    email: options.email,
    receiptSecret: options.sessionSecret,
    clientUrl: options.clientUrl,
    logEmailError,
  });
  // CU-22, CU-19 y CU-05: certificado y recibos en PDF.
  app.use(
    '/api',
    createDocumentRoutes(
      createDocumentService({
        db,
        pdf: createPdfService(),
        storage,
        contributions: contributionService,
        donations: donationService,
      }),
    ),
  );
  app.use(
    '/api',
    createDonationRoutes(
      donationService,
      createContactService({
        email: options.email,
        sanctuaryEmail: options.sanctuaryEmail ?? DEFAULT_SANCTUARY_EMAIL,
        logEmailError,
      }),
    ),
  );
  app.use('/api', createNotificationRoutes(createNotificationService({ db })));
  app.use('/api', createProfileRoutes(createProfileService({ db, reloj }), { secureCookies: production }));
  app.use(
    '/api/admin',
    createAdminRoutes({
      dashboard: createDashboardService({ db, reloj }),
      species: createSpeciesAdminService({ db }),
      plans: createPlanAdminService({ db }),
      users: createUserAdminService({
        db,
        reloj,
        email: options.email,
        clientUrl: options.clientUrl,
        logEmailError,
        storage,
        logFileError: logger
          ? (error) => logger.error({ err: error }, 'No se ha podido borrar un archivo de una cuenta eliminada')
          : undefined,
      }),
      donations: createDonationAdminService({
        db,
        reloj,
        payments: options.payments,
        email: options.email,
        logEmailError,
      }),
      payments: createPaymentAdminService({
        db,
        reloj,
        payments: options.payments,
        email: options.email,
        clientUrl: options.clientUrl,
        logEmailError,
      }),
      adoptions: createAdoptionAdminService({
        db,
        reloj,
        payments: options.payments,
        email: options.email,
        clientUrl: options.clientUrl,
        logEmailError,
      }),
      animals: createAnimalAdminService({
        db,
        reloj,
        email: options.email,
        clientUrl: options.clientUrl,
        logEmailError,
      }),
      photos: createPhotoAdminService({ db, media }),
      vetRecords: createVetRecordAdminService({ db, reloj }),
      updates: createUpdateAdminService({
        db,
        reloj,
        media,
        email: options.email,
        clientUrl: options.clientUrl,
        logEmailError,
      }),
      jobs,
      activity: createActivityLogService({
        db,
        logError: logger
          ? (error) => logger.error({ err: error }, 'No se ha podido anotar en el registro de actividad')
          : undefined,
      }),
      activityLogs: createActivityAdminService({ db }),
      stats: createStatsAdminService({ db, reloj }),
      zones: createZoneAdminService({ db }),
      taskTemplates: createTaskTemplateAdminService({ db, reloj }),
      tasks,
      shifts: createShiftService({ db, reloj }),
      care: createCareService({ db, reloj }),
      daily: {
        incidents: createIncidentService({
          db,
          reloj,
          media,
          crearTarea: (datos, autorId, incidentId) => tasks.createOneOff(datos, autorId, incidentId),
        }),
        handover: createHandoverService({ db, reloj }),
        today: createTodayService({ db, reloj }),
        alertSettings: createAlertSettingsService({ db }),
      },
    }),
  );
  app.use('/api', createPublicRoutes(createPublicCatalogService({ db, reloj })));

  // Los errores de cliente de express.static (archivo inexistente, ruta
  // maliciosa) siguen adelante y terminan en el 404 estándar.
  app.use('/uploads', express.static(uploadsDir, { index: false, dotfiles: 'deny' }));

  app.use(['/api', '/uploads'], notFoundHandler);
  app.use(
    createErrorHandler({
      logError: options.logError ?? (logger ? (error) => logger.error({ err: error }, 'Error inesperado') : undefined),
    }),
  );

  return app;
}
