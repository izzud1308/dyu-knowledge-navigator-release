import { useEffect, useLayoutEffect, useRef } from 'react';
import { HashRouter, Route, Routes, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { TopBar, TabBar } from '../components/common/TopBar';
import { useSettings } from '../store/settings';
import { useT } from '../i18n/t';
import Home from '../pages/Home';
import SearchPage from '../pages/Search';
import Settings from '../pages/Settings';
import About from '../pages/About';
import ResourcePage from '../pages/Resource';
import ConceptPage from '../pages/Concept';
import CoursePage from '../pages/Course';
import Companion from '../pages/Companion';
import ExplorePage from '../pages/Explore';
import ContributePage, { ContributeDone } from '../pages/Contribute';
import ReviewPage from '../pages/Review';
import MySpace from '../pages/MySpace';
import Insights from '../pages/Insights';
import Curriculum from '../pages/Curriculum';
import { ToastRegion } from '../components/ui/Toast';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

function Layout() {
  const t = useT();
  const ui = useSettings((s) => s.ui); const setUi = useSettings((s) => s.setUi); const reduce = useSettings((s) => s.reduceMotion);
  const [params] = useSearchParams();
  const loc = useLocation();
  useEffect(() => { document.documentElement.lang = ui === 'zh' ? 'zh-Hant-TW' : 'en'; }, [ui]);
  useEffect(() => { const u = params.get('ui'); if (u === 'en' || u === 'zh') setUi(u); }, [params, setUi]);
  useLayoutEffect(() => { document.documentElement.dataset.motion = reduce ? 'reduce' : ''; }, [reduce]);
  const large = useSettings((s) => s.largeText);
  useEffect(() => { document.documentElement.style.zoom = large ? '1.125' : ''; }, [large]);
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
  // P0-01: "/" or Ctrl/⌘ K reaches the search field from any page
  const nav = useNavigate();
  const focusSearch = useRef(false);
  useLayoutEffect(() => {
    if (!focusSearch.current) return;
    focusSearch.current = false;
    if (loc.pathname === '/search') document.getElementById('q')?.focus();
  }, [loc.pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target as HTMLElement)?.isContentEditable;
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey)) {
        if (loc.pathname === '/search') { if (e.key === 'k') { e.preventDefault(); document.getElementById('q')?.focus(); } return; }
        e.preventDefault(); focusSearch.current = true; nav('/search');
      }
    };
    addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey);
  }, [loc.pathname, nav]);
  return (<div className="nv-app">
    <a className="nv-sr nv-skip" href="#main" onClick={(event) => {
      // HashRouter owns the fragment. Move keyboard focus without changing the route.
      event.preventDefault();
      const main = document.getElementById('main');
      if (!main) return;
      main.tabIndex = -1;
      main.focus({ preventScroll: true });
      main.scrollIntoView({ block: 'start' });
    }}>{t('a11y.skip')}</a>
    <TopBar />
    <ErrorBoundary key={loc.pathname}><Outlet /></ErrorBoundary>
    <TabBar />
    <ToastRegion />
  </div>);
}
function NotFound() {
  const t = useT();
  return <main id="main" className="nv-container" style={{ padding: '48px var(--space-8)' }}><div className="nv-empty"><p className="nv-empty__title">{t('app.notFound')}</p><a className="nv-btn nv-btn--secondary" href="#/">{t('app.toHome')}</a></div></main>;
}
export default function App() {
  return (<HashRouter><Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="search" element={<SearchPage />} />
    <Route path="settings" element={<Settings />} />
    <Route path="about" element={<About />} />
    <Route path="r/:id" element={<ResourcePage />} />
    <Route path="concept/:id" element={<ConceptPage />} />
    <Route path="course/:id" element={<CoursePage />} />
    <Route path="companion/:id" element={<Companion />} />
    <Route path="contribute/done" element={<ContributeDone />} />
    <Route path="contribute/:step" element={<ContributePage />} />
    <Route path="contribute" element={<ContributePage />} />
    <Route path="review" element={<ReviewPage />} />
    <Route path="insights" element={<Insights />} />
    <Route path="curriculum" element={<Curriculum />} />
    <Route path="me" element={<MySpace />} />
    <Route path="me/:section" element={<MySpace />} />
    <Route path="me/:section/:id" element={<MySpace />} />
    <Route path="explore" element={<ExplorePage />} />
    <Route path="explore/:college" element={<ExplorePage />} />
    <Route path="explore/:college/:unit" element={<ExplorePage />} />
    <Route path="*" element={<NotFound />} />
  </Route></Routes></HashRouter>);
}
