import { ConnectionList, samePair } from '../components/common/Guides';
import { ResourceTitle } from '../components/common/Translation';
// Home (UI_SPEC.md §3, concept v2 D-87): the position line, one search box, the share → review → keep → find loop,
// the atlas preview and an honest demo note.
import { useState, type ReactNode } from 'react';
import { useConnections } from '../components/common/useConnections';
import { Link, useNavigate } from 'react-router-dom';
import { Icon, TYPE_ICON } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';
import { useSubmissions } from '../store/submissions';
import { useModel, modelPct } from '../search/model';
import { ConsentCard } from '../components/search/ConsentCard';
import { SearchMode } from '../components/search/SearchMode';
import { ProvenanceBadge } from '../components/common/Badges';

// The same two-column arrangement shown by the original preview at all three
// reference sizes. Grid tracks keep the SVG endpoints on the card edges.
const NODES = [
  ['K-DESCSTAT', 'K-HIST'],
  ['K-COLOR', 'K-HISTEQ'],
  ['K-FOURIER', 'K-FREQFILT'],
];
const EDGES = [
  { from: 'K-HIST', to: 'K-DESCSTAT', row: 1, part: true },
  { from: 'K-HIST', to: 'K-HISTEQ', row: 2, vertical: true },
  { from: 'K-COLOR', to: 'K-HISTEQ', row: 3 },
  { from: 'K-HISTEQ', to: 'K-FREQFILT', row: 4, vertical: true, related: true },
  { from: 'K-FOURIER', to: 'K-FREQFILT', row: 5 },
];

// Small subject illustrations, independent of the concept data and labels.
const GLYPHS: Record<string, ReactNode> = {
  'K-DESCSTAT': <path d="M2 24h28M3 21C11 21 10 6 16 6s5 15 13 15M16 11v1m0 4v1m0 4v1" />,
  'K-HIST': <path strokeWidth="3" d="M4 25v-4m6 4V13m6 12V6m6 19V11m6 14V18" />,
  'K-HISTEQ': <path strokeWidth="3" d="M4 25V13m6 12V7m6 18V11m6 14V8m6 17V13" />,
  'K-COLOR': <><circle cx="16" cy="11" r="8" /><circle cx="10.5" cy="20" r="8" /><circle cx="21.5" cy="20" r="8" /></>,
  'K-FOURIER': <path d="M2 16Q5.5-6 9 16t7 0t7 0t7 0M2 16q7-13 14 0t14 0" />,
  'K-FREQFILT': <path d="M2 19C11 19 9 6 16 6s5 13 14 13M2 25h28M16 11v9" />,
};

export default function Home() {
  const t = useT(); const nav = useNavigate(); const ui = useSettings((s) => s.ui);
  const [q, setQ] = useState('');
  const m = useModel(); const d = useData();
  const subs = useSubmissions((s) => s.items);
  const go = (text: string) => nav(`/search?q=${encodeURIComponent(text)}`);
  const [l1, l2] = t('home.title').split(/／| \/ /);
  const engine = d.engine; const K = engine?.meta.conceptById || {};
  const recent = [...subs.filter((s) => s.status === 'approved').map((s) => ({ meta: s.meta })), ...d.base.filter((r) => r.meta.provenance === 'original_demo' && r.meta.access === 'public').sort((a, b) => String(b.meta.semester).localeCompare(String(a.meta.semester)))].slice(0, 4);
  const stats = { r: d.resourceList.length, c: new Set(d.resourceList.map((r) => r.meta.course_id).filter(Boolean)).size, s: new Set(d.resourceList.map((r) => r.meta.semester).filter(Boolean)).size };
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');
  return (
    <main id="main" className="nv-home flex-1">
      <section className="nv-home__hero nv-container">
        <svg className="nv-home__waves" viewBox="0 0 900 470" preserveAspectRatio="none" aria-hidden>
          {Array.from({ length: 25 }, (_, i) =>
            <path key={i} d={`M0 ${374 + i * 4} C215 ${404 - i * 8} 314 ${100 + i * 12} 528 ${208 + i * 8} S780 ${311 - i * 10} 925 ${-4 + i * 6}`} />)}
        </svg>
        <div className="nv-home__intro">
          <div className="nv-home__stats title-s">
            {d.status === 'ready' && <><Icon name="Library" />{t('home.statsFmt', stats)}</>}
          </div>
          <h1 className="display-xl">{l1}<span>{l2}</span></h1>
          <p className="nv-home__lead body-l">{t('home.lead')}</p>
          <form className="nv-searchfield" role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) go(q.trim()); }}>
            <Icon name="Search" size={20} />
            <input className="nv-searchfield__input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search.placeholder')} aria-label={t('search.submit')} enterKeyHint="search" />
            <button type="submit" className="nv-searchfield__go" aria-label={t('search.submit')}><Icon name="ArrowRight" size={20} /></button>
          </form>
          <p className="nv-home__mode body-s">
            {m.status === 'ready' ? <span className="nv-mode"><span className="nv-mode__dot" />{t('mode.hybridReady')}</span>
              : m.status === 'loading' ? <span className="nv-mode nv-mode--loading"><span className="nv-mode__dot" />{t('mode.loading', { pct: modelPct(m) })}<span className="nv-mode__bar"><span style={{ width: `${modelPct(m)}%` }} /></span>{t('mode.loadingHint')}</span>
              : <SearchMode listMode={null} />}
            <span><Icon name="Languages" size={14} />{t('home.hint')}</span>
          </p>
          <div className="nv-home__examples">
            <span className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('home.try')}</span>
            {/* The fourth example demonstrates a query in the other language. */}
            {[1, 2, 3, 4].map((i) => <button key={i} type="button" lang={i === 4 ? (ui === 'zh' ? 'en' : 'zh-Hant') : undefined} className="nv-qchip" onClick={() => go(t(`home.try.${i}`))}>{t(`home.try.${i}`)}</button>)}
          </div>
        </div>
        {engine && <AtlasPreview concepts={K} ui={ui} />}
        <ConsentCard />
      </section>
      {/* Concept v2 (D-87): the loop that keeps shared material after the semester, and the link to the TronClass comparison */}
      <section className="nv-container nv-home__loop" aria-labelledby="loop-h">
        <h2 id="loop-h" className="title-l"><Icon name="Compass" size={20} />{t('home.loop.title')}</h2>
        <ol className="nv-home__loop-steps">
          {[1, 2, 3, 4].map((i) => <li key={i} className="nv-panel"><span className="nv-step__num">{i}</span>
            <span className="flex flex-col gap-1"><span className="title-s">{t(`home.loop.${i}.t`)}</span><span className="body-s">{t(`home.loop.${i}.d`)}</span></span></li>)}
        </ol>
        <div className="flex flex-wrap items-center gap-4">
          <Link className="nv-btn nv-btn--primary" to="/course/EE-ELEC2"><Icon name="ListChecks" />{t('home.loop.try')}</Link>
          <Link className="nv-btn nv-btn--secondary" to="/curriculum"><Icon name="Route" />{t('home.loop.insights')}</Link>
          <Link className="nv-btn nv-btn--ghost" to="/contribute"><Icon name="Upload" />{t('home.loop.share')}</Link>
          <Link className="nv-link body" to="/about">{t('home.loop.tc')}</Link>
        </div>
      </section>
      <section className="nv-container nv-home__lower">
        <div>
          <h2 className="title-l"><Icon name="Landmark" size={20} />{t('home.colleges')}</h2>
          {d.unitsOverview?.colleges.filter((c) => c.college_id).map((c) => { const col = engine?.meta.collegeById[c.college_id!]; const n = engine ? engine.atlas.courses.filter((co: any) => engine.meta.unitById[co.unit_id]?.college_id === c.college_id && d.resourceList.some((r) => r.meta.course_id === co.id)).length : 0; return (
            <Link key={c.college_id} to={`/explore/${c.college_id}`} className="nv-home__row"><span className="title-s">{nm(col)}</span><span className="body-s" style={{ color: n ? 'var(--text-secondary)' : 'var(--text-tertiary)' }}>{t('home.collegeRow', { u: c.units.length, c: n })}</span></Link>); })}
          <Link className="nv-link body-s" to="/explore">{t('home.colleges.all')}</Link>
        </div>
        <div>
          <h2 className="title-l"><Icon name="BookOpen" size={20} />{t('home.recent')}</h2>
          {recent.length === 0 ? <p className="body-s">{t('home.recent.empty')}</p> : recent.map(({ meta }) => (
            <Link key={meta.id} to={`/r/${meta.id}`} className="nv-home__row" data-resource-type={meta.type}><span className="flex items-start gap-2"><Icon name={TYPE_ICON[meta.type] || 'FileText'} /><span className="title-s"><ResourceTitle meta={meta} /></span></span>
              <span className="flex flex-wrap items-center gap-2 body-s" style={{ color: 'var(--text-secondary)' }}>{nm(engine?.meta.courseById[meta.course_id])} · {meta.semester} <ProvenanceBadge value={meta.provenance} /></span></Link>))}
          <Link className="nv-link body-s" to="/search">{t('home.browseAll')}</Link>
        </div>
        <div>
          <h2 className="title-l"><Icon name="Info" size={20} />{t('home.about.title')}</h2>
          <p className="body">{t('home.about.body')}</p>
          <div className="flex flex-wrap gap-1.5" style={{ margin: '8px 0' }}>{['synthetic_demo', 'original_demo', 'open_licensed', 'simulated_integration'].map((p) => <ProvenanceBadge key={p} value={p} />)}</div>
          <Link className="nv-link body" to="/about">{t('home.about.link')}</Link>
        </div>
      </section>
      <footer className="nv-container body-s" style={{ padding: '24px var(--space-8) 40px', color: 'var(--text-tertiary)', borderTop: '1px solid var(--border-hairline)' }}>
        {t('footer.note')} <Link className="nv-link" to="/about">{t('footer.about')}</Link> · <Link className="nv-link" to="/settings">{t('footer.settings')}</Link> · <Link className="nv-link" to="/about">{t('footer.sources')}</Link>
      </footer>
    </main>);
}

function AtlasPreview({ concepts, ui }: { concepts: Record<string, { label_zh: string; label_en: string; domain: string }>; ui: string }) {
  const t = useT();
  const { connects, nodeProps } = useConnections(EDGES);
  const edges = useData(d => d.conceptEdges).filter(e => e.status === 'accepted' && EDGES.some(pair => samePair(pair, e)));
  return (
    <section className="nv-home__atlas" aria-labelledby="atlas-h">
      <div className="nv-home__atlas-head">
        <h2 id="atlas-h" className="title-l"><Icon name="Network" size={20} />{t('home.atlas.title')}</h2>
        <Link className="nv-home__open title-s" to="/concept/K-HISTEQ">{t('home.atlas.open')}<Icon name="ArrowRight" /></Link>
      </div>
      <p className="body-s">{t('home.atlas.sub')}</p>
      <div className="nv-preview">
        {EDGES.map(({ from, to, row, vertical, part, related }) => {
          const style = { gridRow: row, gridColumn: vertical ? 3 : 2 };
          return concepts[from] && concepts[to] && (
            <div key={from + to} className="nv-preview__link" data-kind={part ? 'part' : related ? 'related' : 'prereq'} style={style} data-linked={connects(from, to) || undefined}>
              <svg width="100%" height="100%" aria-hidden>
                <line className={`nv-edge${related ? ' nv-edge--related' : ''}`} pathLength={related ? undefined : 1}
                  x1={vertical ? '50%' : part ? '100%' : 0} x2={vertical ? '50%' : part ? 0 : '100%'}
                  y1={vertical ? 0 : '50%'} y2={vertical ? '100%' : '50%'} />
              </svg>
              {!related && <i aria-hidden className={vertical ? 'is-down' : part ? 'is-left' : ''} />}
              {part && <span className="caption">{t('graph.partOf')}</span>}
            </div>
          );
        })}
        {NODES.flatMap((row, i) => row.map((id, j) => {
          const k = concepts[id];
          if (!k) return null;
          return (
            <Link key={id} to={`/concept/${id}`} data-domain={k.domain} className={`nv-node${id === 'K-HISTEQ' ? ' is-current' : ''}`}
              style={{ gridRow: i * 2 + 1, gridColumn: j * 2 + 1 }} {...nodeProps(id)}>
              <svg viewBox="0 0 32 32" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">{GLYPHS[id]}</svg>
              <span>
                <span className="nv-node__zh">{ui === 'zh' ? k.label_zh : k.label_en}</span>
                <span className="nv-node__en" lang={ui === 'zh' ? 'en' : 'zh-Hant'}>{ui === 'zh' ? k.label_en : k.label_zh}</span>
              </span>
            </Link>
          );
        }))}
      </div>
      <div className="nv-legend">
        <span className="nv-legend__item"><span className="nv-legend__line" />{t('legend.curated')}</span>
        <span className="nv-legend__item"><span className="nv-legend__line nv-legend__line--dotted" />{t('legend.related')}</span>
      </div>
      <details className="nv-guide-details">
        <summary className="body-s">{t('guide.why')}</summary>
        <ConnectionList edges={edges} />
      </details>
    </section>
  );
}
