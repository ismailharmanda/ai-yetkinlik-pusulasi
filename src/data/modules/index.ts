import type { Module, TrackId } from '../types';
import { CORE_MODULES } from './core';
import { BACKEND_MODULES } from './backend';
import { FRONTEND_MODULES } from './frontend';
import { MOBILE_MODULES } from './mobile';
import { QA_MODULES } from './qa';
import { ANALYST_MODULES } from './analyst';
import { PM_MODULES } from './pm';
import { UX_MODULES } from './ux';
import { DEVOPS_MODULES } from './devops';
import { DATA_MODULES } from './data';

export const MODULES: Module[] = [
  ...CORE_MODULES,
  ...BACKEND_MODULES,
  ...FRONTEND_MODULES,
  ...MOBILE_MODULES,
  ...QA_MODULES,
  ...ANALYST_MODULES,
  ...PM_MODULES,
  ...UX_MODULES,
  ...DEVOPS_MODULES,
  ...DATA_MODULES,
];

export const MODULE_BY_ID: Record<string, Module> = Object.fromEntries(MODULES.map((m) => [m.id, m]));

export function modulesOfTrack(track: TrackId): Module[] {
  return MODULES.filter((m) => m.track === track).sort((a, b) => a.level - b.level || a.id.localeCompare(b.id));
}
