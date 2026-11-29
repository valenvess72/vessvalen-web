import type { Lang } from '../lib/site';
import type { Copy } from './types';
import { en } from './copy/en';
import { es } from './copy/es';
import { no } from './copy/no';
import { ru } from './copy/ru';
import { vi } from './copy/vi';
import { zh } from './copy/zh';

const copyByLang: Record<Lang, Copy> = { en, es, no, zh, vi, ru };

export function getCopy(lang: Lang): Copy {
  return copyByLang[lang];
}

export type { Copy };
