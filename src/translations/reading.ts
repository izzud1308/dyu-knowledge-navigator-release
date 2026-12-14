// Display only. The index, evidence sentences, copied citations and source units never use this data.
import en from './en.json';
import zh from './zh.json';
import type { Meta, Unit } from '../search/core.mjs';
import type { Lang } from '../store/settings';

type Passage = { title: string; text?: string };
type Entry = { units?: Record<string, Passage>; description?: string };
const catalogs: Record<Lang, Record<string, Entry>> = { en, zh };

export function reading(meta: Meta, target: Lang, enabled: boolean) {
  const original = meta.lang === 'en' ? 'en' : 'zh';
  const active = enabled && meta.access === 'public' && target !== original;
  const sourceTitle = original === 'en' ? meta.title_en : meta.title_zh;
  const targetTitle = active ? (target === 'en' ? meta.title_en : meta.title_zh) : undefined;
  const title = targetTitle || sourceTitle || meta.title_zh || meta.title_en || meta.id;
  const titleLang = targetTitle ? target : original;
  const entry = active ? catalogs[target][meta.id] : undefined;
  const description = meta.representation === 'metadata_only' || meta.representation === 'link_only'
    ? entry?.description : undefined;
  const units = meta.representation === 'full_text' && meta.external_ai_ok === true && meta.ingest_allowed === true
    ? entry?.units : undefined;
  function passage(unit: Pick<Unit, 'number' | 'unit'>) {
    return units?.[unit.unit[0] + String(unit.number).padStart(2, '0')];
  }
  return { title, titleLang: titleLang === 'en' ? 'en' : 'zh-Hant', description, passage, active,
    lang: original === 'en' ? 'en' : 'zh-Hant',
    targetLang: target === 'en' ? 'en' : 'zh-Hant' };
}
