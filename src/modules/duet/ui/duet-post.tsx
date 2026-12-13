import { GENRES, INSTRUMENTS, labelOf } from "@/shared/music/vocabulary";
import { ButtonLink } from "@/shared/ui/button";
import type { Duet } from "../model/duets";
import { parts } from "../model/parts";

/** A call for a second voice: the first line of each part, as the two people will read it. */
export function DuetPost({ duet, href }: Readonly<{ duet: Duet; href: string }>) {
  return (
    <li>
      <article className="relative isolate flex flex-col gap-4 overflow-hidden rounded-[3px] bg-ember p-4 text-ground md:p-6">
        <div aria-hidden="true" className="halftone absolute inset-0 -z-10 opacity-25 [mask-image:linear-gradient(115deg,black,transparent_60%)]" />
        <div>
          <h3 className="font-display text-3xl leading-tight font-bold tracking-tight">{duet.title}, iki kişilik</h3>
          <p className="mt-1 font-mono text-sm font-bold">
            {labelOf(GENRES)(duet.genre)} / {duet.bpm} BPM
          </p>
        </div>
        <ul className="grid gap-3 md:grid-cols-2">
          {duet.roles.map((instrument, index) => (
            <li key={instrument} className={`bg-paper p-3 ${index ? "rotate-1" : "-rotate-1"}`}>
              <p className="font-mono text-sm font-bold">{labelOf(INSTRUMENTS)(instrument)}</p>
              <p className="font-hand text-2xl leading-tight font-bold">{parts[duet.id][instrument]?.[0].text}</p>
            </li>
          ))}
        </ul>
        <ButtonLink href={href} variant="solid" className="self-start">
          Düeti aç
        </ButtonLink>
      </article>
    </li>
  );
}
