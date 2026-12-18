import * as Switch from '@radix-ui/react-switch';
import { useT } from '../../i18n/t';
import { useData } from '../../data/store';
import { useSettings } from '../../store/settings';
import type { Meta } from '../../search/core.mjs';
import { reading } from '../../translations/reading';
import { shortTitle } from '../../search/cite';

export function TranslationToggle({ compact = false }: { compact?: boolean }) {
  const t = useT();
  const checked = useSettings((s) => s.translateContent);
  const change = useSettings((s) => s.setTranslateContent);
  const control = <Switch.Root className={`nv-switch${checked ? ' is-on' : ''}`} checked={checked}
    onCheckedChange={change} aria-label={t('translation.label')}><Switch.Thumb /></Switch.Root>;
  return compact ? control : (
    <label className="nv-translation flex items-center gap-2 body-s" title={t('translation.hint')}>
      {control}<span className="nv-translation__text">{t('translation.short')}</span>
    </label>
  );
}

export function TranslationBadge({ original = false }: { original?: boolean }) {
  const t = useT();
  return <span className="nv-badge nv-translation__badge">{t(original ? 'translation.original' : 'translation.badge')}</span>;
}

// The bilingual titles already belong to the catalog. Never synthesize a title from passage text.
export function ResourceTitle({ meta, short = false }: { meta: Meta; short?: boolean }) {
  const ui = useSettings((s) => s.ui);
  const enabled = useSettings((s) => s.translateContent);
  const persona = useSettings(s => s.persona);
  // Internal readers may switch existing catalog titles only. Passage access stays unchanged.
  const internal = useData(d => enabled && meta.access === 'dyu_internal' && d.engine?.allowedFor(meta, persona));
  const item = reading(meta, ui, enabled);
  const localized = internal && (ui === 'en' ? meta.title_en : meta.title_zh);
  const title = localized || item.title;
  return <span lang={localized ? item.targetLang : item.titleLang}>
    {short ? shortTitle(title).split(' | ').pop() : title}
  </span>;
}
