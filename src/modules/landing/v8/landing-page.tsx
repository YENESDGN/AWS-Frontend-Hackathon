"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { artists, Sleeve, songs } from "@/modules/catalog";
import { animateRoad } from "./music-road";
import s from "./resonance.module.css";

const scenes = ["Başlangıç", "Günün plağı", "Sanatçılar", "Topluluk", "Giriş"];
const TILES = 48;

/** Covers of the app's own fictional songs, in a fixed scattered order. */
function ArtistWall() {
  return (
    <div className={s.wall} aria-hidden="true">
      <div className={s.tiles}>
        {Array.from({ length: TILES }, (_, i) => {
          const song = songs[(i * 7 + Math.floor(i / songs.length) * 5) % songs.length];
          const artist = artists.find(({ id }) => id === song.artistId);
          return <Sleeve key={i} title={song.title} artist={artist?.name ?? ""} genre={song.genre} />;
        })}
      </div>
    </div>
  );
}

const sessions = [
  ["Düet", "İkinci sesi sen söyle.", "Alternatif rock"],
  ["Gitar", "Bu riff’e bir ritim yaz.", "Indie rock"],
  ["Sahne", "İlk konserimizde çal.", "Synth pop"],
];
function Sessions({ onExplore }: { onExplore: () => void }) {
  const [active, setActive] = useState(0);
  return (
    <div className={s.sessions} aria-label="Örnek sanatçı ilanları">
      {sessions.map(([role, invite, genre], i) => {
        const layer = (i - active + 3) % 3;
        return (
          <button
            key={role}
            className={s.print}
            data-layer={layer}
            data-photo={i}
            aria-label={layer === 0 ? invite + " Diğer ilanı göster" : invite}
            onClick={() => {
              onExplore();
              setActive(layer === 0 ? (i + 1) % 3 : i);
            }}
          >
            <span className={s.photo}>
              <b>{role}</b>
            </span>
            <span className={s.caption}>{invite}</span>
            <small>
              0{i + 1} / 03　✷　{genre}　↗
            </small>
          </button>
        );
      })}
      <div className={s.picks}>
        {sessions.map(([role], i) => (
          <button
            key={role}
            aria-pressed={active === i}
            onClick={() => {
              onExplore();
              setActive(i);
            }}
          >
            {role}
          </button>
        ))}
      </div>
    </div>
  );
}
function LightRoad({ fromVinyl }: { fromVinyl: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (canvas.current)
      return animateRoad(
        canvas.current,
        fromVinyl ? (canvas.current.nextElementSibling as HTMLElement) : null,
      );
  }, [fromVinyl]);
  return <canvas className={s.road} ref={canvas} aria-hidden="true" />;
}

function DemoLogin({ homeHref }: { homeHref: string }) {
  const router = useRouter();
  const enter = () => router.push(homeHref);
  return (
    <form
      className={s.login}
      onSubmit={(event) => {
        event.preventDefault();
        enter();
      }}
    >
      {["Spotify", "Apple Music"].map((name) => (
        <button key={name} type="button" onClick={enter}>
          {name} ile devam et
        </button>
      ))}
      <input
        aria-label="E-posta adresi"
        type="email"
        autoComplete="email"
        placeholder="E-posta adresin"
        required
      />
      <button className={s.primary}>E-posta ile devam et</button>
      <small>Demo girişi · Hesap bilgilerin gönderilmez.</small>
    </form>
  );
}

/** `homeHref` is where the demo login leads. */
export function LandingPage({ homeHref }: { homeHref: string }) {
  const [step, setStep] = useState(0);

  const [paused, setPaused] = useState(false);
  const [fromVinyl, setFromVinyl] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const lockedUntil = useRef(0);
  const wheel = useRef({ last: -Infinity, total: 0, consumed: false });
  const go = useCallback(
    (index: number) => {
      if (index === step || index < 0 || index >= scenes.length) return;
      const morph = step === 0 && index === 1;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      lockedUntil.current =
        performance.now() + (reduced ? 350 : morph ? 1900 : 1050);
      if (viewport.current) viewport.current.scrollTop = 0;
      setFromVinyl(morph);
      setStep(index);
      requestAnimationFrame(() =>
        heading.current?.focus({ preventScroll: true }),
      );
    },
    [step],
  );

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const atEdge = (dy: number) =>
      dy > 0
        ? el.scrollTop + el.clientHeight >= el.scrollHeight - 2
        : el.scrollTop <= 2;
    const zoomed = () => (window.visualViewport?.scale ?? 1) > 1.01;
    // Preserve native scrolling on screens too short to fit an entire scene.
    function onWheel(e: WheelEvent) {
      if (
        e.ctrlKey ||
        e.metaKey ||
        zoomed() ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
        !e.deltaY
      )
        return;
      const now = performance.now(),
        burst = wheel.current;
      const delta =
        e.deltaY *
        (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el!.clientHeight : 1);
      if (
        now - burst.last > 175 ||
        Math.sign(delta) !== Math.sign(burst.total)
      ) {
        burst.total = 0;
        burst.consumed = false;
      }
      burst.last = now;
      burst.total += delta;
      if (!atEdge(delta)) {
        burst.consumed = true;
        return;
      }
      e.preventDefault();
      if (now < lockedUntil.current) {
        burst.consumed = true;
        return;
      }
      if (burst.consumed || Math.abs(burst.total) < 42) return;
      burst.consumed = true;
      go(step + Math.sign(delta));
    }
    let start: { x: number; y: number; up: boolean; down: boolean } | null =
      null;
    function cancel() {
      start = null;
    }
    function begin(e: TouchEvent) {
      cancel();
      if (
        e.touches.length !== 1 ||
        zoomed() ||
        (e.target as Element).closest("input,textarea,select,[contenteditable]")
      )
        return;
      const t = e.touches[0];
      start = { x: t.clientX, y: t.clientY, up: atEdge(1), down: atEdge(-1) };
    }
    function end(e: TouchEvent) {
      const origin = start;
      cancel();
      if (
        !origin ||
        e.touches.length ||
        zoomed() ||
        performance.now() < lockedUntil.current
      )
        return;
      const t = e.changedTouches[0],
        dy = origin.y - t.clientY;
      if (
        Math.abs(dy) < 46 ||
        Math.abs(dy) < 1.35 * Math.abs(t.clientX - origin.x)
      )
        return;
      if (dy > 0 ? origin.up : origin.down) go(step + Math.sign(dy));
    }
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", begin, { passive: true });
    el.addEventListener("touchend", end, { passive: true });
    el.addEventListener("touchcancel", cancel);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", begin);
      el.removeEventListener("touchend", end);
      el.removeEventListener("touchcancel", cancel);
    };
  }, [go, step]);
  const timed = step > 0 && step < 4;
  const duration = step === 1 ? 8500 : 7000;
  useEffect(() => {
    if (!timed || paused) return;
    let timer: number;
    function schedule() {
      clearTimeout(timer);
      if (!document.hidden)
        timer = window.setTimeout(() => go(step + 1), duration);
    }
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [step, go, timed, paused, duration]);
  const titles = [
    <>
      Yeni insanlar.
      <br />
      Yeni müzikler.
      <br />
      <em className="brush">Senin frekansın.</em>
    </>,
    <>
      Her gün <em className="brush">başka bir ses.</em>
    </>,
    <>
      İlk dinleyenlerden
      <br />
      <em className="brush">sen ol.</em>
    </>,
    <>
      Dün kulaklığında.
      <br />
      <em className="brush">Bugün düetinde.</em>
    </>,
    <>
      Şimdi sıra <em className="brush">sende.</em>
    </>,
  ];
  const copy = [
    "Bağımsız sanatçıları keşfet, müzik zevkini paylaşan insanlarla tanış.",
    "Günün plağını çevir. Her gün alıştığın türlerin dışından bir şarkıyla tanış.",
    "Henüz listelere girmemiş parçaları keşfet. Sevdiğin sanatçıların ilk dinleyicileri arasına katıl.",
    "Yeni sanatçılar keşfet. Sevdiğin bir sese nakaratta eşlik et, bir kayda gitar ekle ya da sahneyi paylaş.",
  ];
  return (
    <div ref={viewport} className={s.viewport}>
      <main className={s.stage} data-step={step} data-morph={fromVinyl}>
        <div className={s.paper} aria-hidden="true" />
        <header>
          <button className={s.logo} onClick={() => go(0)}>
            <i />
            resonance
          </button>
          <div>
            <Link className={s.skip} href={homeHref}>
              Keşfe geç ↗
            </Link>
            <button onClick={() => go(step === 4 ? 0 : 4)}>
              {step === 4 ? "Başa dön" : "Giriş yap ↗"}
            </button>
          </div>
        </header>
        {step === 0 && (
          <button
            className={s.play}
            aria-label="Plağı çevir"
            onClick={() => go(1)}
          />
        )}
        {step === 1 && <LightRoad fromVinyl={fromVinyl} />}
        <div className={s.plane} aria-hidden="true">
          <svg
            className={s.ink}
            viewBox="0 0 600 600"
            fill="none"
            aria-hidden="true"
          >
            <g
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M321 -8 Q550 0 601 237 Q629 381 528 501 M459 33 Q572 104 597 209 M573 449 Q510 581 358 603"
                strokeWidth="2.4"
              />
              <path
                d="M544 67 L549 102 L584 110 L551 117 L540 153 L537 118 L505 109 L538 105 Z M594 61 l-8 24 m-8 -16 24 8 M523 495 l36 31 m-33 4 29 -40"
                strokeWidth="4"
              />
              <path
                d="M493 495 C741 450 555 379 441 459 S530 530 612 457 C650 414 555 401 463 446"
                strokeWidth="2.5"
                transform="rotate(-8 530 470)"
              />
            </g>
          </svg>
          <div className={s.record}>
            <svg className={s.grooves} viewBox="0 0 100 100">
              {[26, 31, 36, 41, 46].map((r) => (
                <circle key={r} cx="50" cy="50" r={r} />
              ))}
            </svg>
            <div className={s.label}>
              <b>resonance</b>
              <i />
              <small>STEREO　33⅓ RPM</small>
            </div>
          </div>
        </div>
        {step === 2 && <ArtistWall />}
        {step === 3 && <Sessions onExplore={() => setPaused(true)} />}
        <section key={step} className={s.content}>
          <h1 tabIndex={-1} ref={heading}>
            {titles[step]}
          </h1>
          {step < 4 && <p>{copy[step]}</p>}
          {step === 4 ? (
            <DemoLogin homeHref={homeHref} />
          ) : step === 0 ? (
            <button className={s.primary} onClick={() => go(1)}>
              Yolculuğa başla <span>↓</span>
            </button>
          ) : null}
        </section>
        <footer>
          <button disabled={!step} onClick={() => go(step - 1)}>
            ← Geri
          </button>
          <nav aria-label="Tanıtım sahneleri">
            {timed && (
              <button
                className={s.pause}
                aria-label={
                  paused ? "Otomatik geçişi başlat" : "Otomatik geçişi duraklat"
                }
                onClick={() => setPaused(!paused)}
              >
                <span
                  className={paused ? s.resume : s.stop}
                  aria-hidden="true"
                />
              </button>
            )}
            {scenes.map((name, i) => (
              <button
                key={name + step + String(paused)}
                style={{ animationDuration: duration + "ms" }}
                className={
                  timed && !paused && step === i ? s.ticking : undefined
                }
                aria-label={name}
                aria-current={step === i ? "step" : undefined}
                onClick={() => go(i)}
              />
            ))}
          </nav>
          <small>0{step + 1} / 05</small>
        </footer>
      </main>
    </div>
  );
}
