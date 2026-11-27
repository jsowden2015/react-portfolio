import React, { Suspense, lazy, useEffect } from 'react';
import PropTypes from 'prop-types';
import { PAGE_KEYS } from '../config/constants';
import PageLoading from './PageLoading';
import usePageMeta from '../hooks/usePageMeta';

const Portfolio = lazy(() => import('./Portfolio'));
const About = lazy(() => import('./About'));
const Contact = lazy(() => import('./Contact'));
const Privacy = lazy(() => import('./Privacy'));
const NotFound = lazy(() => import('./NotFound'));

const MainContent = ({ currentPage, setCurrentPage }) => {
  usePageMeta(currentPage);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case PAGE_KEYS.PORTFOLIO:
        return <Portfolio setCurrentPage={setCurrentPage} />;
      case PAGE_KEYS.ABOUT:
        return <About />;
      case PAGE_KEYS.CONTACT:
        return <Contact />;
      case PAGE_KEYS.PRIVACY:
        return <Privacy />;
      case PAGE_KEYS.NOT_FOUND:
        return <NotFound setCurrentPage={setCurrentPage} />;
      default:
        return <Portfolio setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <main id="main" role="main" aria-label="Main content">
      <div key={currentPage} className="page-enter">
        <Suspense fallback={<PageLoading />}>{renderContent()}</Suspense>
      </div>
    </main>
  );
};

MainContent.propTypes = {
  currentPage: PropTypes.string.isRequired,
  setCurrentPage: PropTypes.func.isRequired
};

export default MainContent;
