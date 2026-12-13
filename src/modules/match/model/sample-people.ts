import type { MusicProfile } from "@/modules/profile";

export type Person = MusicProfile & Readonly<{ id: string; name: string; bio: string }>;

// Fictional sample people. Scores are never stored here, they are always calculated.
export const people: readonly Person[] = [
  { id: "arda", name: "Arda K.", bio: "Davulu apartmanda çalamıyor, stüdyo arıyor.", role: "musician", genres: ["rock", "metal"], cityId: "elazig", goals: ["band", "jam"], instruments: ["drums"], seeking: ["guitar", "bass"] },
  { id: "selin", name: "Selin T.", bio: "Söz yazıyor, melodi bekliyor.", role: "both", genres: ["indie", "rock"], cityId: "istanbul", goals: ["band", "record"], instruments: ["vocals"], seeking: ["guitar"] },
  { id: "mert", name: "Mert A.", bio: "Kontrbastan bas gitara geçti.", role: "musician", genres: ["jazz", "experimental"], cityId: "ankara", goals: ["jam", "record"], instruments: ["bass"], seeking: ["saxophone", "keys"] },
  { id: "zeynep", name: "Zeynep D.", bio: "Her hafta bir yeni albüm dinliyor.", role: "listener", genres: ["indie", "electronic"], cityId: "izmir", goals: ["discover", "concerts"], instruments: [], seeking: [] },
  { id: "baran", name: "Baran Ç.", bio: "Bağlamayı pedala bağladı.", role: "musician", genres: ["experimental", "rock"], cityId: "diyarbakir", goals: ["jam", "record"], instruments: ["baglama", "guitar"], seeking: ["synth", "drums"] },
  { id: "ece", name: "Ece Y.", bio: "Yaylı dörtlüsünden kaçıp sahneye çıktı.", role: "musician", genres: ["classical", "indie"], cityId: "eskisehir", goals: ["band", "record"], instruments: ["violin"], seeking: ["vocals", "guitar"] },
  { id: "can", name: "Can B.", bio: "Synth topluyor, bazen de çalıyor.", role: "both", genres: ["electronic", "experimental"], cityId: "istanbul", goals: ["jam", "discover"], instruments: ["synth", "keys"], seeking: ["vocals"] },
  { id: "hazal", name: "Hazal P.", bio: "Konser biletlerini saklıyor.", role: "listener", genres: ["metal", "rock"], cityId: "malatya", goals: ["concerts", "discover"], instruments: [], seeking: [] },
  { id: "ozan", name: "Ozan G.", bio: "Yazdığı dizeleri beat'e oturtuyor.", role: "both", genres: ["rap", "jazz"], cityId: "trabzon", goals: ["record", "jam"], instruments: ["vocals"], seeking: ["keys", "drums"] },
  { id: "defne", name: "Defne S.", bio: "Saksofonu geceleri daha iyi çalıyor.", role: "musician", genres: ["jazz", "classical"], cityId: "bursa", goals: ["band", "jam"], instruments: ["saxophone"], seeking: ["bass", "drums"] },
];
