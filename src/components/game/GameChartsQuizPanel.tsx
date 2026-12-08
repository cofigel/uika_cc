import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatMessage } from '../../i18n/messages';
import { moenotesMusic, pickI18n, type SongEntry } from '../../data/moenotes';
import { useVoicePlayer } from '../../hooks/useVoicePlayer';
import { IconCheck, IconSearch, IconStop, IconVolume } from '../shared/Icons';
import { GothicSelect } from '../shared/GothicSelect';

type SortKey = 'id' | 'expertLevel' | 'expertNotes';

function makeQuizRound(pool: SongEntry[]): { answer: SongEntry; choices: SongEntry[] } {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const answer = shuffled[0]!;
  const choices = shuffled.slice(0, 4).sort(() => Math.random() - 0.5);
  return { answer, choices };
}

export const GameChartsQuizPanel: React.FC = () => {
  const { lang, t } = useApp();
  const cq = t.game.chartsQuiz;
  const player = useVoicePlayer();
  const [subTab, setSubTab] = useState<'charts' | 'quiz'>('charts');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('expertLevel');

  // Guess-the-song quiz state
  const playableSongs = useMemo(() => moenotesMusic.filter((s) => Boolean(s.previewAudioUrl)), []);
  const [round, setRound] = useState(() => makeQuizRound(playableSongs));
  const [pickedId, setPickedId] = useState<number | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const sortedSongs = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = moenotesMusic.filter((s) => {
      if (!q) return true;
      return [s.title['zh-CN'], s.title['zh-TW'], s.title.ja, s.title.en, s.title.ko || ''].join(' ').toLowerCase().includes(q);
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'expertLevel') return (b.charts.expert?.level ?? 0) - (a.charts.expert?.level ?? 0);
      if (sortBy === 'expertNotes') return (b.charts.expert?.notes ?? 0) - (a.charts.expert?.notes ?? 0);
      return a.id - b.id;
    });
  }, [query, sortBy]);

  const handlePickChoice = (id: number) => {
    if (pickedId !== null) return;
    setPickedId(id);
    setScore((prev) => ({
      correct: prev.correct + (id === round.answer.id ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const nextQuestion = () => {
    player.stop();
    setPickedId(null);
    setRound(makeQuizRound(playableSongs));
  };

  return (
    <div className="space-y-5">
      <div className="uika-surface flex flex-wrap items-center justify-between gap-3 p-3.5">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['charts', formatMessage(cq.subCharts, { count: moenotesMusic.length })],
              ['quiz', cq.subQuiz],
            ] as const
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                player.stop();
                setSubTab(k);
              }}
              className="cursor-pointer rounded-md border px-3 py-1.5 text-xs font-semibold"
              style={{
                borderColor: subTab === k ? 'var(--uika-accent)' : 'var(--uika-border)',
                backgroundColor: subTab === k ? 'var(--uika-accent-soft)' : 'transparent',
                color: subTab === k ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
              }}
            >
              {lbl}
            </button>
          ))}
        </div>

        {subTab === 'charts' && (
          <div className="flex flex-wrap items-center gap-2">
            <GothicSelect
              value={sortBy}
              onChange={(next) => setSortBy(next)}
              ariaLabel="Sort Charts"
              align="right"
              options={[
                { value: 'expertLevel', label: cq.sortExLevel },
                { value: 'expertNotes', label: cq.sortExNotes },
                { value: 'id', label: cq.sortSongId },
              ]}
            />

            <div
              className="flex items-center gap-1.5 rounded-md border px-2.5 py-1"
              style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
            >
              <IconSearch size={13} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={cq.filterSongPlaceholder}
                className="w-36 bg-transparent text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uika-accent)] sm:text-xs"
                style={{ color: 'var(--uika-text)' }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Charts Table */}
      {subTab === 'charts' && (
        <div className="uika-surface overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}>
                <th className="px-4 py-3 font-semibold" style={{ color: 'var(--uika-text-muted)' }}>
                  {cq.colTrack}
                </th>
                <th className="px-3 py-3 text-center font-mono font-semibold text-sky-400">EASY</th>
                <th className="px-3 py-3 text-center font-mono font-semibold text-emerald-400">NORMAL</th>
                <th className="px-3 py-3 text-center font-mono font-semibold text-amber-400">HARD</th>
                <th className="px-3 py-3 text-center font-mono font-semibold text-rose-400">EXPERT</th>
                <th className="px-4 py-3 text-right font-semibold" style={{ color: 'var(--uika-text-muted)' }}>
                  {cq.colPreview}
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedSongs.map((s) => {
                const playId = `chart-prev-${s.id}`;
                const isPlaying = player.playingId === playId;
                return (
                  <tr
                    key={s.id}
                    className="border-b transition-colors hover:bg-white/[0.02]"
                    style={{ borderColor: 'var(--uika-border)' }}
                  >
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-3">
                        <img src={s.jacketUrl} alt="" className="h-10 w-10 shrink-0 rounded object-cover" loading="lazy" />
                        <div className="min-w-0">
                          <div className="font-bold" style={{ color: 'var(--uika-text)' }}>
                            {pickI18n(s.title, lang)}
                          </div>
                          <div className="text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                            #{s.id} · {s.musicType === 'cover' ? 'Cover' : 'Original'} · {s.startAt.split(' ')[0]}
                          </div>
                        </div>
                      </div>
                    </td>
                    {(['easy', 'normal', 'hard', 'expert'] as const).map((diff) => {
                      const ch = s.charts[diff];
                      return (
                        <td key={diff} className="px-3 py-2.5 text-center font-mono">
                          {ch ? (
                            <div>
                              <span className="text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                                Lv.{ch.level}
                              </span>
                              <div className="text-[10px]" style={{ color: 'var(--uika-text-muted)' }}>
                                {ch.notes} notes
                              </div>
                            </div>
                          ) : (
                            <span style={{ color: 'var(--uika-text-muted)' }}>—</span>
                          )}
                        </td>
                      );
                    })}
                    <td className="px-4 py-2.5 text-right">
                      {s.previewAudioUrl && (
                        <button
                          type="button"
                          onClick={() => player.play(playId, s.previewAudioUrl)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold"
                          style={{
                            borderColor: isPlaying ? 'var(--uika-accent)' : 'var(--uika-border)',
                            backgroundColor: isPlaying ? 'var(--uika-accent)' : 'transparent',
                            color: isPlaying ? '#0c0914' : 'var(--uika-accent-strong)',
                          }}
                        >
                          {isPlaying ? <IconStop size={11} /> : <IconVolume size={12} />}
                          {isPlaying ? 'Stop' : 'Play'}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Guess-the-Song Quiz */}
      {subTab === 'quiz' && (
        <div className="uika-surface mx-auto max-w-2xl space-y-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold" style={{ color: 'var(--uika-text)' }}>
                {cq.quizTitle}
              </h3>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                {cq.quizDesc}
              </p>
            </div>
            <span
              className="rounded-full border px-3 py-1 font-mono text-xs font-bold"
              style={{ borderColor: 'var(--uika-accent)', backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
            >
              Score: {score.correct} / {score.total}
            </span>
          </div>

          <div
            className="flex flex-col items-center justify-center gap-3 rounded-xl border p-6 text-center"
            style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
          >
            {pickedId !== null && (
              <img src={round.answer.jacketUrl} alt="" className="h-28 w-28 rounded-xl border object-cover shadow-md" style={{ borderColor: 'var(--uika-accent)' }} />
            )}
            <button
              type="button"
              onClick={() => player.play(`quiz-${round.answer.id}`, round.answer.previewAudioUrl)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold"
              style={{ backgroundColor: 'var(--uika-accent)', color: '#0c0914' }}
            >
              {player.playingId === `quiz-${round.answer.id}` ? <IconStop size={14} /> : <IconVolume size={15} />}
              {player.playingId === `quiz-${round.answer.id}` ? cq.stopClip : cq.playClip}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {round.choices.map((ch) => {
              const isCorrect = ch.id === round.answer.id;
              const isSelected = pickedId === ch.id;
              let borderColor = 'var(--uika-border)';
              let bgColor = 'var(--uika-surface)';
              if (pickedId !== null) {
                if (isCorrect) {
                  borderColor = '#10b981';
                  bgColor = 'rgba(16, 185, 129, 0.14)';
                } else if (isSelected) {
                  borderColor = '#f43f5e';
                  bgColor = 'rgba(244, 63, 94, 0.14)';
                }
              }
              return (
                <button
                  key={ch.id}
                  type="button"
                  disabled={pickedId !== null}
                  onClick={() => handlePickChoice(ch.id)}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-3.5 text-left text-xs font-semibold transition-colors disabled:cursor-default"
                  style={{ borderColor, backgroundColor: bgColor, color: 'var(--uika-text)' }}
                >
                  <span className="truncate">{pickI18n(ch.title, lang)}</span>
                  {pickedId !== null && isCorrect && <IconCheck size={14} className="shrink-0 text-emerald-400" />}
                </button>
              );
            })}
          </div>

          {pickedId !== null && (
            <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: 'var(--uika-border)' }}>
              <span className="text-xs font-semibold" style={{ color: pickedId === round.answer.id ? '#10b981' : '#f43f5e' }}>
                {pickedId === round.answer.id
                  ? cq.correct
                  : `${cq.answerPrefix} ${pickI18n(round.answer.title, lang)}`}
              </span>
              <button
                type="button"
                onClick={nextQuestion}
                className="cursor-pointer rounded-lg border px-4 py-1.5 text-xs font-semibold"
                style={{ borderColor: 'var(--uika-accent)', backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
              >
                {cq.nextSong}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
