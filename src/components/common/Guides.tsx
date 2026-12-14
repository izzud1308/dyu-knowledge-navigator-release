// Editorial guides are interface copy, never part of the searchable corpus or a source quotation.
import { Link } from 'react-router-dom';
import { useT } from '../../i18n/t';
import { useSettings } from '../../store/settings';
import { useData, type DataState } from '../../data/store';
import type { Meta } from '../../search/core.mjs';

type Connection = DataState['conceptEdges'][number];
type Pair = Pick<Connection, 'from' | 'to'>;

export function samePair(a: Pair, b: Pair) {
  return (a.from === b.from && a.to === b.to) || (a.from === b.to && a.to === b.from);
}

// Use the stored orientation even if the user came from the opposite end of a link.
export function ConnectionList({ edges, current }: { edges: Connection[]; current?: string }) {
  const t = useT();
  const ui = useSettings(s => s.ui);
  const concepts = useData(d => d.engine?.meta.conceptById);
  const term = (id: string) => {
    const k = concepts?.[id];
    const label = ui === 'zh' ? k?.label_zh : k?.label_en;
    return id === current ? <strong>{label}</strong> : <Link className="nv-link" to={`/concept/${id}`}>{label}</Link>;
  };
  return <ul className="nv-connections body-s">{edges.map(e => (
    <li key={e.id} data-edge-id={e.id}>
      <div><span className="nv-relation">{t(`guide.${e.type}`)}</span>
        {term(e.from)} <span aria-hidden>{e.type === 'related_to' ? '↔' : '→'}</span> {term(e.to)}
      </div>
      <p>{t(`guide.edge.${e.id}`)}</p>
    </li>
  ))}</ul>;
}

export function TopicDirectory() {
  const t = useT();
  const ui = useSettings(s => s.ui);
  const topics = useData(d => d.engine?.atlas.concepts);
  if (!topics?.length) return null;
  return <details className="nv-guide-details nv-directory">
    <summary className="title-s">{t('guide.directory')}</summary>
    <ul>{topics.map(k => <li key={k.id}>
      <Link className="nv-link body" to={`/concept/${k.id}`}>{t(`guide.ask.${k.id}`)}</Link>
      <span className="body-s">{ui === 'zh' ? k.label_zh : k.label_en}</span>
    </li>)}</ul>
  </details>;
}

export function ReadingGuide({ meta, compact = false }: { meta: Meta; compact?: boolean }) {
  const t = useT();
  const persona = useSettings(s => s.persona);
  const engine = useData(d => d.engine);
  if (!engine?.allowedFor(meta, persona)) return null;
  const key = `guide.resource.${meta.id}`;
  const catalog = meta.representation === 'metadata_only' || meta.representation === 'link_only';
  const text = meta.access === 'public' ? t(key) : key;
  if (compact) return text === key ? null : <p className="nv-guide-preview body-s">{text}</p>;
  // Only public catalog entries have authored summaries. For permitted class-only items
  // and new submissions use an existing public topic as context, never infer a summary.
  const topic = (meta.concept_ids as string[] | undefined)?.find(id => engine.meta.conceptById[id]);
  if (text === key && !topic) return null;
  return <div className="nv-guide body" data-guide="reading">
    {text !== key ? <><strong>{t(catalog ? 'guide.catalog' : 'guide.quick')}</strong> {text}</> :
      <><Link className="nv-link" to={`/concept/${topic}`}>{t(`guide.ask.${topic}`)}</Link> {t(`guide.idea.${topic}`)}</>}
  </div>;
}

export function SearchQuestions({ retry = false }: { retry?: boolean }) {
  const t = useT();
  return <section className="nv-questions body-s">
    <p>{t(retry ? 'guide.tryAgain' : 'guide.suggest')}</p>
    <div className="flex flex-wrap gap-2">{[1, 2, 3].map(n => {
      const q = t(`home.try.${n}`);
      return <Link key={n} className="nv-qchip" to={`/search?q=${encodeURIComponent(q)}`}>{q}</Link>;
    })}</div>
  </section>;
}
