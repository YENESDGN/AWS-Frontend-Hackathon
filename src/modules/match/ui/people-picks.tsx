"use client";

import { Check, UserPlus } from "lucide-react";
import { useState } from "react";
import { useProfile } from "@/modules/profile";
import { CITIES, GENRES, INSTRUMENTS, labelOf } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { useMatches } from "../hooks/use-matches";
import type { Person } from "../model/sample-people";

const playsOf = ({ instruments }: Person) =>
  instruments.length > 0 ? instruments.map(labelOf(INSTRUMENTS)).join(", ") : "Dinleyici";

/** The people closest to the visitor's frequency, each with a calculated score. */
export function PeoplePicks({ count }: Readonly<{ count: number }>) {
  const { matches, requestedIds, toggleRequest, isReady } = useMatches();
  const { startDemo } = useProfile();
  const [hasError, setError] = useState(false);

  if (isReady && !matches) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p>Uyum yüzdesini görmek için bir profil gerekiyor.</p>
        <Button variant="solid" onClick={startDemo}>
          Demo profille dene
        </Button>
      </div>
    );
  }

  return (
    <>
      <ul className="flex flex-col divide-y-2 divide-dashed divide-ground/25">
        {matches?.slice(0, count).map(({ person, result }) => {
          const isRequested = requestedIds.includes(person.id);
          return (
            <li key={person.id} className="flex items-center gap-3 py-3">
              <p className="w-14 shrink-0 -rotate-3 bg-ember py-1 text-center font-display text-lg leading-tight font-bold tabular-nums">
                <span className="sr-only">Uyum </span>%{result.percent}
              </p>
              <p className="min-w-0 flex-1 leading-tight">
                <span className="block font-display text-lg font-bold">{person.name}</span>
                <span className="text-sm">
                  {playsOf(person)} · {labelOf(CITIES)(person.cityId)}
                  {result.sharedGenres.length > 0 && ` · ortak: ${result.sharedGenres.map(labelOf(GENRES)).join(", ")}`}
                </span>
              </p>
              <Button
                variant="ink"
                aria-pressed={isRequested}
                aria-label={`${person.name}: ${isRequested ? "Bağlantı isteğini geri al" : "Bağlan"}`}
                onClick={() => setError(!toggleRequest(person.id))}
              >
                {isRequested ? <Check size={16} /> : <UserPlus size={16} />}
                {isRequested ? "İstendi" : "Bağlan"}
              </Button>
            </li>
          );
        })}
      </ul>
      {hasError && (
        <p role="alert" className="text-sm font-semibold text-rust">
          Tarayıcı kaydı reddetti, isteğin saklanamadı.
        </p>
      )}
    </>
  );
}
