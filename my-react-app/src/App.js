import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './Components/Header';
import MainContent from './Components/MainContent';
import ErrorBoundary from './Components/ErrorBoundary';
import { APP_CONFIG, PAGE_KEYS } from './config/constants';
import {
  hashForPage,
  isPageHashTarget,
  isValidPage,
  pageFromHash
} from './utils/pageHash';
import { initAnalytics } from './utils/analytics';

function App() {
  const [currentPage, setCurrentPageState] = useState(
    () => pageFromHash() ?? APP_CONFIG.defaultPage
  );
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    document.documentElement.classList.toggle('dark-mode', isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    if (!pageFromHash()) {
      window.history.replaceState(
        null,
        '',
        hashForPage(APP_CONFIG.defaultPage)
      );
    }

    const handleHashChange = () => {
      if (isPageHashTarget()) {
        return;
      }
      setCurrentPageState(pageFromHash() ?? APP_CONFIG.defaultPage);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const setCurrentPage = (page) => {
    const next = isValidPage(page) ? page : APP_CONFIG.defaultPage;
    setCurrentPageState(next);

    const nextHash = hashForPage(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = next;
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSkipToMain = (e) => {
    e.preventDefault();
    const main = document.getElementById('main');
    if (!main) {
      return;
    }
    main.setAttribute('tabIndex', '-1');
    main.focus({ preventScroll: true });
  };

  return (
    <div id="wrapper" className={isDarkMode ? 'dark-mode' : ''}>
      <a href="#main" className="skip-to-main" onClick={handleSkipToMain}>
        Skip to main content
      </a>
      <ErrorBoundary>
        <Header
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />
        <MainContent
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </ErrorBoundary>
      <footer id="copyright">
        <p>
          <span>&copy; {new Date().getFullYear()} Justin Sowden</span>
          <span className="footer-sep" aria-hidden="true">
            ·
          </span>
          <a
            href={`#${PAGE_KEYS.PRIVACY}`}
            onClick={(e) => {
              e.preventDefault();
              setCurrentPage(PAGE_KEYS.PRIVACY);
            }}
          >
            Privacy
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
