import type { Listing } from "./listings";

// Fictional sample bands. Scores are never stored here, they are always calculated.
export const listings: readonly Listing[] = [
  { id: "harput-sinyali", band: "Harput Sinyali", about: "Haftada iki gün prova, ilk konser baharda.", genre: "rock", cityId: "elazig", experience: "intermediate", goals: ["band", "jam"], members: [{ name: "Elif", instrument: "vocals" }, { name: "Kaan", instrument: "drums" }], openPositions: ["guitar", "bass"] },
  { id: "gec-kalan-tren", band: "Geç Kalan Tren", about: "Şarkılar hazır, solist bekliyoruz.", genre: "indie", cityId: "eskisehir", experience: "beginner", goals: ["band", "record"], members: [{ name: "Deniz", instrument: "keys" }, { name: "Umut", instrument: "guitar" }], openPositions: ["vocals", "drums"] },
  { id: "bodrum-kat", band: "Bodrum Kat Orkestrası", about: "Uzun doğaçlamalar, kısa molalar.", genre: "jazz", cityId: "ankara", experience: "advanced", goals: ["jam", "record"], members: [{ name: "Ayşe", instrument: "bass" }, { name: "Tolga", instrument: "drums" }], openPositions: ["saxophone", "keys"] },
  { id: "kirik-pena", band: "Kırık Pena", about: "Gürültülü, samimi, biraz acemi.", genre: "metal", cityId: "malatya", experience: "beginner", goals: ["band", "concerts"], members: [{ name: "Sude", instrument: "drums" }, { name: "Emir", instrument: "bass" }], openPositions: ["guitar", "vocals"] },
  { id: "devre-bahcesi", band: "Devre Bahçesi", about: "Canlı elektronik set kuruyoruz.", genre: "electronic", cityId: "istanbul", experience: "intermediate", goals: ["record", "concerts"], members: [{ name: "Ada", instrument: "synth" }], openPositions: ["vocals", "drums"] },
  { id: "iki-telli", band: "İki Telli", about: "Bağlamayla alternatif rock.", genre: "rock", cityId: "diyarbakir", experience: "intermediate", goals: ["jam", "record"], members: [{ name: "Ferhat", instrument: "baglama" }, { name: "Nazlı", instrument: "vocals" }], openPositions: ["drums", "guitar"] },
  { id: "sessiz-yaylar", band: "Sessiz Yaylar", about: "Indie şarkılara yaylı düzenlemeler.", genre: "indie", cityId: "istanbul", experience: "advanced", goals: ["record", "concerts"], members: [{ name: "Ceren", instrument: "violin" }, { name: "Onur", instrument: "vocals" }], openPositions: ["guitar", "bass"] },
  { id: "liman-kafilesi", band: "Liman Kafilesi", about: "Canlı davulla rap.", genre: "rap", cityId: "trabzon", experience: "beginner", goals: ["jam", "concerts"], members: [{ name: "Yiğit", instrument: "vocals" }], openPositions: ["drums", "keys"] },
];
