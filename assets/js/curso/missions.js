import { MISSIONS, MISSION_TOPICS } from './missions-data.js';

export const TOPICS = MISSION_TOPICS;

export const LEVELS = MISSIONS.map(mission => ({ ...mission }));

export const DEFAULT_LEVEL_ID = 'condicionales-01';

export function getLevel(id) {
  return LEVELS.find(level => level.id === id);
}

export function getLevelByEngineId(engineId) {
  return LEVELS.find(level => level.engineId === engineId);
}

export function getTopicLevels(topic) {
  return LEVELS.filter(level => level.topic === topic);
}

export function getNextLevel(id) {
  const idx = LEVELS.findIndex(level => level.id === id);
  if (idx === -1 || idx === LEVELS.length - 1) {
    return null;
  }
  return LEVELS[idx + 1];
}
