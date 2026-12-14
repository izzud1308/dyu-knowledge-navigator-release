import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseResource } from '../src/search/core.mjs';
import { reading } from '../src/translations/reading';
import en from '../src/translations/en.json';
import zh from '../src/translations/zh.json';

const catalog = fs.readdirSync('content/resources').filter(f => f.endsWith('.md'))
  .map(f => parseResource(fs.readFileSync('content/resources/' + f, 'utf8')));
const visible = catalog.filter(r => r.meta.access === 'public');
const literals = (s: string) => s.match(/\$\$[^$]+\$\$|\$[^$]+\$|\x60[^\x60]+\x60/g) || [];

describe('local academic translations', () => {
  it('keeps originals by default and selects catalog titles in both directions', () => {
    expect(visible).toHaveLength(31);
    for (const { meta, units } of visible) {
      for (const lang of ['en', 'zh'] as const) {
        const original = reading(meta, lang, false);
        expect(original.title).toBe(meta.lang === 'en' ? meta.title_en : meta.title_zh);
        expect(original.description).toBeUndefined();
        for (const unit of units) expect(original.passage(unit)).toBeUndefined();
        const on = reading(meta, lang, true);
        expect(on.title).toBeTruthy();
        expect(on.title).toBe(meta['title_' + lang]);
        if (meta.lang.startsWith(lang)) expect(on.active).toBe(false);
      }
    }
  });
  it('ships only eligible IDs and exactly the authorized passages, preserving math and code', () => {
    const ids = { en: [] as string[], zh: [] as string[] };
    let texts = 0, descriptions = 0, bilingual = 0;
    for (const { meta, units } of visible) {
      const lang = meta.lang === 'en' ? 'zh' : 'en';
      const target = reading(meta, lang, true);
      if (['metadata_only', 'link_only'].includes(meta.representation)) {
        expect(target.description).toBeTruthy();
        expect(units).toHaveLength(0);
        descriptions++;
      } else if (meta.external_ai_ok && meta.ingest_allowed) {
        const entry = (lang === 'en' ? en : zh) as Record<string, { units: object }>;
        expect(Object.keys(entry[meta.id].units)).toHaveLength(units.length);
        for (const unit of units) {
          const copy = target.passage(unit);
          expect(copy?.title).toBeTruthy();
          if (meta.id === 'R21') {
            expect(copy?.text).toBeUndefined(); // keep bilingual tables
            bilingual++;
          } else {
            expect(copy?.text).toBeTruthy();
            expect(literals(copy!.text!)).toEqual(literals(unit.text));
            texts++;
          }
        }
      } else {
        for (const u of units) expect(target.passage(u)).toBeUndefined();
        continue;
      }
      ids[lang].push(meta.id);
    }
    expect(Object.keys(en).sort()).toEqual(ids.en.sort());
    expect(Object.keys(zh).sort()).toEqual(ids.zh.sort());
    expect([texts, bilingual, descriptions]).toEqual([191, 4, 4]);
  });
  it('keeps the given bias distinct from the threshold to find or constrain in R04', () => {
    const { meta, units } = visible.find(r => r.meta.id === 'R04')!;
    const zhReading = reading(meta, 'zh', true);
    // Comparing only the ordered math tokens misses a reversal in the surrounding prose.
    expect(zhReading.passage(units[0])?.text).toContain('求臨界電壓 $V_T$，條件為 $V_{SB} = 2$ V');
    expect(zhReading.passage(units[2])?.text).toContain('臨界電壓 $V_T$ 低於 0.7 V，條件為 $V_{SB} = 1$ V');
  });
  it('fails closed for changed permissions and missing IDs, even with an existing translation', () => {
    const { meta, units } = visible.find(r => r.meta.id === 'R37')!;
    for (const change of [{ access: 'course_restricted' }, { access: 'dyu_internal' },
      { external_ai_ok: false }, { ingest_allowed: false }, { id: 'unknown' }]) {
      expect(reading({ ...meta, ...change }, 'en', true).passage(units[0])).toBeUndefined();
    }
    expect(reading(meta, 'en', true).passage({ unit: 'slide', number: 999 })).toBeUndefined();
    for (const r of catalog.filter(r => r.meta.access !== 'public')) {
      expect(reading(r.meta, 'en', true).active).toBe(false);
    }
  });
});
