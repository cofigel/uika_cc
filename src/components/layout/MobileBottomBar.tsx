import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import type { Lang } from '../../data/types';

function shortNavLabel(raw: string, lang: Lang, to: string): string {
  if (to === '/goods') {
    if (lang === 'zh-CN') return '周边';
    if (lang === 'zh-TW') return '周邊';
    if (lang === 'ja') return 'グッズ';
    if (lang === 'ko') return '굿즈';
    return 'Goods';
  }
  if (to === '/game') {
    if (lang === 'zh-CN') return '游戏';
    if (lang === 'zh-TW') return '遊戲';
    if (lang === 'ja') return 'ゲーム';
    if (lang === 'ko') return '게임';
    return 'Notes';
  }
  if (to === '/profile' && lang === 'ja') return '人物';
  if (to === '/chronicle' && lang === 'ja') return '歴程';
  if (to === '/gallery' && lang === 'ja') return '画廊';
  return raw.split(/\s*[&＆·・]/)[0] || raw;
}

export const MobileBottomBar: React.FC = () => {
  const { t, lang } = useApp();

  const items = [
    { to: '/profile', label: shortNavLabel(t.nav.profile, lang, '/profile') },
    { to: '/goods', label: shortNavLabel(t.nav.goods, lang, '/goods') },
    { to: '/music', label: shortNavLabel(t.nav.music, lang, '/music') },
    { to: '/chronicle', label: shortNavLabel(t.nav.chronicle, lang, '/chronicle') },
    { to: '/gallery', label: shortNavLabel(t.nav.gallery, lang, '/gallery') },
    { to: '/game', label: shortNavLabel(t.nav.game, lang, '/game') },
  ];

  return (
    <nav className="mobile-bottom-bar" aria-label="Quick mobile navigation">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
          className={({ isActive }) => (isActive ? 'is-active' : '')}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
};
