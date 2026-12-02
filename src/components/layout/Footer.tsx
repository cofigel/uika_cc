import React from 'react';
import { GothicDivider } from '../shared/GothicDivider';
import { IconCrest, IconExternal } from '../shared/Icons';

const OFFICIAL_LINKS = [
  { label: '映画 prima aurora CHARACTER', url: 'https://avemujica-movie.bang-dream.com/character/uika/' },
  { label: '映画 prima aurora GOODS', url: 'https://avemujica-movie.bang-dream.com/goods/' },
  { label: 'BanG Dream! Our Notes', url: 'https://bang-dream-on.bushimo.jp/character/avemujica/misumi-uika/' },
  { label: 'Bushiroad Online Store', url: 'https://bushiroad-store.com/collections/uika' },
  { label: 'SCHECTER Doloris Signature', url: 'https://schecter.co.jp/collaboration/4432/?products=ac-ar-07-avemujica%2Fdoloris%2Fsig' },
];

export const Footer: React.FC = () => {
  return (
    <footer
      className="mt-20 border-t py-12 text-center text-xs"
      style={{ backgroundColor: 'var(--uika-bg-subtle)', borderColor: 'var(--uika-border)' }}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-2 flex items-center justify-center gap-2.5" style={{ color: 'var(--uika-accent)' }}>
          <IconCrest size={24} />
          <span className="uika-font-display text-sm tracking-[0.26em]">DOLORIS ⇄ MISUMI UIKA</span>
        </div>
        <p
          className="mb-4 text-xs tracking-[0.14em]"
          style={{ color: 'var(--uika-text-muted)' }}
        >
          「我、悲しみを恐れるなかれ。」 ／ 「詩って伝わる気がするよね」
        </p>

        <GothicDivider className="my-4" />

        <div className="mb-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {OFFICIAL_LINKS.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="uika-font-en inline-flex items-center gap-1 tracking-[0.08em] transition-opacity hover:opacity-80"
              style={{ color: 'var(--uika-accent)' }}
            >
              <span>{link.label}</span>
              <IconExternal size={11} />
            </a>
          ))}
        </div>
        <p style={{ color: 'var(--uika-text-muted)' }}>
          Fan-made Character Chronicle Archive for Misumi Uika / Doloris · Referenced from BanG Dream! Project / Ave Mujica Official Websites
        </p>
      </div>
    </footer>
  );
};
