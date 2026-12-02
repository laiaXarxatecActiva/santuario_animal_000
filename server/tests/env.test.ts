import { describe, expect, it } from 'vitest';
import { extraOrigins, jobsEnabled, loadConfig, loadDatabaseConfig, sanctuaryEmail } from '../src/config/env.js';

const DATABASE_URL = 'postgres://sanctuary:sanctuary@localhost:5432/sanctuary';
const SESSION_SECRET = 'a'.repeat(32);

describe('loadConfig', () => {
  it('aplica los valores por defecto', () => {
    expect(loadConfig({ DATABASE_URL, SESSION_SECRET })).toEqual({
      NODE_ENV: 'development',
      PORT: 3000,
      CLIENT_URL: 'http://localhost:5173',
      DATABASE_URL,
      UPLOADS_DIR: './uploads',
      SESSION_SECRET,
      SMTP_HOST: 'localhost',
      SMTP_PORT: 1025,
      MAIL_FROM: 'Santuario <no-reply@santuario.test>',
      PAYMENT_SIMULATION_MODE: 'always_succeed',
      PAYMENT_SIMULATION_FAILURE_RATE: 0.2,
    });
  });

  it('acepta otra carpeta de archivos subidos', () => {
    expect(loadConfig({ DATABASE_URL, SESSION_SECRET, UPLOADS_DIR: '/srv/uploads' }).UPLOADS_DIR).toBe('/srv/uploads');
  });

  it('convierte PORT a número', () => {
    expect(loadConfig({ DATABASE_URL, SESSION_SECRET, PORT: '4000' }).PORT).toBe(4000);
  });

  it('acepta TEST_DATABASE_URL', () => {
    const TEST_DATABASE_URL = `${DATABASE_URL}_test`;
    expect(loadConfig({ DATABASE_URL, SESSION_SECRET, TEST_DATABASE_URL }).TEST_DATABASE_URL).toBe(TEST_DATABASE_URL);
  });

  it('exige DATABASE_URL', () => {
    expect(() => loadConfig({ SESSION_SECRET })).toThrow(/DATABASE_URL/);
  });

  it('exige un SESSION_SECRET de al menos 32 caracteres', () => {
    expect(() => loadConfig({ DATABASE_URL })).toThrow(/SESSION_SECRET/);
    expect(() => loadConfig({ DATABASE_URL, SESSION_SECRET: 'corto' })).toThrow(/SESSION_SECRET/);
  });

  it('lee la configuración SMTP', () => {
    const config = loadConfig({
      DATABASE_URL,
      SESSION_SECRET,
      SMTP_HOST: 'smtp.test',
      SMTP_PORT: '587',
      SMTP_USER: 'u',
    });
    expect(config).toMatchObject({ SMTP_HOST: 'smtp.test', SMTP_PORT: 587, SMTP_USER: 'u' });
  });

  it('rechaza una DATABASE_URL que no es de PostgreSQL', () => {
    expect(() => loadConfig({ SESSION_SECRET, DATABASE_URL: 'mysql://localhost/sanctuary' })).toThrow(/DATABASE_URL/);
  });

  it('rechaza valores no válidos con un mensaje que nombra la variable', () => {
    expect(() => loadConfig({ DATABASE_URL, SESSION_SECRET, NODE_ENV: 'staging', PORT: 'abc' })).toThrow(
      /NODE_ENV[\s\S]*PORT/,
    );
  });
});

describe('pasarela simulada', () => {
  it('lee el modo y la tasa de fallos', () => {
    const config = loadConfig({
      DATABASE_URL,
      SESSION_SECRET,
      PAYMENT_SIMULATION_MODE: 'random',
      PAYMENT_SIMULATION_FAILURE_RATE: '0.5',
    });
    expect(config).toMatchObject({ PAYMENT_SIMULATION_MODE: 'random', PAYMENT_SIMULATION_FAILURE_RATE: 0.5 });
    expect(() => loadConfig({ DATABASE_URL, SESSION_SECRET, PAYMENT_SIMULATION_MODE: 'a_veces' })).toThrow(
      /PAYMENT_SIMULATION_MODE/,
    );
  });
});

describe('loadDatabaseConfig', () => {
  it('los scripts de base de datos no necesitan SESSION_SECRET', () => {
    expect(loadDatabaseConfig({ DATABASE_URL })).toEqual({
      NODE_ENV: 'development',
      DATABASE_URL,
      UPLOADS_DIR: './uploads',
    });
  });

  it('sigue exigiendo DATABASE_URL', () => {
    expect(() => loadDatabaseConfig({})).toThrow(/DATABASE_URL/);
  });
});

describe('JOBS_ENABLED (TECH_SPEC §11.4)', () => {
  it('sin valor, las tareas programadas están activas; con false, no', () => {
    expect(jobsEnabled(loadConfig({ DATABASE_URL, SESSION_SECRET }))).toBe(true);
    expect(jobsEnabled(loadConfig({ DATABASE_URL, SESSION_SECRET, JOBS_ENABLED: 'true' }))).toBe(true);
    expect(jobsEnabled(loadConfig({ DATABASE_URL, SESSION_SECRET, JOBS_ENABLED: 'false' }))).toBe(false);
  });

  it('rechaza otros valores', () => {
    expect(() => loadConfig({ DATABASE_URL, SESSION_SECRET, JOBS_ENABLED: 'si' })).toThrow(/JOBS_ENABLED/);
  });
});

describe('SANCTUARY_EMAIL (CU-06)', () => {
  it('por defecto santuario@santuario.test; si se indica, debe ser un email', () => {
    expect(sanctuaryEmail(loadConfig({ DATABASE_URL, SESSION_SECRET }))).toBe('santuario@santuario.test');
    const config = loadConfig({ DATABASE_URL, SESSION_SECRET, SANCTUARY_EMAIL: 'buzon@ejemplo.test' });
    expect(sanctuaryEmail(config)).toBe('buzon@ejemplo.test');
    expect(() => loadConfig({ DATABASE_URL, SESSION_SECRET, SANCTUARY_EMAIL: 'buzon' })).toThrow(/SANCTUARY_EMAIL/);
  });
});

describe('EXTRA_ORIGINS (acceso desde otros dispositivos de la red)', () => {
  it('sin valor, ninguna dirección más; si se indica, una lista separada por comas', () => {
    expect(extraOrigins(loadConfig({ DATABASE_URL, SESSION_SECRET }))).toEqual([]);
    const config = loadConfig({
      DATABASE_URL,
      SESSION_SECRET,
      EXTRA_ORIGINS: 'http://192.168.1.50:5173, http://mi-portatil.local:5173',
    });
    expect(extraOrigins(config)).toEqual(['http://192.168.1.50:5173', 'http://mi-portatil.local:5173']);
  });

  it('rechaza lo que no es una dirección web', () => {
    expect(() => loadConfig({ DATABASE_URL, SESSION_SECRET, EXTRA_ORIGINS: '192.168.1.50' })).toThrow(/EXTRA_ORIGINS/);
  });
});
