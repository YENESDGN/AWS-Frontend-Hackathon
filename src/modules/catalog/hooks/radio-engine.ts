import { noteFrequency, type Tune } from "../model/radio-tunes";

type Deck = Readonly<{ context: AudioContext; hiss: GainNode; tone: BiquadFilterNode }>;

/** One second of looped white noise through a band-pass filter: the sound between stations. */
const createDeck = (): Deck => {
  const context = new AudioContext();
  const buffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
  buffer.getChannelData(0).set(Array.from({ length: context.sampleRate }, () => Math.random() * 2 - 1));
  const source = new AudioBufferSourceNode(context, { buffer, loop: true });
  const tone = new BiquadFilterNode(context, { type: "bandpass", frequency: 1800, Q: 0.8 });
  const hiss = new GainNode(context, { gain: 0 });
  source.connect(tone).connect(hiss).connect(context.destination);
  source.start();
  return { context, hiss, tone };
};

const playNote = (
  output: AudioNode,
  { type, midi, at, length, volume }: { type: OscillatorType; midi: number; at: number; length: number; volume: number },
) => {
  const { context } = output;
  const oscillator = new OscillatorNode(context, { type, frequency: noteFrequency(midi) });
  const envelope = new GainNode(context, { gain: 0 });
  envelope.gain.setValueAtTime(0, at);
  envelope.gain.linearRampToValueAtTime(volume, at + 0.02);
  envelope.gain.exponentialRampToValueAtTime(0.001, at + length);
  oscillator.connect(envelope).connect(output);
  oscillator.start(at);
  oscillator.stop(at + length);
};

/**
 * Web Audio side of the radio. Call it only from user events: browsers keep audio
 * silent until the visitor touches the page.
 */
export const createRadio = () => {
  let deck: Deck | undefined;
  let music: GainNode | undefined;

  const open = (): Deck => {
    deck ??= createDeck();
    void deck.context.resume();
    return deck;
  };

  const stopTune = () => {
    if (music) music.gain.setTargetAtTime(0, music.context.currentTime, 0.02);
    music = undefined;
  };

  /** `level` 0 is silent, 1 is halfway between two stations. */
  const setStatic = (level: number, position = 0) => {
    const { context, hiss, tone } = open();
    hiss.gain.cancelScheduledValues(context.currentTime);
    hiss.gain.setTargetAtTime(level * 0.12, context.currentTime, 0.03);
    tone.frequency.setTargetAtTime(900 + position * 350, context.currentTime, 0.03);
  };

  /** A short burst of static, then the station's jingle. Returns its length in seconds. */
  const playStation = ({ wave, step, lead, bass }: Tune): number => {
    const { context, hiss } = open();
    const now = context.currentTime;
    stopTune();
    music = new GainNode(context);
    music.connect(context.destination);

    hiss.gain.cancelScheduledValues(now);
    hiss.gain.setValueAtTime(0.09, now);
    hiss.gain.linearRampToValueAtTime(0, now + 0.35);

    const start = now + 0.25;
    for (const [index, midi] of lead.entries()) {
      if (midi !== null) {
        playNote(music, { type: wave, midi, at: start + index * step, length: step * 1.6, volume: 0.07 });
      }
    }
    for (const [index, midi] of bass.entries()) {
      playNote(music, { type: "triangle", midi, at: start + index * step * 4, length: step * 4, volume: 0.14 });
    }
    return start - now + lead.length * step;
  };

  const dispose = () => {
    void deck?.context.close();
    deck = undefined;
    music = undefined;
  };

  return {
    setStatic,
    playStation,
    silence: () => {
      stopTune();
      if (deck) setStatic(0);
    },
    dispose,
  };
};
