import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import About from './pages/About';
import CaseStudy from './pages/CaseStudy';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ScrollToTop from './components/layout/ScrollToTop';
import { Shutter, useReveal } from './components/layout/Motion';
import HabitCaseStudy from './pages/HabitCaseStudy';
import FireflyCaseStudy from './pages/FireflyCaseStudy';
import ProductCaseStudy from './pages/ProductCaseStudy';
import { qArchives } from './data/qArchives';
import { roboops } from './data/roboops';
import { proptech } from './data/proptech';
import { lumiBeauty } from './data/lumiBeauty';
import GameCaseStudy from './pages/GameCaseStudy';
import { filmSnake } from './data/filmSnake';
import { crossingSaigon } from './data/crossingSaigon';
export default function App() {
  useReveal();
  const { pathname } = useLocation();
  return (
    <>
    <ScrollToTop />
      <Shutter />
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/stride" element={<CaseStudy />} />
          <Route path="/projects/habit-tracker" element={<HabitCaseStudy />} />
          <Route path="/projects/firefly-maze" element={<FireflyCaseStudy />} />
          <Route path="/projects/q-archives" element={<ProductCaseStudy d={qArchives} theme="" />} />
          <Route path="/projects/roboops" element={<ProductCaseStudy d={roboops} theme="rocs" />} />
          <Route path="/projects/proptech" element={<ProductCaseStudy d={proptech} theme="ptcs" />} />
          <Route path="/projects/lumi-beauty" element={<ProductCaseStudy d={lumiBeauty} theme="lbcs" />} />
          <Route path="/projects/film-snake" element={<GameCaseStudy d={filmSnake} theme="ffcs--film" />} />
          <Route path="/projects/crossing-saigon" element={<GameCaseStudy d={crossingSaigon} theme="ffcs--saigon" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer heading={pathname.startsWith('/projects') ? 'Bạn muốn trao đổi về dự án?' : undefined} />
    </>
  );
}
