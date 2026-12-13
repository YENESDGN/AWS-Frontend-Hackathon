"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Heart,
  Search,
  ArrowUpRight,
  Disc3,
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Check,
  Pause,
  Play,
} from "./icons";
import { artists, songs, toTrack, type Artist, type Song } from "@/modules/catalog";
import { useDailySpin } from "@/modules/daily-spin";
import { usePlayer } from "@/modules/player";
import { useLibrary } from "@/modules/profile";
import { CITIES, GENRES } from "@/shared/music/vocabulary";
import s from "./home.module.css";

const artistOf = (song: Song) => artists.find((a) => a.id === song.artistId)!;
const genre = (a: Artist) => GENRES.find((g) => g.id === a.genre)?.label;
const city = (a: Artist) => CITIES.find((c) => c.id === a.cityId)?.label;
const featured = [artists[2], artists[8], artists[12]];
const calls = [
  {
    artist: featured[0],
    role: "Bas gitar",
    title: "Garaj provası için basçı arıyoruz",
    body: "Cumartesi günü Çatı Katı’nı birlikte çalalım. İlk provaya kendi bas yürüyüşünü getir.",
  },
  {
    artist: featured[1],
    role: "Düet",
    title: "Pazartesi Yok’a ikinci bir ses",
    body: "Nakaratı beraber söyleyelim. Önce uzaktan bir prova, ardından akustik bir kayıt planlıyoruz.",
  },
  {
    artist: featured[2],
    role: "Davul",
    title: "Yeni kayıt için davulcu arıyoruz",
    body: "Yedinci Kat için ağır tempolu bir davul düzenlemesi yazıyoruz. Kendi yorumuna yer var.",
  },
];
const order = [14, 6, 10, 4, 0, 13, 11, 15, 8, 2, 1, 3, 5, 7, 9, 12];
const catalog = order.flatMap((i) =>
  songs.filter((song) => song.artistId === artists[i].id).reverse(),
);
const first = catalog.filter(
  (v, i) => catalog.findIndex((x) => x.artistId === v.artistId) === i,
);
function Cover({ song }: { song: Song }) {
  const i = first.findIndex((t) => t.artistId === song.artistId);
  return (
    <span className={s.cover} data-art={i % 8} aria-hidden="true">
      <i />
      <b>{song.title}</b>
      <small>R / {String(i + 1).padStart(2, "0")}</small>
    </span>
  );
}
export function HomePage() {
  const [isLibrary, setLibrary] = useState(false),
    [query, setQuery] = useState(""),
    [slide, setSlide] = useState(0),
    [all, setAll] = useState(false);
  const [artist, setArtist] = useState<Artist | null>(null),
    [call, setCall] = useState<number | null>(null);
  const [joined, setJoined] = useState<number[]>([]),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  const lib = useLibrary(),
    daily = useDailySpin(),
    player = usePlayer();
  const feature = featured[slide];
  const discovery =
    daily.status.kind === "completed" && !busy ? daily.status.discovery : null;
  const canSpin = daily.status.kind === "ready" && daily.status.canSurprise;
  const term = query.trim().toLocaleLowerCase("tr");
  const results = catalog.filter((song) =>
    [
      song.title,
      artistOf(song).name,
      genre(artistOf(song)),
      city(artistOf(song)),
    ]
      .join(" ")
      .toLocaleLowerCase("tr")
      .includes(term),
  );
  const shown = term
    ? results
    : isLibrary
      ? catalog.filter((t) => lib.savedSongIds.includes(t.id))
      : all
        ? first
        : first.slice(0, 5);
  function showLibrary(next: boolean) {
    setLibrary(next);
    setQuery("");
    setAll(false);
  }
  function open(a: Artist, n: number | null = null) {
    setArtist(a);
    setCall(n);
    modal.current?.showModal();
  }
  function save(ok: boolean) {
    setError(ok ? "" : "Tarayıcı kaydetmeye izin vermedi.");
  }
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(
      () => setBusy(false),
      matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 1250,
    );
    return () => clearTimeout(timer);
  }, [busy]);
  function spin() {
    if (discovery) {
      open(discovery.artist);
      return;
    }
    if (daily.spin()) {
      setBusy(true);
      setError("");
    } else setError("Plak kaydedilemedi. Tarayıcı depolama iznini kontrol et.");
  }
  function like(song: Song) {
    const saved = lib.savedSongIds.includes(song.id);
    return (
      <button
        className={s.heart}
        aria-label={song.title + " kaydet"}
        aria-pressed={saved}
        onClick={() => save(lib.toggleSaved(song.id))}
      >
        <Heart size={19} fill={saved ? "currentColor" : "none"} />
      </button>
    );
  }
  function listen(song: Song) {
    const track = toTrack(song, artistOf(song));
    if (!track) return null;
    const isPlaying = player.playback.track?.id === track.id && player.playback.status === "playing";
    return (
      <button
        className={s.play}
        aria-label={song.title + (isPlaying ? " duraklat" : " dinle")}
        onClick={() => player.play(track)}
      >
        {isPlaying ? <Pause size={17} /> : <Play size={17} fill="currentColor" />}
      </button>
    );
  }
  const follow = artist && lib.followedArtistIds.includes(artist.id);
  return (
    <div className={s.home}>
      <div className={s.wipe} aria-hidden="true" />
      <div className={s.wrap}>
        <div className={s.tools}>
          <label className={s.search}>
            <Search size={18} />
            <input
              type="search"
              value={query}
              placeholder="Şarkı, sanatçı, tür veya şehir ara"
              aria-label="Müzik ara"
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <button className={s.library} aria-pressed={isLibrary} onClick={() => showLibrary(!isLibrary)}>
            <Heart size={18} fill={isLibrary ? "currentColor" : "none"} />
            Kitaplığım
          </button>
        </div>
        {!isLibrary && !term && (
          <>
            <div className={s.top}>
              <section className={s.feature} data-band={slide}>
                <div className={s.tag}>✷　VİTRİNDE</div>
                <div key={slide} className={s.bio}>
                  <h1>{feature.name}</h1>
                  <p>
                    {genre(feature)}　/　{city(feature)}　/　
                    {feature.monthlyListeners.toLocaleString("tr-TR")} aylık
                    dinleyici
                  </p>
                  <button className={s.cta} onClick={() => open(feature)}>
                    Sanatçıyı keşfet <ArrowUpRight size={19} />
                  </button>
                </div>
                <div className={s.arrows}>
                  <button
                    aria-label="Önceki sanatçı"
                    onClick={() => setSlide((slide + 2) % 3)}
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    aria-label="Sonraki sanatçı"
                    onClick={() => setSlide((slide + 1) % 3)}
                  >
                    <ChevronRight />
                  </button>
                </div>
              </section>
              <section className={s.spin} aria-live="polite">
                <h2>Günün plağı</h2>
                <button
                  className={s.disc}
                  data-busy={busy}
                  aria-label={discovery ? "Bugünkü sanatçı" : "Plağı döndür"}
                  onClick={spin}
                  disabled={
                    busy || (!discovery && !canSpin)
                  }
                >
                  <i>resonance</i>
                </button>
                <strong>
                  {discovery
                    ? discovery.song.title
                    : busy
                      ? "Çevriliyor…"
                      : "Bugün ne çıkacak?"}
                </strong>
                {discovery ? (
                  <button
                    className={s.result}
                    onClick={() => open(discovery.artist)}
                  >
                    {discovery.artist.name} ↗
                  </button>
                ) : (
                  <button
                    className={s.turn}
                    onClick={spin}
                    disabled={busy || !canSpin}
                  >
                    <Disc3 size={17} />
                    Plağı çevir
                  </button>
                )}
                <Link className={s.pick} href="/gunun-plagi">
                  {discovery ? "Plağı dinle" : "Türü sen seç"}
                </Link>
              </section>
            </div>
          </>
        )}
        {error && <p role="alert">{error}</p>}
        <section aria-label="Şarkılar">
            <div className={s.row}>
              <h2>
                {term
                  ? "Arama sonuçları"
                  : isLibrary
                    ? "Kaydedilenler"
                    : "Radarın altında"}
              </h2>
              {!term && !isLibrary && (
                <button onClick={() => setAll(!all)}>
                  {all ? "Daha az" : "Tümünü gör"} <ArrowUpRight size={16} />
                </button>
              )}
            </div>
            {!shown.length && (
              <p>
                {term
                  ? "Sonuç yok. Başka bir şarkı veya sanatçı ara."
                  : "Şarkıların yanındaki kalbe dokunarak ilk parçanı kaydet."}
              </p>
            )}
            <div className={s.grid}>
              {shown.map((song) => (
                <article key={song.id}>
                  <button
                    className={s.track}
                    onClick={() => open(artistOf(song))}
                  >
                    <Cover song={song} />
                    <strong>{song.title}</strong>
                    <span>{artistOf(song).name}</span>
                  </button>
                  {listen(song)}
                  {like(song)}
                </article>
              ))}
            </div>
            {isLibrary && !term && (
              <>
                <div className={s.row}>
                  <h2>Takip ettiklerin</h2>
                </div>
                {!lib.followedArtistIds.length && (
                  <p>Takip ettiğin sanatçılar burada görünecek.</p>
                )}
                {artists
                  .filter((a) => lib.followedArtistIds.includes(a.id))
                  .map((a) => (
                    <button
                      className={s.list}
                      key={a.id}
                      onClick={() => open(a)}
                    >
                      {a.name}
                      <ArrowUpRight />
                    </button>
                  ))}
              </>
            )}
        </section>
        {!term && !isLibrary && (
          <>
            <div className={s.row}>
              <h2>Açık çağrılar</h2>
              <Link href="/grup-bul">
                Bütün ilanlar <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className={s.calls}>
              {calls.map((c, i) => (
                <button key={c.role} onClick={() => open(c.artist, i)}>
                  <span>{joined.includes(i) ? "✓ İlgileniyorum" : c.role}</span>
                  <strong>{c.title}</strong>
                  {c.artist.name} · {city(c.artist)}
                  <ArrowUpRight size={19} />
                </button>
              ))}
            </div>
          </>
        )}
        <footer>Demo · Sanatçılar, parçalar ve ilanlar kurgusaldır.</footer>
      </div>
      <dialog ref={modal} aria-label="Sanatçı ayrıntıları" className={s.modal}>
        {artist && (
          <section>
            <button
              aria-label="Kapat"
              className={s.close}
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
            <small>
              {genre(artist)}　/　{city(artist)}
            </small>
            <h2>{artist.name}</h2>
            <p>{artist.bio}</p>
            {call !== null ? (
              <>
                <h3>{calls[call].title}</h3>
                <p>{calls[call].body}</p>
                <button
                  className={s.cta}
                  onClick={() =>
                    setJoined(
                      joined.includes(call)
                        ? joined.filter((i) => i !== call)
                        : [...joined, call],
                    )
                  }
                >
                  {joined.includes(call) ? "✓ İlgileniyorum" : "İlgileniyorum"}
                </button>
                <p>Demo · Seçim bu oturumda kalır, mesaj gönderilmez.</p>
              </>
            ) : (
              <>
                <button
                  className={s.cta}
                  aria-pressed={!!follow}
                  onClick={() => save(lib.toggleFollowed(artist.id))}
                >
                  {follow ? <Check size={18} /> : <Plus size={18} />}
                  {follow ? "Takip ediliyor" : "Takip et"}
                </button>
                {songs
                  .filter((t) => t.artistId === artist.id)
                  .map((song) => (
                    <div className={s.list} key={song.id}>
                      {listen(song)}
                      {song.title}
                      {like(song)}
                    </div>
                  ))}
              </>
            )}
            {error && <p role="alert">{error}</p>}
          </section>
        )}
      </dialog>
    </div>
  );
}
