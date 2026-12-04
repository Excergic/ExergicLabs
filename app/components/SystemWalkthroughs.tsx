"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";

export type Walkthrough = {
  id: string;
  title: string;
  youtubeId: string;
  /** Optional link to the build: a GitHub repo, a skill, or an .md file. */
  code?: { href: string; label: string };
};

export const walkthroughs: Walkthrough[] = [
  { id: "proofline", title: "Proofline GTM system", youtubeId: "apFqKJe6Gi4" },
  { id: "client-acquisition", title: "GTM system for getting clients", youtubeId: "TXp3oa7H8_g" },
  { id: "workflows-io", title: "Signal-based outbound for Workflows.io", youtubeId: "mV-OsogFn4Y" },
];

const SWIPE_THRESHOLD = 50;

export default function SystemWalkthroughs({ items = walkthroughs }: { items?: Walkthrough[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState<string | null>(null);
  const swipeStart = useRef<{ id: number; x: number } | null>(null);
  const swiped = useRef(false);
  const total = items.length;

  if (total === 0) return null;

  function goTo(index: number) {
    const next = (index + total) % total;
    if (next !== active) setPlaying(null); // stop the video that slides away
    setActive(next);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    swiped.current = false;
    if (event.key === "ArrowRight") { event.preventDefault(); goTo(active + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); goTo(active - 1); }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    swiped.current = false;
    if (event.pointerType === "mouse" || swipeStart.current) return; // ignore extra fingers mid-swipe
    swipeStart.current = { id: event.pointerId, x: event.clientX };
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!swipeStart.current || event.pointerId !== swipeStart.current.id) return;
    const delta = event.clientX - swipeStart.current.x;
    swipeStart.current = null;
    if (!Number.isFinite(delta) || Math.abs(delta) < SWIPE_THRESHOLD) return;
    swiped.current = true; // the click that follows a swipe must not play a video
    goTo(delta < 0 ? active + 1 : active - 1);
  }

  function onClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (!swiped.current) return;
    swiped.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="walkthroughs wrap" id="walkthroughs" aria-labelledby="walkthroughs-heading">
      <div className="walkthroughs-head">
        <div>
          <p className="eyebrow">System walkthroughs</p>
          <h2 id="walkthroughs-heading">Watch the systems <span className="accent-word">run</span></h2>
        </div>
        <div className="carousel-controls">
          <span className="carousel-count" aria-live="polite">
            <strong>{pad(active + 1)}</strong> / {pad(total)}
          </span>
          <button className="carousel-arrow" onClick={() => goTo(active - 1)} aria-label="Previous walkthrough">←</button>
          <button className="carousel-arrow" onClick={() => goTo(active + 1)} aria-label="Next walkthrough">→</button>
        </div>
      </div>

      <div
        className="carousel-viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label="System walkthrough videos"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { swipeStart.current = null; }}
        onClickCapture={onClickCapture}
      >
        <div className="carousel-track" style={{ "--active": active } as CSSProperties}>
          {items.map((item, index) => {
            const isActive = index === active;
            const isPlaying = playing === item.id;
            return (
              <article
                key={item.id}
                className={`walkthrough-card${isActive ? " is-active" : ""}`}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${total}: ${item.title}`}
                aria-hidden={!isActive}
                onClick={isActive ? undefined : () => goTo(index)}
              >
                <div className="walkthrough-inner" inert={!isActive}>
                  <div className="walkthrough-media">
                    {isPlaying ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                        title={`${item.title} walkthrough video`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <button className="walkthrough-poster" onClick={() => setPlaying(item.id)} aria-label={`Play ${item.title} walkthrough`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" />
                        <span className="play-mark" aria-hidden="true"><span>▶</span></span>
                      </button>
                    )}
                  </div>
                  <div className="walkthrough-body">
                    <span className="walkthrough-index">{pad(index + 1)}</span>
                    <div className="walkthrough-text">
                      <h3>{item.title}</h3>
                      <div className="walkthrough-tags">
                        <span className="badge">Video walkthrough</span>
                        {item.code && <span className="badge">{item.code.label}</span>}
                      </div>
                    </div>
                    <div className="walkthrough-links">
                      <a href={`https://youtu.be/${item.youtubeId}`} target="_blank" rel="noopener noreferrer">YouTube ↗</a>
                      {item.code && <a className="code-link" href={item.code.href} target="_blank" rel="noopener noreferrer">{item.code.label} ↗</a>}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="carousel-dots">
        {items.map((item, index) => (
          <button
            key={item.id}
            className={`carousel-dot${index === active ? " is-active" : ""}`}
            onClick={() => goTo(index)}
            aria-label={`Show ${item.title}`}
            aria-current={index === active}
          />
        ))}
      </div>
    </section>
  );
}
