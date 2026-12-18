// Course bridge (D-88): what a course assumes and where it leads, across DYU. For each concept of the course, the
// curated prerequisite edges (concept_edges.json, accepted) to concepts the course does not teach, where DYU teaches
// those concepts (course_concepts.json), and the first material the persona may open on each. Display only.
import type React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../ui/Icon';
import { useT } from '../../i18n/t';
import { useSettings } from '../../store/settings';
import { useData } from '../../data/store';
import { ResourceTitle } from '../common/Translation';
import * as Checkbox from '@radix-ui/react-checkbox';
import { useReadiness } from '../../store/readiness';

type Step = { k: string; via: string; courses: string[]; rid?: string };

export function useBridge(id: string) {
  const d = useData(); const persona = useSettings((s) => s.persona); const engine = d.engine;
  if (!engine) return null;
  const mine = new Set(d.courseConcepts.filter((x) => x.course_id === id).map((x) => x.concept_id));
  const prereq = d.conceptEdges.filter((e) => e.status === 'accepted' && e.type === 'prerequisite_of');
  const taught = (k: string) => [...new Set(d.courseConcepts.filter((x) => x.concept_id === k && x.course_id !== id).map((x) => x.course_id))].filter((c) => engine.meta.courseById[c]);
  // permissions first: only material this persona may open is offered
  const firstRead = (k: string) => d.resourceList.find((r) => (r.meta.concept_ids || []).includes(k) && engine.allowedFor(r.meta, persona) && r.meta.course_id !== id)?.meta.id;
  const uniq = (xs: Step[]) => xs.filter((x, i) => xs.findIndex((y) => y.k === x.k) === i);
  const before = uniq(prereq.filter((e) => mine.has(e.to) && !mine.has(e.from)).map((e) => ({ k: e.from, via: e.to, courses: taught(e.from), rid: firstRead(e.from) })));
  const after = uniq(prereq.filter((e) => mine.has(e.from) && !mine.has(e.to)).map((e) => ({ k: e.to, via: e.from, courses: taught(e.to), rid: firstRead(e.to) })));
  // readiness (D-91): the chain behind each assumed concept, up to three steps back, so the path can start earlier
  const chain: Step[] = []; let frontier = [...mine];
  for (let depth = 0; depth < 3 && frontier.length; depth++) {
    const next: string[] = [];
    for (const k of frontier) for (const e of prereq) if (e.to === k && !mine.has(e.from) && !chain.some((x) => x.k === e.from)) { chain.push({ k: e.from, via: e.to, courses: taught(e.from), rid: firstRead(e.from) }); next.push(e.from); }
    frontier = next;
  }
  return { before, after, chain };
}

// Render children only when the course has at least one prerequisite or follow-on, so pages never lead with an empty panel.
export function BridgeIf({ id, children }: { id: string; children: React.ReactNode }) {
  const b = useBridge(id);
  return b && b.before.length + b.after.length > 0 ? <>{children}</> : null;
}

export function CourseBridge({ id, compact = false }: { id: string; compact?: boolean }) {
  const t = useT(); const ui = useSettings((s) => s.ui); const d = useData(); const engine = d.engine;
  const b = useBridge(id);
  if (!engine || !b) return null;
  const K = engine.meta.conceptById;
  const lab = (k: string) => (ui === 'zh' ? K[k]?.label_zh : K[k]?.label_en) || k;
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');
  const college = (cid: string) => { const u = engine.meta.unitById[engine.meta.courseById[cid]?.unit_id]; return u?.college_id ? nm(engine.meta.collegeById[u.college_id]) : ''; };
  const myCollege = college(id);
  const Row = ({ s, dir }: { s: Step; dir: 'before' | 'after' }) => (
    <li className="nv-bridge__row">
      <div className="flex flex-wrap items-center gap-2">
        <Link className="nv-qchip nv-qchip--concept" data-domain={K[s.k]?.domain} style={{ paddingRight: 10 }} to={`/concept/${s.k}`}>{lab(s.k)}</Link>
        <span className="body-s nv-bridge__via">{t(dir === 'before' ? 'bridge.needFor' : 'bridge.buildsOn', { c: lab(s.via) })}</span>
      </div>
      {s.courses.length > 0 && <p className="body-s nv-bridge__where"><Icon name="Landmark" size={14} />{t('bridge.taughtIn')}{' '}
        {s.courses.slice(0, compact ? 2 : 4).map((cid, i) => <span key={cid}>{i > 0 && '、'}<Link className="nv-link" to={`/course/${cid}`}>{nm(engine.meta.courseById[cid])}</Link>
          {college(cid) && college(cid) !== myCollege && <span className="nv-badge nv-bridge__cross">{college(cid)}</span>}</span>)}</p>}
      {s.rid && <p className="body-s nv-bridge__read"><Icon name="BookOpen" size={14} />{t('bridge.read')} <Link className="nv-link" to={`/r/${s.rid}`}><ResourceTitle meta={d.resources[s.rid].meta} short /></Link></p>}
    </li>);
  const empty = b.before.length + b.after.length === 0;
  return (
    <div className="nv-bridge">
      {empty ? <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('bridge.none')}</p> : <>
        {b.before.length > 0 && <><p className="title-s nv-bridge__h"><Icon name="ArrowLeft" />{t('bridge.before')}</p><ul className="nv-bridge__list">{b.before.map((s) => <Row key={s.k} s={s} dir="before" />)}</ul></>}
        {b.after.length > 0 && <><p className="title-s nv-bridge__h"><Icon name="ArrowRight" />{t('bridge.after')}</p><ul className="nv-bridge__list">{b.after.map((s) => <Row key={s.k} s={s} dir="after" />)}</ul></>}
      </>}
      <p className="body-s" style={{ margin: '8px 0 0', color: 'var(--text-tertiary)' }}>{t('bridge.note')}</p>
    </div>);
}

// Readiness check (D-91): the student marks which assumed concepts they already know; the rest become a reading path,
// ordered so that a concept comes before the ones that build on it. Self-reported and kept in this browser.
export function Readiness({ id }: { id: string }) {
  const t = useT(); const ui = useSettings((s) => s.ui); const d = useData(); const engine = d.engine;
  const b = useBridge(id); const known = useReadiness((s) => s.known[id]) || []; const toggle = useReadiness((s) => s.toggle);
  if (!engine || !b) return null;
  if (b.before.length === 0) return <CourseBridge id={id} compact />;
  const items = b.chain;
  const K = engine.meta.conceptById;
  const lab = (k: string) => (ui === 'zh' ? K[k]?.label_zh : K[k]?.label_en) || k;
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');
  const prereq = d.conceptEdges.filter((e) => e.status === 'accepted' && e.type === 'prerequisite_of');
  const memo: Record<string, number> = {};
  const depth = (k: string, seen = new Set<string>()): number => { if (k in memo) return memo[k]; if (seen.has(k)) return 0; seen.add(k);
    const ps = prereq.filter((e) => e.to === k).map((e) => depth(e.from, seen)); return (memo[k] = ps.length ? 1 + Math.max(...ps) : 0); };
  const todo = items.filter((s) => !known.includes(s.k)).sort((x, y) => depth(x.k) - depth(y.k));
  return (
    <div className="nv-bridge">
      <p className="body-s" style={{ margin: '0 0 8px', color: 'var(--text-secondary)' }}>{t('ready.lead')}</p>
      <p className="title-s nv-bridge__h"><Icon name="ListChecks" />{t('ready.assumes', { n: items.length - todo.length, total: items.length })}</p>
      <ul className="nv-bridge__list">{[...items].sort((x, y) => depth(x.k) - depth(y.k)).map((s) => { const c = known.includes(s.k); return (
        <li key={s.k} className="nv-bridge__row"><label className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
          <Checkbox.Root className={`nv-check${c ? ' is-checked' : ''}`} checked={c} data-checked={c || undefined} onCheckedChange={() => toggle(id, s.k)} aria-label={t('ready.know', { c: lab(s.k) })}><Checkbox.Indicator><Icon name="Check" size={14} /></Checkbox.Indicator></Checkbox.Root>
          <span className="body-s">{t('ready.know', { c: lab(s.k) })}</span></label></li>); })}</ul>
      <p className="title-s nv-bridge__h"><Icon name="Route" />{t('ready.path')}</p>
      {todo.length === 0 ? <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('ready.done')}</p> :
        <ol className="nv-bridge__list nv-ready__path">{todo.map((s, i) => { const cid = s.courses[0]; return (
          <li key={s.k} className="nv-bridge__row"><span className="flex items-start gap-2"><span className="nv-step__num">{i + 1}</span>
            <span className="flex flex-col gap-1">
              <Link className="nv-qchip nv-qchip--concept" data-domain={K[s.k]?.domain} style={{ paddingRight: 10, alignSelf: 'flex-start' }} to={`/concept/${s.k}`}>{lab(s.k)}</Link>
              {cid && <span className="body-s nv-bridge__where"><Icon name="Landmark" size={14} />{t('bridge.taughtIn')} <Link className="nv-link" to={`/course/${cid}`}>{nm(engine.meta.courseById[cid])}</Link></span>}
              {s.rid ? <span className="body-s nv-bridge__read"><Icon name="BookOpen" size={14} />{t('bridge.read')} <Link className="nv-link" to={`/r/${s.rid}`}><ResourceTitle meta={d.resources[s.rid].meta} short /></Link></span>
                : <span className="body-s" style={{ color: 'var(--text-tertiary)' }}>{t('ready.noRead')}</span>}
              <Link className="nv-link body-s inline-flex items-center gap-1" style={{ alignSelf: 'flex-start' }} to={`/search?q=${encodeURIComponent(lab(s.k))}`}><Icon name="Search" size={14} />{t('ready.ask', { c: lab(s.k) })}</Link>
            </span></span></li>); })}</ol>}
      {b.after.length > 0 && <><p className="title-s nv-bridge__h"><Icon name="ArrowRight" />{t('bridge.after')}</p>
        <p className="body-s" style={{ margin: 0 }}>{b.after.map((s, i) => <span key={s.k}>{i > 0 && '、'}<Link className="nv-link" to={`/concept/${s.k}`}>{lab(s.k)}</Link></span>)}</p></>}
      <p className="body-s" style={{ margin: '8px 0 0', color: 'var(--text-tertiary)' }}>{t('ready.note')}</p>
    </div>);
}
