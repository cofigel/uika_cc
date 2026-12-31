import React from 'react';
import { useApp, usePersona } from '../../context/AppContext';
import { formatMessage } from '../../i18n/messages';
import { moenotesMusic, moenotesVoices } from '../../data/moenotes';
import { COLLABORATIONS_ARCHIVE } from '../../data/collaborations';
import { LIVES_ARCHIVE } from '../../data/lives';
import goodsDb from '../../data/goods.json';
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
  const { t } = useApp();
  const { persona } = usePersona();

  return (
    <footer
      className="mt-14 border-t py-10 text-center text-xs sm:mt-20 sm:py-12"
      style={{ backgroundColor: 'var(--uika-bg-subtle)', borderColor: 'var(--uika-border)' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-2 flex flex-wrap items-center justify-center gap-2" style={{ color: 'var(--uika-accent)' }}>
          <IconCrest size={26} persona={persona} />
          <span className="uika-font-display text-xs tracking-[0.16em] sm:text-sm sm:tracking-[0.26em]">
            MISUMI UIKA · DOLORIS
          </span>
        </div>
        <p className="mb-4 text-xs tracking-[0.14em]" style={{ color: 'var(--uika-text-muted)' }}>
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
              style={{ color: 'var(--uika-accent-strong)' }}
            >
              <span>{link.label}</span>
              <IconExternal size={11} />
            </a>
          ))}
        </div>

        <p className="mb-2 text-[11px] tabular-nums" style={{ color: 'var(--uika-text-soft)' }}>
          {formatMessage(t.footer.statsSummary, {
            tracks: moenotesMusic.length,
            voices: moenotesVoices.length,
            goods: goodsDb.length,
            collabs: COLLABORATIONS_ARCHIVE.length,
            lives: LIVES_ARCHIVE.length,
          })}
        </p>
        <p style={{ color: 'var(--uika-text-muted)' }}>{t.footer.disclaimer}</p>
      </div>
    </footer>
  );
};
