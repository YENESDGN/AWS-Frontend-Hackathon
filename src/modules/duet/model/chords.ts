const ROOTS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

/** MIDI notes of a major ("C") or minor ("Am") triad, around the middle of the keyboard. */
export const chordNotes = (name: string): readonly number[] => {
  const isMinor = name.endsWith("m");
  const root = ROOTS.indexOf(isMinor ? name.slice(0, -1) : name);
  if (root < 0) throw new Error(`Unknown chord: ${name}`);
  return [0, isMinor ? 3 : 4, 7].map((step) => 48 + root + step);
};
