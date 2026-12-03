import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import './styles/PageTransition.css';

const TopPage = lazy(() => import('./pages/TopPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const Node03Page = lazy(() => import('./pages/Node03Page'));
const MayoiPage = lazy(() => import('./pages/MayoiPage'));
const AroundTheClockPage = lazy(() => import('./pages/AroundTheClockPage'));

function App(): JSX.Element {
  const location = useLocation();
  const hasNavigated = useRef(false);
  const isTopPage = location.pathname === '/' || location.pathname === '/cocohisho';

  // ページ遷移時にスクロール位置をリセット
  useEffect(() => {
    window.scrollTo(0, 0);
    hasNavigated.current = true;
  }, [location.pathname]);

  return (
    <div className={`app${isTopPage ? ' app--top-page' : ''}`}>
      <Header />
      <div
        key={location.pathname}
        className={`route-screen${hasNavigated.current ? ' route-screen--entering' : ''}`}
      >
        <Suspense fallback={null}>
          <Routes>
            <Route path="/cocohisho" element={<TopPage />} />
            <Route path="/" element={<TopPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/NODE03/*" element={<Node03Page />} />
            <Route path="/Mayoi_Anomaly_Report/*" element={<MayoiPage />} />
            <Route path="/Around_the_Clock/*" element={<AroundTheClockPage />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}

export default App;
