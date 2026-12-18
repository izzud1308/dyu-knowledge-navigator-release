// Curriculum insights (D-91): possible overlaps across programmes and possible prerequisite gaps, computed from the
// demo course–concept map (course_concepts.json) and accepted prerequisite edges (concept_edges.json). These are
// prompts for a department to check, never confirmed findings: a missing mapping is not a missing topic.
import type React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';

export default function Curriculum() {
  const t = useT(); const ui = useSettings((s) => s.ui); const persona = useSettings((s) => s.persona); const d = useData(); const engine = d.engine;
  if (d.status !== 'ready' || !engine) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-skel" style={{ height: 240 }} /></main>;
  const M = engine.meta; const K = M.conceptById;
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');
  const lab = (k: string) => (ui === 'zh' ? K[k]?.label_zh : K[k]?.label_en) || k;
  const unitOf = (c: string) => M.courseById[c]?.unit_id as string;
  const cc = d.courseConcepts.filter((x) => M.courseById[x.course_id]);
  const byConcept: Record<string, string[]> = {};
  cc.forEach((x) => { (byConcept[x.concept_id] ||= []).includes(x.course_id) || byConcept[x.concept_id].push(x.course_id); });
  // permissions first: counts use only material this persona may open
  const nRes = (k: string) => d.resourceList.filter((r) => (r.meta.concept_ids || []).includes(k) && engine.allowedFor(r.meta, persona)).length;

  const overlaps = Object.entries(byConcept).map(([k, cs]) => ({ k, cs, units: [...new Set(cs.map(unitOf))] }))
    .filter((o) => o.units.length > 1).sort((a, b) => b.units.length - a.units.length || b.cs.length - a.cs.length);

  const prereq = d.conceptEdges.filter((e) => e.status === 'accepted' && e.type === 'prerequisite_of');
  const gapMap: Record<string, { unit: string; k: string; courses: string[]; elsewhere: string[] }> = {};
  for (const c of new Set(cc.map((x) => x.course_id))) {
    const mine = new Set(cc.filter((x) => x.course_id === c).map((x) => x.concept_id));
    const inUnit = new Set(cc.filter((x) => unitOf(x.course_id) === unitOf(c)).map((x) => x.concept_id));
    for (const e of prereq) if (mine.has(e.to) && !inUnit.has(e.from)) {
      const key = `${unitOf(c)}|${e.from}`;
      const g = (gapMap[key] ||= { unit: unitOf(c), k: e.from, courses: [], elsewhere: byConcept[e.from] || [] });
      if (!g.courses.includes(c)) g.courses.push(c);
    }
  }
  const gaps = Object.values(gapMap).sort((a, b) => b.courses.length - a.courses.length);
  const unitName = (u: string) => nm(M.unitById[u]);
  const courseLink = (c: string) => <Link key={c} className="nv-link" to={`/course/${c}`}>{nm(M.courseById[c])}</Link>;
  const join = (xs: React.ReactNode[]) => xs.map((x, i) => <span key={i}>{i > 0 && '、'}{x}</span>);

  return (
    <main id="main" className="nv-container" style={{ padding: '24px var(--space-8) 56px' }}>
      <h1 className="display-m" style={{ margin: 0 }}>{t('curr.title')}</h1>
      <p className="body" style={{ maxWidth: 760, color: 'var(--text-secondary)' }}>{t('curr.lead')}</p>
      <div className="nv-banner" style={{ margin: '16px 0 24px' }}><Icon name="FlaskConical" /><span>{t('curr.banner')}</span></div>
      <div className="nv-curr">
        <section className="nv-panel" style={{ padding: 20 }} aria-labelledby="gap-h">
          <h2 id="gap-h" className="title-m" style={{ margin: '0 0 4px' }}><Icon name="TriangleAlert" />{t('curr.gaps.title', { n: gaps.length })}</h2>
          <p className="body-s" style={{ margin: '0 0 12px', color: 'var(--text-secondary)' }}>{t('curr.gaps.lead')}</p>
          <ul className="nv-bridge__list">{gaps.map((g) => (
            <li key={g.unit + g.k} className="nv-bridge__row">
              <div className="flex flex-wrap items-center gap-2"><span className="nv-badge">{t('curr.check')}</span><span className="title-s">{unitName(g.unit)}</span></div>
              <div className="nv-curr__flow" aria-label={t('curr.gaps.assume')}>
                <span className="nv-curr__node"><span className="nv-curr__dept body-s">{unitName(g.unit)}</span><span>{join(g.courses.map(courseLink))}</span></span>
                <Icon name="ArrowRight" size={16} />
                <Link className="nv-qchip nv-qchip--concept" data-domain={K[g.k]?.domain} style={{ paddingRight: 10 }} to={`/concept/${g.k}`}>{lab(g.k)}</Link>
                <Icon name="ArrowLeft" size={16} />
                {g.elsewhere.length ? <span className="nv-curr__node"><span className="nv-curr__dept body-s">{t('curr.gaps.elsewhere')} {[...new Set(g.elsewhere.map((c) => unitName(unitOf(c))))].join('、')}</span><span>{join(g.elsewhere.map(courseLink))}</span></span>
                  : <span className="body-s">{t('curr.gaps.nowhere')}</span>}
              </div>
              <p className="body-s" style={{ margin: '4px 0 0' }}><Link className="nv-link inline-flex items-center gap-1" to={`/course/${g.courses[0]}`}><Icon name="Route" size={14} />{t('curr.gaps.path', { c: nm(M.courseById[g.courses[0]]) })}</Link></p>
            </li>))}</ul>
        </section>
        <section className="nv-panel" style={{ padding: 20 }} aria-labelledby="ov-h">
          <h2 id="ov-h" className="title-m" style={{ margin: '0 0 4px' }}><Icon name="Layers" />{t('curr.ov.title', { n: overlaps.length })}</h2>
          <p className="body-s" style={{ margin: '0 0 12px', color: 'var(--text-secondary)' }}>{t('curr.ov.lead')}</p>
          <ul className="nv-bridge__list">{overlaps.map((o) => (
            <li key={o.k} className="nv-bridge__row">
              <div className="flex flex-wrap items-center gap-2">
                <Link className="nv-qchip nv-qchip--concept" data-domain={K[o.k]?.domain} style={{ paddingRight: 10 }} to={`/concept/${o.k}`}>{lab(o.k)}</Link>
                <span className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('curr.ov.count', { c: o.cs.length, u: o.units.length, r: nRes(o.k) })}</span></div>
              <div className="nv-curr__flow">{o.units.map((u) => <span key={u} className="nv-curr__node"><span className="nv-curr__dept body-s">{unitName(u)}</span><span>{join(o.cs.filter((c) => unitOf(c) === u).map(courseLink))}</span></span>)}</div>
            </li>))}</ul>
        </section>
      </div>
      <p className="body-s" style={{ marginTop: 24, color: 'var(--text-tertiary)' }}>{t('curr.method')}{' '}
        <Link className="nv-link" to="/explore">{t('curr.atlas')}</Link>{' · '}<Link className="nv-link" to="/insights">{t('curr.coverage')}</Link></p>
    </main>);
}
