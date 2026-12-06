import React, { ReactNode, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Theme, PageData } from '../types';
import Node03Synapse from './Node03Synapse';
import '../styles/PageLayout.css';
import '../styles/PageEntryIntro.css';

interface PageLayoutProps {
  children: ReactNode;
  theme: Theme;
  pageName: string;
  data: PageData;
  themeId?: string;
}

// Helper to extract RGB values from hex or rgb string
const hexToRgb = (color: string): string => {
  if (color.startsWith('#')) {
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `${r}, ${g}, ${b}`;
  }
  const match = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
  if (match) {
    return `${match[1]}, ${match[2]}, ${match[3]}`;
  }
  return '0, 0, 0';
};

function PageLayout({ children, theme, pageName, data, themeId }: PageLayoutProps): JSX.Element {
  const location = useLocation();
  const navigate = useNavigate();
  const isCharacterDetailPage = /\/characters\/[^/]+\/?$/.test(location.pathname);
  const shouldShowEntryIntro = (location.state as { showPageIntro?: boolean } | null)?.showPageIntro === true;
  const [showEntryIntro, setShowEntryIntro] = useState(
    () => shouldShowEntryIntro && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isEntryIntroLeaving, setIsEntryIntroLeaving] = useState(false);

  useEffect(() => {
    if (!shouldShowEntryIntro) return;

    navigate(`${location.pathname}${location.search}${location.hash}`, {
      replace: true,
      state: null,
    });
  }, [location.hash, location.pathname, location.search, navigate, shouldShowEntryIntro]);

  useEffect(() => {
    if (!showEntryIntro) return undefined;

    const leaveTimer = window.setTimeout(() => setIsEntryIntroLeaving(true), 3450);
    const hideTimer = window.setTimeout(() => setShowEntryIntro(false), 4000);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, [showEntryIntro]);

  const themeStyle = {
    '--theme-primary': theme.primary,
    '--theme-primary-rgb': hexToRgb(theme.primary),
    '--theme-secondary': theme.secondary,
    '--theme-attention': theme.attention || '',
    '--theme-background': theme.background || '#ffffff',
    '--theme-text': theme.text || '#333333',
    '--theme-accent': theme.accent || theme.primary,
    '--theme-accent-rgb': hexToRgb(theme.accent || theme.primary),
    '--synapse-shielle': data.characters.find((character) => character.id === 'shielle')?.color || theme.primary,
    '--synapse-arille': data.characters.find((character) => character.id === 'arille')?.color || theme.primary,
    '--synapse-envie': data.characters.find((character) => character.id === 'envie')?.color || theme.primary,
  } as React.CSSProperties;

  const scopingClass = themeId ? `theme-item-${themeId}` : `theme-item-${pageName.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div className={`page-layout ${scopingClass}`} style={themeStyle}>
      {isCharacterDetailPage && (
        <div className="page-layout-header">
          <h1 className="page-layout-title">{data.pageName}</h1>
        </div>
      )}
      <div className="page-layout-content">
        {children}
      </div>
      {showEntryIntro && (
        <div
          className={`page-entry-intro${isEntryIntroLeaving ? ' page-entry-intro--leaving' : ''}`}
          role="status"
          aria-live="polite"
          aria-label={`${data.pageName} の紹介`}
        >
          {themeId === 'node03' && (
            <>
              <Node03Synapse />
              <div className="node03-hud-frame" aria-hidden="true">
                <span className="node03-hud-index">03</span>
              </div>
            </>
          )}
          {themeId === 'mayoi' && (
            <>
              <div className="mayoi-report-paper mayoi-report-paper--back" aria-hidden="true" />
              <div className="mayoi-report-paper mayoi-report-paper--front" aria-hidden="true" />
            </>
          )}
          {themeId === 'around' && (
            <svg className="around-night-lantern" viewBox="0 0 300 430" aria-hidden="true">
              <defs>
                <radialGradient id="around-lantern-aura-gradient">
                  <stop offset="0" stopColor="#d6ad72" stopOpacity="0.54" />
                  <stop offset="0.48" stopColor="#b88e5b" stopOpacity="0.28" />
                  <stop offset="1" stopColor="#b88e5b" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="around-lantern-corelight-gradient">
                  <stop offset="0" stopColor="#fff0c7" stopOpacity="0.88" />
                  <stop offset="0.38" stopColor="#e5b963" stopOpacity="0.56" />
                  <stop offset="1" stopColor="#b88e5b" stopOpacity="0" />
                </radialGradient>
                <filter id="around-lantern-aura-soften" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="22" />
                </filter>
                <filter id="around-lantern-corelight-soften" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="11" />
                </filter>
              </defs>
              <ellipse className="around-night-lantern-aura" cx="150" cy="250" rx="106" ry="142" />
              <path className="around-night-lantern-corelight" d="M150 205c-8 17-25 32-22 54 2 17 12 29 22 38 11-10 21-24 23-40 2-21-15-36-23-52z" />
              <g className="around-night-lantern-drawing">
                <ellipse className="around-night-lantern-loop-outer" cx="150" cy="49" rx="34" ry="34" />
                <ellipse className="around-night-lantern-loop-inner" cx="150" cy="49" rx="29" ry="29" />
                <path className="around-night-lantern-loop-bridge" d="M122 68h6m50 0h-6" />
                <path className="around-night-lantern-neck" d="M146 79v7q0 2 4 2t4-2v-7m-4 9v1" />
                <path className="around-night-lantern-roof" d="M150 88q-22 17-58 39l-55 38q-7 5 2 10l111 32 111-32q9-5 2-10l-55-38q-36-22-58-39z" />
                <path className="around-night-lantern-roof-detail" d="M150 105v102M48 168l102 28m102-28-102 28" />
                <path className="around-night-lantern-body" d="M60 181v174l90 30 90-30V181" />
                <path className="around-night-lantern-panel" d="m73 186 69 21v147l-69-23zm154 0-69 21v147l69-23z" />
                <path className="around-night-lantern-lattice" d="M73 186 142 280 73 331M142 207 73 258 142 354M227 186 158 280 227 331M158 207 227 258 158 354M73 258 142 280M158 280 227 258" />
                <path className="around-night-lantern-center" d="M150 207v177" />
                <path className="around-night-lantern-base" d="m60 355-17 24 107 38 107-38-17-24m-188 13 98 35 98-35" />
              </g>
            </svg>
          )}
          <div className="page-entry-intro-copy">
            <h2>{data.worldView.title}</h2>
            <p>{data.worldView.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default PageLayout;
