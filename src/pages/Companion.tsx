// LMS companion (D-88): a simulated view of Navigator as a side panel inside a learning-platform course page.
// The left side is a generic placeholder, not a TronClass screen; nothing is connected. The panel is real: search,
// the course bridge and material earlier cohorts shared, all with the persona's permissions.
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Icon, TYPE_ICON } from '../components/ui/Icon';
import { useT } from '../i18n/t';
import { useSettings } from '../store/settings';
import { useData } from '../data/store';
import { BridgeIf, CourseBridge } from '../components/course/Bridge';
import { ResourceTitle } from '../components/common/Translation';

export default function Companion() {
  const t = useT(); const ui = useSettings((s) => s.ui); const persona = useSettings((s) => s.persona);
  const { id = 'MDC-DIP' } = useParams(); const nav = useNavigate(); const [q, setQ] = useState('');
  const d = useData(); const engine = d.engine;
  if (d.status !== 'ready' || !engine) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-skel" style={{ height: 240 }} /></main>;
  const c = engine.meta.courseById[id];
  if (!c) return <main id="main" className="nv-container" style={{ padding: 32 }}><div className="nv-empty"><p className="nv-empty__title">{t('course.notFound')}</p></div></main>;
  const nm = (x: any) => (x ? (ui === 'zh' ? x.name_zh : x.name_en) : '');
  const shared = d.resourceList.filter((r) => r.meta.course_id === id && engine.allowedFor(r.meta, persona))
    .sort((a, b) => String(b.meta.semester).localeCompare(String(a.meta.semester))).slice(0, 3);
  return (
    <main id="main" className="nv-container" style={{ padding: '24px var(--space-8) 48px' }}>
      <div className="nv-banner" role="note" style={{ marginBottom: 16 }}><Icon name="FlaskConical" /><span className="body-s">{t('companion.sim')}</span></div>
      <h1 className="title-l" style={{ margin: '0 0 4px' }}>{t('companion.title')}</h1>
      <p className="body-s" style={{ margin: '0 0 16px', color: 'var(--text-secondary)' }}>{t('companion.lead')}</p>
      <div className="nv-companion">
        <section className="nv-companion__lms" aria-label={t('companion.lms')}>
          <div className="nv-companion__lmsbar"><Icon name="Layers" /><span className="title-s">{t('companion.lms')}</span></div>
          <p className="title-m" style={{ margin: '12px 0 4px' }}>{nm(c)}</p>
          <p className="body-s" style={{ margin: '0 0 12px', color: 'var(--text-tertiary)' }}>{t('companion.lmsNote')}</p>
          {[1, 2, 3, 4].map((w) => <div key={w} className="nv-companion__week"><span className="body-s">{t('companion.week', { n: w })}</span><div className="nv-skel" style={{ height: 10, width: `${80 - w * 9}%` }} /><div className="nv-skel" style={{ height: 10, width: `${55 + w * 6}%` }} /></div>)}
        </section>
        <aside className="nv-companion__panel nv-panel" aria-label={t('companion.panel')}>
          <p className="nv-companion__brand title-s"><span className="nv-companion__logo" aria-hidden>知</span>{t('companion.panel')}</p>
          <form className="nv-searchfield nv-companion__search" role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) nav(`/search?q=${encodeURIComponent(q.trim())}`); }}>
            <Icon name="Search" />
            <input className="nv-searchfield__input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('companion.ask')} aria-label={t('companion.ask')} />
          </form>
          <BridgeIf id={id}><p className="title-s nv-companion__h">{t('companion.bridge')}</p>
          <CourseBridge id={id} compact /></BridgeIf>
          <p className="title-s nv-companion__h">{t('companion.cohort')}</p>
          {shared.length === 0 ? <p className="body-s" style={{ color: 'var(--text-secondary)' }}>{t('course.empty')}</p> :
            <ul className="nv-bridge__list">{shared.map((r) => <li key={r.meta.id} className="nv-bridge__row"><span className="flex items-start gap-2"><Icon name={TYPE_ICON[r.meta.type] || 'FileText'} />
              <Link className="nv-link body-s" to={`/r/${r.meta.id}`}><ResourceTitle meta={r.meta} short /></Link></span><span className="body-s" style={{ color: 'var(--text-tertiary)' }}>{r.meta.semester}</span></li>)}</ul>}
          <div className="flex flex-wrap gap-2" style={{ marginTop: 12 }}>
            <Link className="nv-btn nv-btn--primary" to="/contribute/1"><Icon name="Upload" />{t('companion.share')}</Link>
            <Link className="nv-btn nv-btn--secondary" to={`/course/${id}`}>{t('companion.open')}</Link>
          </div>
        </aside>
      </div>
    </main>);
}
