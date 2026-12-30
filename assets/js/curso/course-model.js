/**
 * Modelo unificado del curso: 100 niveles repartidos en 5 rutas.
 * Identidad de nivel = trackId + levelId (id global tipo "core-01" o "A-07").
 * @module curso/course-model
 */

import { TRACKS, CORE_TRACK_ID } from './tracks/index.js';

export { TRACKS, CORE_TRACK_ID };

const levelsById = new Map();
const trackByLevelId = new Map();

for (const track of TRACKS) {
  for (const level of track.levels) {
    levelsById.set(level.id, level);
    trackByLevelId.set(level.id, track);
  }
}

export const ALL_LEVELS = TRACKS.flatMap(track => track.levels);

export function getTrack(trackId) {
  return TRACKS.find(track => track.id === trackId) || TRACKS[0];
}

export function getLevelById(levelId) {
  return levelsById.get(levelId) || null;
}

export function getTrackForLevel(levelId) {
  return trackByLevelId.get(levelId) || null;
}

export function getLevelPosition(levelId) {
  const track = trackByLevelId.get(levelId);
  if (!track) return { trackIndex: 0, levelIndex: 0 };
  return {
    trackIndex: TRACKS.indexOf(track),
    levelIndex: track.levels.findIndex(level => level.id === levelId)
  };
}

export function getLevelByPosition(trackId, levelIndex) {
  const track = getTrack(trackId);
  if (!track) return null;
  return track.levels[levelIndex] || null;
}

export function coreLevelId(index) {
  return `core-${String(index + 1).padStart(2, '0')}`;
}

export function legacyIndexToLevelId(index) {
  const numeric = Number(index);
  if (!Number.isInteger(numeric) || numeric < 0 || numeric >= 20) return null;
  return coreLevelId(numeric);
}

export function levelIdToLegacyIndex(levelId) {
  if (typeof levelId !== 'string' || !levelId.startsWith('core-')) return -1;
  const numeric = Number(levelId.slice(5));
  if (!Number.isInteger(numeric) || numeric < 1 || numeric > 20) return -1;
  return numeric - 1;
}

export function isExamLevel(level) {
  return Boolean(level && level.isExam);
}

export function getExamLevels() {
  return ALL_LEVELS.filter(isExamLevel);
}

export function countLevels() {
  return ALL_LEVELS.length;
}
