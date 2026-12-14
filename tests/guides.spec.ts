import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import en from '../src/i18n/en.json';
import zh from '../src/i18n/zh-TW.json';
import { fieldKeys } from '../src/i18n/fieldKeys';
import { parseResource } from '../src/search/core.mjs';

const atlas = (name: string) => JSON.parse(fs.readFileSync('content/atlas/' + name + '.json', 'utf8'));
const resources = fs.readdirSync('content/resources').filter(f => f.endsWith('.md'))
  .map(f => parseResource(fs.readFileSync('content/resources/' + f, 'utf8')).meta);

describe.each([['English', en], ['Traditional Chinese', zh]] as const)('%s reading guides', (lang, dictionary) => {
  const copy: Record<string, string> = dictionary;
  const keys = (prefix: string) => Object.keys(copy).filter(k => k.startsWith(prefix)).map(k => k.slice(prefix.length)).sort();
  it('covers every concept, accepted connection and course', () => {
    const concepts = atlas('concepts').map((x: {id: string}) => x.id).sort();
    expect(keys('guide.ask.')).toEqual(concepts);
    expect(keys('guide.idea.')).toEqual(concepts);
    const edges = atlas('concept_edges').filter((x: {status: string}) => x.status === 'accepted');
    expect(keys('guide.edge.')).toEqual(edges.map((x: {id: string}) => x.id).sort());
    for (const edge of edges) expect(copy['guide.' + edge.type]).toBeTruthy();
    expect(keys('guide.course.')).toEqual(atlas('courses').map((x: {id: string}) => x.id).sort());
    for (const key of Object.keys(copy).filter(k => k.startsWith('guide.idea.') || k.startsWith('guide.edge.'))) {
      expect(copy[key]).toMatch(lang === 'English' ? /[a-z]/ : /[\u3400-\u9fff]/);
    }
  });
  it('covers each directory name independently of its position', () => {
    const colleges = atlas('units_overview').colleges;
    expect(Object.keys(fieldKeys).sort()).toEqual(colleges.flatMap((x: {units: string[]}) => x.units).sort());
    for (const c of colleges) expect(copy['guide.college.' + (c.college_id || 'other')]).toBeTruthy();
    for (const key of Object.values(fieldKeys)) expect(copy[key]).toBeTruthy();
  });
  it('has reading guides only for public catalog IDs', () => {
    expect(keys('guide.resource.')).toEqual(resources.filter(m => m.access === 'public').map(m => m.id).sort());
  });
});
