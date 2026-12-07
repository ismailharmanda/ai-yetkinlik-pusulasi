import type { QuizBank } from '../types';
import { CORE_QUIZ } from './core';
import { BACKEND_QUIZ } from './backend';
import { FRONTEND_QUIZ } from './frontend';
import { MOBILE_QUIZ } from './mobile';
import { QA_QUIZ } from './qa';
import { ANALYST_QUIZ } from './analyst';
import { PM_QUIZ } from './pm';
import { UX_QUIZ } from './ux';
import { DEVOPS_QUIZ } from './devops';
import { DATA_QUIZ } from './data';

export const QUIZZES: QuizBank = {
  ...CORE_QUIZ,
  ...BACKEND_QUIZ,
  ...FRONTEND_QUIZ,
  ...MOBILE_QUIZ,
  ...QA_QUIZ,
  ...ANALYST_QUIZ,
  ...PM_QUIZ,
  ...UX_QUIZ,
  ...DEVOPS_QUIZ,
  ...DATA_QUIZ,
};

export const QUIZ_COUNT = Object.values(QUIZZES).reduce((s, q) => s + q.length, 0);
