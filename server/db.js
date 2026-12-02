// Base de dados SQLite.
// Usa o módulo "node:sqlite", que já vem com o Node.js 22 — não é preciso
// instalar nenhum servidor de base de dados. Tudo fica num só ficheiro:
// data/unijoob.db (criado automaticamente no primeiro arranque).
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))

export const DB_PATH = process.env.DB_PATH || join(here, '..', 'data', 'unijoob.db')
mkdirSync(dirname(DB_PATH), { recursive: true })

export const db = new DatabaseSync(DB_PATH)

// As chaves estrangeiras (course_id → courses.id) só são verificadas com isto ligado.
db.exec('PRAGMA foreign_keys = ON;')

// Estados possíveis de uma pré-inscrição, pela ordem em que acontecem.
export const STATUSES = ['nova', 'contactada', 'inscrita']

db.exec(`
  CREATE TABLE IF NOT EXISTS courses (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    name             TEXT    NOT NULL,
    description      TEXT    NOT NULL DEFAULT '',
    duration         TEXT,                       -- ex.: "3 meses" (NULL = a confirmar)
    schedule         TEXT,                       -- ex.: "Seg a Sex, 8h–12h"
    start_date       TEXT,                       -- data no formato AAAA-MM-DD
    registration_fee INTEGER,                    -- valor da inscrição em Kz (NULL = a confirmar)
    image_url        TEXT    NOT NULL DEFAULT '',
    visible          INTEGER NOT NULL DEFAULT 1, -- 1 = aparece no site, 0 = escondido
    created_at       TEXT    NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS registrations (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT    NOT NULL,
    phone      TEXT    NOT NULL,
    course_id  INTEGER NOT NULL REFERENCES courses(id),
    message    TEXT    NOT NULL DEFAULT '',
    status     TEXT    NOT NULL DEFAULT 'nova'
                       CHECK (status IN ('nova', 'contactada', 'inscrita')),
    created_at TEXT    NOT NULL DEFAULT (datetime('now'))
  );
`)
