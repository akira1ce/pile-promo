export type SfxName = "key" | "pop" | "whoosh" | "slam" | "rise";

export function createSfx() {
  let ctx: AudioContext | null = null;
  let enabled = false;

  const ensure = () => {
    if (!ctx) ctx = new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  };

  const env = (c: AudioContext, t: number, attack: number, decay: number, peak: number) => {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    g.connect(c.destination);
    return g;
  };

  const tone = (
    c: AudioContext,
    t: number,
    f0: number,
    f1: number,
    dur: number,
    peak: number,
    type: OscillatorType = "sine"
  ) => {
    const o = c.createOscillator();
    const g = env(c, t, 0.004, dur, peak);
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    o.connect(g);
    o.start(t);
    o.stop(t + dur + 0.05);
  };

  const burst = (
    c: AudioContext,
    t: number,
    dur: number,
    peak: number,
    type: BiquadFilterType,
    f0: number,
    f1: number
  ) => {
    const buffer = c.createBuffer(1, Math.ceil(c.sampleRate * (dur + 0.05)), c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buffer;
    const filter = c.createBiquadFilter();
    filter.type = type;
    filter.Q.value = 0.9;
    filter.frequency.setValueAtTime(f0, t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = env(c, t, 0.006, dur, peak);
    src.connect(filter);
    filter.connect(g);
    src.start(t);
    src.stop(t + dur + 0.05);
  };

  const play = (name: SfxName) => {
    if (!enabled) return;
    const c = ensure();
    const t = c.currentTime;
    switch (name) {
      case "key":
        tone(c, t, 270, 170, 0.06, 0.22, "triangle");
        burst(c, t, 0.05, 0.16, "highpass", 1900, 800);
        break;
      case "pop":
        tone(c, t, 420, 900, 0.09, 0.16);
        break;
      case "whoosh":
        burst(c, t, 0.35, 0.12, "bandpass", 500, 2400);
        break;
      case "slam":
        tone(c, t, 120, 46, 0.34, 0.42);
        burst(c, t, 0.2, 0.2, "lowpass", 900, 160);
        break;
      case "rise":
        tone(c, t, 320, 1200, 0.24, 0.1);
        break;
    }
  };

  return {
    play,
    setEnabled: (value: boolean) => {
      enabled = value;
      if (value) ensure();
    },
  };
}
