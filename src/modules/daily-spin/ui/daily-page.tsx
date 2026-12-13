"use client";

import { PageTitle } from "@/shared/ui/page-title";
import { useDailySpin } from "../hooks/use-daily-spin";
import { DailyRecord } from "./daily-record";

export function DailyPage() {
  const { status, history } = useDailySpin();
  const earlier = history.filter((item) => status.kind !== "completed" || item.day !== status.discovery.day);

  return (
    <div className="flex flex-col gap-8">
      <PageTitle title="Günün Plağı" note="bugün ne çıkacak?">
        Her gün tek bir şarkı, en çok dinlenen yerinden. Veriler örnektir.
      </PageTitle>

      <DailyRecord />

      {earlier.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-bold">Önceki plaklar</h2>
          <ul className="mt-2 divide-y-2 divide-dashed divide-ink/25">
            {earlier.map((item) => (
              <li key={item.day} className="flex justify-between gap-3 py-3">
                <span>
                  {item.song.title} · {item.artist.name}
                </span>
                <span className="shrink-0 font-mono text-sm font-bold text-muted tabular-nums">{item.day}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
