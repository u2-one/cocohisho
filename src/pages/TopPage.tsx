import React from 'react';
import { Link } from 'react-router-dom';
import BackgroundVideo from '../components/common/BackgroundVideo';
import { topPageData } from '../data/topPageData';
import '../styles/TopPage.css';

const worldCopy: Record<string, { title: string; description: string }> = {
  node03: {
    title: 'お、っと、博士……？',
    description: '歌は俺たちが頑張りますから、\n……博士はエレキギターを弾いててくださいね。',
  },
  mayoi: {
    title: '当機関は皆様からの\nご報告をお待ちしております。',
    description: '※この報告はフィクションであり、\n実在の人物や団体、事件とは一切関係ありません。',
  },
  around: {
    title: '当主、使用人共々\nご依頼をお待ちしております。',
    description: '初めてのご連絡からでもご依頼を承ります。\nお気軽にご連絡くださいませ。',
  },
};

const TopPage: React.FC = () => (
  <div className="top-page">
    <BackgroundVideo />
    <main className="entry" aria-labelledby="entry-title">
      <header className="entry-header">
        <h1 id="entry-title">UTAU 音源配布所</h1>
        <p className="entry-subtitle">--- UTAU Voice Library</p>
        <nav className="utility-nav" aria-label="サイト情報">
          <Link to="/terms">音源利用規約（共通）</Link>
          <Link to="/about">愉快な関係者たち</Link>
        </nav>
      </header>

      <nav className="window-row" aria-label="音源サイト">
        {topPageData.pages.map((page) => {
          const copy = worldCopy[page.id];
          return (
            <Link
              key={page.id}
              className={`window window-${page.id}`}
              to={page.path}
              state={{ showPageIntro: true }}
              aria-describedby={`${page.id}-copy`}
            >
              <span className="window-art" aria-hidden="true">
                <img className="window-image window-closed" src={page.closeImageUrl} alt="" />
                <img className="window-image window-opened" src={page.openImageUrl} alt="" />
              </span>
              <span className="window-label">{page.name}</span>
              <span className="window-panel" id={`${page.id}-copy`}>
                <span className="window-name">{page.name}</span>
                <span className="world-title">{copy.title}</span>
                <span className="world-description">{copy.description}</span>
              </span>
              <span className="window-frame" aria-hidden="true" />
            </Link>
          );
        })}
      </nav>
    </main>
  </div>
);

export default TopPage;
