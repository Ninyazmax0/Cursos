/**
 * Registro de rutas de la Academia Python.
 * 1 Tronco Común (20 niveles) + 4 rutas de especialización (20 niveles cada una).
 * @module curso/tracks/index
 */

import { LEGACY_COURSE_DATA } from '../curriculum-data.js';
import { CODE_CHALLENGES } from '../code-challenges.js';
import { CORE_EXAMS } from './core-exams.js';
import { TRACK_A_LEVELS } from './track-a-automatizacion.js';
import { TRACK_B_LEVELS } from './track-b-datos.js';
import { TRACK_C_LEVELS } from './track-c-web.js';
import { TRACK_D_LEVELS } from './track-d-ingenieria.js';
import { TRACK_P_LEVELS } from './proyectos.js';

export const CORE_TRACK_ID = 'core';

const TRACK_META = [
  {
    id: CORE_TRACK_ID,
    title: 'Tronco Común · Fundamentos Sólidos',
    shortTitle: 'Fundamentos',
    tagline: 'Las 20 bases de Python: variables, funciones, datos, errores y clases.',
    accent: '#7dcfff',
    badge: 'Base'
  },
  {
    id: 'P',
    title: 'Ruta P · Proyectos de verdad',
    shortTitle: 'Proyectos',
    tagline: 'Cinco programas que puedes usar en tu computadora. Primero se entienden, después te los llevas.',
    accent: '#ff9e64',
    badge: 'Ruta P'
  },
  {
    id: 'A',
    title: 'Ruta A · Automatización y Sistema',
    shortTitle: 'Automatizar',
    tagline: 'pathlib, os, glob, fechas y regex para que el trabajo lo haga el script.',
    accent: '#9ece6a',
    badge: 'Ruta A'
  },
  {
    id: 'B',
    title: 'Ruta B · Datos del Mundo Real',
    shortTitle: 'Datos',
    tagline: 'JSON, CSV, APIs y analítica: del dato sucio al reporte que se entiende.',
    accent: '#e0af68',
    badge: 'Ruta B'
  },
  {
    id: 'C',
    title: 'Ruta C · Web, Ecosistema y APIs',
    shortTitle: 'Web y APIs',
    tagline: 'pip, venv, librerías reales, contratos HTTP, reintentos y caché.',
    accent: '#bb9af7',
    badge: 'Ruta C'
  },
  {
    id: 'D',
    title: 'Ruta D · Ingeniería, CLI y Proyectos',
    shortTitle: 'Ingeniería',
    tagline: 'Módulos, CLI, máquinas de estado, asserts y pipelines integradores.',
    accent: '#f7768e',
    badge: 'Ruta D'
  }
];

function normalizeLessonCard(card) {
  return {
    ...card,
    dialogo: card.dialogo ?? card.content ?? ''
  };
}

function normalizeLevel(track, raw, index) {
  const id = raw.id || `${track.id}-${String(index + 1).padStart(2, '0')}`;
  return {
    ...raw,
    id,
    trackId: track.id,
    levelId: Number.isFinite(raw.levelId) ? raw.levelId : index + 1,
    index,
    title: raw.title || `Nivel ${index + 1}`,
    isExam: Boolean(raw.isExam),
    exam: raw.exam || null,
    lesson: (Array.isArray(raw.lesson) ? raw.lesson : []).map(normalizeLessonCard),
    quiz: Array.isArray(raw.quiz) ? raw.quiz : [],
    challenge: raw.challenge || null
  };
}

function buildCoreLevels() {
  return LEGACY_COURSE_DATA.map((raw, index) => {
    const id = `core-${String(index + 1).padStart(2, '0')}`;
    const examEntry = CORE_EXAMS[id] || null;
    return {
      id,
      trackId: CORE_TRACK_ID,
      levelId: index + 1,
      index,
      title: raw.title,
      isExam: Boolean(examEntry),
      exam: examEntry ? examEntry.exam : null,
      lesson: (raw.lesson || []).map(normalizeLessonCard),
      quiz: raw.quiz || [],
      challenge: examEntry ? examEntry.challenge : CODE_CHALLENGES[index] || null
    };
  });
}

function buildTrack(trackId, levels) {
  const meta = TRACK_META.find(t => t.id === trackId);
  if (!meta) throw new Error(`Ruta desconocida: ${trackId}`);
  return {
    ...meta,
    levels: levels.map((raw, index) => normalizeLevel(meta, raw, index))
  };
}

export const TRACKS = [
  buildTrack(CORE_TRACK_ID, buildCoreLevels()),
  buildTrack('P', TRACK_P_LEVELS),
  buildTrack('A', TRACK_A_LEVELS),
  buildTrack('B', TRACK_B_LEVELS),
  buildTrack('C', TRACK_C_LEVELS),
  buildTrack('D', TRACK_D_LEVELS)
];

export const TRACK_IDS = TRACKS.map(t => t.id);
