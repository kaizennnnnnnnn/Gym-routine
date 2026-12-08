export type SoundCue = 'click' | 'set' | 'workout' | 'rest';

type Note = {
  at: number;
  frequency: number;
  duration: number;
  endFrequency?: number;
};

const cues: Record<SoundCue, { volume: number; notes: Note[] }> = {
  click: {
    volume: 0.045,
    notes: [{ at: 0, frequency: 680, endFrequency: 370, duration: 0.055 }],
  },
  set: {
    volume: 0.075,
    notes: [
      { at: 0, frequency: 587, duration: 0.11 },
      { at: 0.07, frequency: 784, duration: 0.15 },
    ],
  },
  workout: {
    volume: 0.085,
    notes: [
      { at: 0, frequency: 523, duration: 0.14 },
      { at: 0.08, frequency: 659, duration: 0.14 },
      { at: 0.16, frequency: 784, duration: 0.15 },
      { at: 0.25, frequency: 1047, duration: 0.22 },
    ],
  },
  rest: {
    volume: 0.11,
    notes: [
      { at: 0, frequency: 784, duration: 0.18 },
      { at: 0.15, frequency: 1047, duration: 0.24 },
      { at: 0.34, frequency: 784, duration: 0.28 },
    ],
  },
};

let audioContext: AudioContext | undefined;

function scheduleCue(context: AudioContext, cue: SoundCue) {
  const { volume, notes } = cues[cue];
  const start = context.currentTime + 0.015;

  for (const note of notes) {
    const at = start + note.at;
    const end = at + note.duration;
    const tone = context.createOscillator();
    const envelope = context.createGain();
    tone.type = cue === 'click' ? 'triangle' : 'sine';
    tone.frequency.setValueAtTime(note.frequency, at);
    if (note.endFrequency) tone.frequency.exponentialRampToValueAtTime(note.endFrequency, end);
    envelope.gain.setValueAtTime(0.0001, at);
    envelope.gain.linearRampToValueAtTime(volume, at + 0.008);
    envelope.gain.exponentialRampToValueAtTime(0.0001, end);
    tone.connect(envelope).connect(context.destination);
    tone.onended = () => {
      tone.disconnect();
      envelope.disconnect();
    };
    tone.start(at);
    tone.stop(end);
  }
}

export function playWorkoutSound(cue: SoundCue) {
  // The rest cue is automatic, so it can only use audio already unlocked by a tap.
  if (cue === 'rest' && audioContext?.state !== 'running') return;

  try {
    const context = audioContext ??= new AudioContext();
    if (context.state === 'running') {
      scheduleCue(context, cue);
    } else {
      void context.resume().then(() => {
        if (audioContext === context && context.state === 'running') scheduleCue(context, cue);
      }).catch(() => {});
    }
  } catch {
    // Keep controls usable on browsers that cannot start audio.
  }
}

export function stopWorkoutSounds() {
  const context = audioContext;
  audioContext = undefined;
  if (context) void context.close().catch(() => {});
}
