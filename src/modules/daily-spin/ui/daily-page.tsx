"use client";

import { useEffect, useState } from "react";
import { Button } from "@/shared/ui/button";
import { Vinyl } from "@/shared/ui/vinyl";
import { useDailySpin } from "../hooks/use-daily-spin";
import { TodaysRecord } from "./todays-record";

const SPIN_MS = 1400;

export function DailyPage() {
  const { status, history, spin, skipToNextDay } = useDailySpin();
  const [isSpinning, setSpinning] = useState(false);
  const [hasStorageError, setStorageError] = useState(false);
  const earlier = history.filter((item) => status.kind !== "completed" || item.day !== status.discovery.day);

  // The record is already chosen; this only holds the reveal while the vinyl turns.
  useEffect(() => {
    if (!isSpinning) return;
    const timer = window.setTimeout(() => setSpinning(false), SPIN_MS);
    return () => window.clearTimeout(timer);
  }, [isSpinning]);

  const turn = () => {
    const isSaved = spin();
    setStorageError(!isSaved);
    setSpinning(isSaved);
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
      <div className="text-center">
        <h1 className="font-display text-3xl font-semibold">Günün Plağı</h1>
        <p className="mt-1 text-sm text-muted">
          Her gün, alışık olduğun türlerin dışından tek bir şarkı. Veriler örnektir.
        </p>
      </div>

      {status.kind === "loading" && <div aria-hidden="true" className="h-80 rounded-2xl bg-panel" />}

      {(status.kind === "ready" || isSpinning) && (
        <div className="flex flex-col items-center gap-4">
          <Vinyl className={`size-56 ${isSpinning ? "animate-record intent-state" : ""}`} />
          <Button variant="solid" disabled={isSpinning} onClick={turn}>
            {isSpinning ? "Plak dönüyor…" : "Çevir & Keşfet"}
          </Button>
        </div>
      )}

      {status.kind === "completed" && !isSpinning && <TodaysRecord discovery={status.discovery} />}

      {status.kind === "empty" && (
        <p className="rounded-xl bg-panel p-6 text-center">Sana yeni gelecek bir tür kalmadı.</p>
      )}

      {hasStorageError && <p className="text-center text-sm text-accent">Tarayıcı kaydı reddetti, plak saklanamadı.</p>}

      {status.kind === "completed" && !isSpinning && (
        <Button className="self-center" onClick={skipToNextDay}>
          Demo: yeni güne geç
        </Button>
      )}

      {earlier.length > 0 && !isSpinning && (
        <section>
          <h2 className="font-display text-xl font-semibold">Önceki plaklar</h2>
          <ul className="mt-2 divide-y divide-ink/15">
            {earlier.map((item) => (
              <li key={item.day} className="flex justify-between gap-3 py-2 text-sm">
                <span>
                  {item.song.title} · {item.artist.name}
                </span>
                <span className="shrink-0 text-muted tabular-nums">{item.day}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
