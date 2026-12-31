import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { formatMessage } from '../../i18n/messages';
import { moenotesExtras, pickI18n, type GameEvent } from '../../data/moenotes';
import { Modal } from '../shared/Modal';
import { MobileDensityToggle } from '../shared/MobileDensityToggle';
import { SafeImage } from '../shared/SafeImage';

type EventSubTab = 'events' | 'gachas' | 'campaigns';

export const GameEventsPanel: React.FC = () => {
  const { lang, t } = useApp();
  const evMsg = t.game.events;
  const [tab, setTab] = useState<EventSubTab>('events');
  const [gachaMujicaOnly, setGachaMujicaOnly] = useState<boolean>(true);
  const [selectedEvent, setSelectedEvent] = useState<GameEvent | null>(null);

  const shownGachas = useMemo(
    () => (gachaMujicaOnly ? moenotesExtras.gachas.filter((g) => g.isMujicaOrUika) : moenotesExtras.gachas),
    [gachaMujicaOnly]
  );

  return (
    <div className="space-y-5">
      <div className="uika-surface flex flex-wrap gap-2 p-3.5">
        {(
          [
            ['events', formatMessage(evMsg.subEvents, { count: moenotesExtras.events.length })],
            ['gachas', formatMessage(evMsg.subGachas, { shown: shownGachas.length, total: moenotesExtras.gachas.length })],
            ['campaigns', evMsg.subCampaigns],
          ] as [EventSubTab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className="cursor-pointer rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors"
            style={{
              borderColor: tab === key ? 'var(--uika-accent)' : 'var(--uika-border)',
              backgroundColor: tab === key ? 'var(--uika-accent-soft)' : 'transparent',
              color: tab === key ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* In-Game Events */}
      {tab === 'events' && (
        <div>
          <MobileDensityToggle />
          <div className="compactable-card-grid grid grid-cols-1 gap-5 md:grid-cols-2">
          {moenotesExtras.events.map((ev) => (
            <article
              key={ev.id}
              className="uika-surface flex flex-col justify-between overflow-hidden transition-colors hover:border-[var(--uika-accent)]"
              style={{ borderColor: ev.isMujicaOrUika ? 'var(--uika-accent)' : undefined }}
            >
              <div>
                {ev.bannerUrl && (
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(ev)}
                    className="relative aspect-[7/3] w-full cursor-pointer overflow-hidden bg-black/25"
                  >
                    <SafeImage
                      src={ev.bannerUrl}
                      alt={pickI18n(ev.name, lang)}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      loading="lazy"
                    />
                    {ev.isMujicaOrUika && (
                      <span className="absolute left-2.5 top-2.5 rounded bg-black/80 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                        Ave Mujica / Uika Focus
                      </span>
                    )}
                    <span className="absolute bottom-2 right-2 rounded bg-black/75 px-2 py-0.5 font-mono text-[11px] text-white">
                      Event #{ev.id}
                    </span>
                  </button>
                )}

                <div className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold" style={{ color: 'var(--uika-text)' }}>
                        {pickI18n(ev.name, lang)}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                        {ev.startAt} — {ev.endAt}
                      </p>
                    </div>
                    {ev.eventItem?.imageUrl && (
                      <SafeImage
                        src={ev.eventItem.imageUrl}
                        alt={pickI18n(ev.eventItem.name, lang)}
                        title={pickI18n(ev.eventItem.name, lang)}
                        className="h-10 w-10 shrink-0 object-contain"
                        loading="lazy"
                      />
                    )}
                  </div>

                  {ev.bonusCharacters.length > 0 && (
                    <div>
                      <div className="mb-1.5 text-[11px] font-semibold" style={{ color: 'var(--uika-text-muted)' }}>
                        {evMsg.bonusCharacters}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {ev.bonusCharacters.map((ch) => (
                          <SafeImage
                            key={ch.id}
                            src={ch.faceIconUrl}
                            alt={pickI18n(ch.shortName, lang)}
                            title={pickI18n(ch.name, lang)}
                            className="h-7 w-7 rounded-full border object-cover"
                            style={{ borderColor: ch.color }}
                            loading="lazy"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--uika-border)' }}>
                    {ev.featuredSong && (
                      <Link to="/music" className="flex items-center gap-2 text-xs hover:underline">
                        {ev.featuredSong.jacketUrl && (
                          <SafeImage src={ev.featuredSong.jacketUrl} alt="" className="h-8 w-8 rounded object-cover" loading="lazy" />
                        )}
                        <span className="font-semibold" style={{ color: 'var(--uika-text)' }}>
                          {pickI18n(ev.featuredSong.title, lang)}
                        </span>
                      </Link>
                    )}

                    <div className="flex items-center gap-1.5">
                      {ev.pickupCards.map((pc) => (
                        <SafeImage
                          key={`${pc.kind}-${pc.id}`}
                          src={pc.thumbnailUrl}
                          alt={pickI18n(pc.name, lang)}
                          title={`[${pc.rarity}] ${pickI18n(pc.name, lang)}`}
                          className="h-9 w-9 rounded border object-cover"
                          style={{ borderColor: pc.includesUika ? 'var(--uika-accent)' : 'var(--uika-border)' }}
                          loading="lazy"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
          </div>
        </div>
      )}

      {/* Official Gachas */}
      {tab === 'gachas' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setGachaMujicaOnly((v) => !v)}
              className="cursor-pointer rounded-md border px-3 py-1.5 text-xs font-semibold"
              style={{
                borderColor: gachaMujicaOnly ? 'var(--uika-accent)' : 'var(--uika-border)',
                backgroundColor: gachaMujicaOnly ? 'var(--uika-accent-soft)' : 'transparent',
                color: gachaMujicaOnly ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
              }}
            >
              {gachaMujicaOnly
                ? formatMessage(evMsg.gachaFilterMujica, { shown: shownGachas.length, total: moenotesExtras.gachas.length })
                : evMsg.gachaFilterAll}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {shownGachas.map((g) => (
              <article key={g.id} className="uika-surface flex flex-col justify-between overflow-hidden">
                <div>
                  {g.bannerUrl && (
                    <div className="relative aspect-[16/7] w-full overflow-hidden bg-black/25">
                      <SafeImage src={g.bannerUrl} alt={pickI18n(g.name, lang)} className="h-full w-full object-cover" loading="lazy" />
                      <div className="absolute left-2.5 top-2.5 flex gap-1.5">
                        <span className="rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] text-white">
                          Gacha #{g.id}
                        </span>
                        {g.isLimited && (
                          <span className="rounded bg-rose-600/90 px-2 py-0.5 text-[10px] font-bold text-white">
                            LIMITED
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2.5 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                          {pickI18n(g.name, lang)}
                        </h3>
                        {(g.startAt || g.endAt) && (
                          <p className="mt-0.5 font-mono text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                            {g.startAt || 'Launch'} — {g.endAt}
                          </p>
                        )}
                      </div>
                      {g.ticketItem?.imageUrl && (
                        <SafeImage
                          src={g.ticketItem.imageUrl}
                          alt={pickI18n(g.ticketItem.name, lang)}
                          title={pickI18n(g.ticketItem.name, lang)}
                          className="h-9 w-9 shrink-0 object-contain"
                          loading="lazy"
                        />
                      )}
                    </div>

                    {pickI18n(g.description, lang) && (
                      <p className="line-clamp-2 whitespace-pre-line text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                        {pickI18n(g.description, lang)}
                      </p>
                    )}

                    {g.pickupCards.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {g.pickupCards.map((pc) => (
                          <SafeImage
                            key={`${pc.kind}-${pc.id}`}
                            src={pc.thumbnailUrl}
                            alt={pickI18n(pc.name, lang)}
                            title={`[${pc.rarity}] ${pickI18n(pc.characterName, lang)} - ${pickI18n(pc.name, lang)}`}
                            className="h-10 w-10 rounded border object-cover"
                            style={{ borderColor: pc.includesUika ? 'var(--uika-accent)' : 'var(--uika-border)' }}
                            loading="lazy"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Season Passes, Login Bonuses, Exchanges & MasterRealLiveSchedule */}
      {tab === 'campaigns' && (
        <div className="space-y-8">
          {moenotesExtras.realLives.length > 0 && (
            <section className="uika-surface p-5">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
                {evMsg.realLiveTitle}
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {moenotesExtras.realLives.map((rl) => (
                  <div
                    key={rl.id}
                    className="rounded-lg border p-3.5"
                    style={{
                      borderColor: rl.isMujica ? 'var(--uika-accent)' : 'var(--uika-border)',
                      backgroundColor: rl.isMujica ? 'var(--uika-accent-soft)' : 'var(--uika-bg-subtle)',
                    }}
                  >
                    <div className="text-xs font-bold" style={{ color: 'var(--uika-text)' }}>
                      {rl.bands.map((b) => pickI18n(b, lang)).join(' × ')}
                    </div>
                    <div className="mt-1 font-mono text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                      {rl.startAt} — {rl.endAt.split(' ')[1] || rl.endAt}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
              {formatMessage(evMsg.seasonPassTitle, { count: moenotesExtras.seasonPasses.length })}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {moenotesExtras.seasonPasses.map((sp) => (
                <article key={sp.id} className="uika-surface overflow-hidden">
                  {sp.bannerUrl && (
                    <div className="aspect-[16/7] w-full overflow-hidden bg-black/20">
                      <SafeImage src={sp.bannerUrl} alt={pickI18n(sp.name, lang)} className="h-full w-full object-cover" loading="lazy" />
                    </div>
                  )}
                  <div className="p-3.5">
                    <div className="text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(sp.name, lang)}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                      {sp.startAt.split(' ')[0]} — {sp.endAt.split(' ')[0]}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
              {formatMessage(evMsg.loginBonusTitle, { count: moenotesExtras.loginBonuses.length })}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {moenotesExtras.loginBonuses.map((lb) => (
                <article key={lb.id} className="uika-surface overflow-hidden">
                  {lb.sheetImageUrl && (
                    <div className="relative flex h-44 items-center justify-center overflow-hidden bg-black/25 p-2">
                      {lb.backgroundUrl && (
                        <SafeImage src={lb.backgroundUrl} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" loading="lazy" />
                      )}
                      <SafeImage
                        src={lb.sheetImageUrl}
                        alt={pickI18n(lb.name, lang)}
                        className="relative z-10 max-h-full max-w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-3.5">
                    <div className="text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(lb.name, lang)}
                    </div>
                    {lb.startAt && (
                      <div className="mt-0.5 font-mono text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                        {lb.startAt.split(' ')[0]} — {lb.endAt.split(' ')[0]}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
              {formatMessage(evMsg.exchangeTitle, { count: moenotesExtras.exchanges.length })}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {moenotesExtras.exchanges.map((ex) => (
                <div key={ex.id} className="uika-surface flex flex-col justify-between p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                        {pickI18n(ex.name, lang)}
                      </div>
                      <div className="text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                        {ex.productCount} {evMsg.exchangeableItems}
                      </div>
                    </div>
                    {ex.paymentItem?.imageUrl && (
                      <SafeImage src={ex.paymentItem.imageUrl} alt="" className="h-9 w-9 shrink-0 object-contain" loading="lazy" />
                    )}
                  </div>
                  {ex.featuredRewards.length > 0 && (
                    <div className="mt-3 flex items-center gap-1.5 border-t pt-2.5" style={{ borderColor: 'var(--uika-border)' }}>
                      {ex.featuredRewards.map((rw, idx) =>
                        rw.imageUrl ? (
                          <SafeImage
                            key={idx}
                            src={rw.imageUrl}
                            alt={pickI18n(rw.name, lang)}
                            title={pickI18n(rw.name, lang)}
                            className="h-8 w-8 rounded object-contain"
                            loading="lazy"
                          />
                        ) : null
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Event Key Visual Modal */}
      <Modal
        open={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent ? pickI18n(selectedEvent.name, lang) : ''}
        maxWidthClass="max-w-3xl"
      >
        {selectedEvent && (
          <div className="space-y-4">
            {(selectedEvent.backgroundUrl || selectedEvent.bannerUrl) && (
              <div className="relative overflow-hidden rounded-xl border" style={{ borderColor: 'var(--uika-border)' }}>
                <SafeImage
                  src={selectedEvent.backgroundUrl || selectedEvent.bannerUrl}
                  alt={pickI18n(selectedEvent.name, lang)}
                  className="w-full object-cover"
                />
                {selectedEvent.logoUrl && (
                  <SafeImage
                    src={selectedEvent.logoUrl}
                    alt=""
                    className="absolute bottom-3 right-3 max-h-24 max-w-[45%] object-contain drop-shadow-lg"
                  />
                )}
              </div>
            )}
            <div className="font-mono text-xs" style={{ color: 'var(--uika-text-muted)' }}>
              {selectedEvent.startAt} — {selectedEvent.endAt}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
