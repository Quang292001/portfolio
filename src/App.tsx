import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
// Trang con tải khi được mở, để trang chủ không phải chờ code của mọi trang khác
const About = lazy(() => import('./pages/About'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const Projects = lazy(() => import('./pages/Projects'));
import ScrollToTop from './components/layout/ScrollToTop';
import { Shutter, useReveal } from './components/layout/Motion';
const HabitCaseStudy = lazy(() => import('./pages/HabitCaseStudy'));
const FireflyCaseStudy = lazy(() => import('./pages/FireflyCaseStudy'));
// Trang case study dùng chung: tải cả component lẫn nội dung của dự án khi trang được mở
const product = (load: () => Promise<{ [k: string]: unknown }>, key: string, theme: string) =>
  lazy(async () => {
    const [{ default: Page }, data] = await Promise.all([import('./pages/ProductCaseStudy'), load()]);
    return { default: () => <Page d={data[key] as never} theme={theme} /> };
  });
const game = (load: () => Promise<{ [k: string]: unknown }>, key: string, theme: string) =>
  lazy(async () => {
    const [{ default: Page }, data] = await Promise.all([import('./pages/GameCaseStudy'), load()]);
    return { default: () => <Page d={data[key] as never} theme={theme} /> };
  });
const QArchives = product(() => import('./data/qArchives'), 'qArchives', '');
const RoboOps = product(() => import('./data/roboops'), 'roboops', 'rocs');
const PropTech = product(() => import('./data/proptech'), 'proptech', 'ptcs');
const LumiBeauty = product(() => import('./data/lumiBeauty'), 'lumiBeauty', 'lbcs');
const FilmSnake = game(() => import('./data/filmSnake'), 'filmSnake', 'ffcs--film');
const CrossingSaigon = game(() => import('./data/crossingSaigon'), 'crossingSaigon', 'ffcs--saigon');
export default function App() {
  useReveal();
  const { pathname } = useLocation();
  return (
    <>
    <ScrollToTop />
      <Shutter />
      <Navigation />
      <main>
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/stride" element={<CaseStudy />} />
          <Route path="/projects/habit-tracker" element={<HabitCaseStudy />} />
          <Route path="/projects/firefly-maze" element={<FireflyCaseStudy />} />
          <Route path="/projects/q-archives" element={<QArchives />} />
          <Route path="/projects/roboops" element={<RoboOps />} />
          <Route path="/projects/proptech" element={<PropTech />} />
          <Route path="/projects/lumi-beauty" element={<LumiBeauty />} />
          <Route path="/projects/film-snake" element={<FilmSnake />} />
          <Route path="/projects/crossing-saigon" element={<CrossingSaigon />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
      </main>
      <Footer heading={pathname.startsWith('/projects') ? 'Bạn muốn trao đổi về dự án?' : undefined} />
    </>
  );
}
