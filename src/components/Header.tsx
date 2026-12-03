import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Header.css';

function Header(): JSX.Element {
  return (
    <header className="header">
      <nav className="header-nav">
        <ul className="header-menu">
          <li>
            <NavLink to="/cocohisho">トップページ</NavLink>
          </li>
          <li>
            <NavLink to="/terms">音源利用規約（共通）</NavLink>
          </li>
          <li>
            <NavLink to="/about">愉快な関係者たち</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
