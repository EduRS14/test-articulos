import { ARTICLES_BY_MODULE } from './articles';
import { MODULES_1_TO_5 } from './modules-1-5';
import { MODULES_6_TO_10 } from './modules-6-10';
import { MODULES_11_TO_16 } from './modules-11-16';
import type { ModuleInfo, Question } from '../types/quiz';

const RAW_QUESTIONS: Question[] = [
  ...MODULES_1_TO_5,
  ...MODULES_6_TO_10,
  ...MODULES_11_TO_16,
];

export const QUESTION_BANK: Question[] = RAW_QUESTIONS.map((q) => {
  const meta = ARTICLES_BY_MODULE[q.moduleId];
  return {
    ...q,
    articleTitle: meta?.title ?? q.authors,
    authors: meta?.authors ?? q.authors,
    reference: meta?.reference ?? q.reference,
  };
});

export const MODULES: ModuleInfo[] = Object.values(ARTICLES_BY_MODULE)
  .map((m) => ({
    id: m.moduleId,
    title: m.title,
    authors: m.authors,
    reference: m.reference,
  }))
  .sort((a, b) => a.id - b.id);
