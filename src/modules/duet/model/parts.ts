// The partition, kept apart from the backtrack data: who plays or sings what, and when.
import type { InstrumentId } from "@/shared/music/vocabulary";

export type Cue = Readonly<{
  /** First bar, counted from 0. */
  bar: number;
  bars: number;
  /** A lyric line for vocals, a playing instruction for instruments. */
  text: string;
}>;

export type Parts = Readonly<Partial<Record<InstrumentId, readonly Cue[]>>>;

// Lyrics are written for this demo.
export const parts: Readonly<Record<string, Parts>> = {
  "gece-otobusu": {
    guitar: [
      { bar: 0, bars: 4, text: "Giriş: akorları tek tek tellerle çal" },
      { bar: 8, bars: 4, text: "Nakarat: her vuruşta bir tıngırtı" },
      { bar: 12, bars: 4, text: "Kapanış: akorları uzat" },
    ],
    vocals: [
      { bar: 4, bars: 2, text: "Cam buğulu, yol uzun" },
      { bar: 6, bars: 2, text: "Kimse sormaz nereye" },
      { bar: 8, bars: 2, text: "Gece otobüsü, al beni" },
      { bar: 10, bars: 2, text: "Bir şarkılık mesafeye" },
      { bar: 14, bars: 2, text: "Sabaha az kaldı" },
    ],
  },
  "mavi-saat": {
    saxophone: [
      { bar: 0, bars: 4, text: "Giriş: akor seslerinde ağır bir ezgi" },
      { bar: 8, bars: 4, text: "Vokale cevap ver, boşlukları doldur" },
    ],
    vocals: [
      { bar: 4, bars: 2, text: "Gün ile gece arası" },
      { bar: 6, bars: 2, text: "Her şey biraz mavi" },
      { bar: 10, bars: 2, text: "Kal, henüz karanlık değil" },
    ],
  },
  "garaj-kapisi": {
    guitar: [
      { bar: 0, bars: 4, text: "Giriş riffi: güç akorları" },
      { bar: 4, bars: 4, text: "Avuçla sustur, sekizlik vur" },
      { bar: 8, bars: 8, text: "Sustur kalksın, tam güç" },
    ],
    vocals: [
      { bar: 4, bars: 2, text: "Kapı yarım açık kaldı" },
      { bar: 6, bars: 2, text: "İçeride ses büyüyor" },
      { bar: 8, bars: 2, text: "Duysun bütün sokak" },
      { bar: 10, bars: 2, text: "Biz buradan başlıyoruz" },
      { bar: 14, bars: 2, text: "Başlıyoruz!" },
    ],
  },
};
