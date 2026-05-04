/**
 * Static audio asset map for narration clips.
 * Using require() so Metro bundles them — no HTTP server needed.
 */

const AUDIO_MAP: Record<string, Record<number, any>> = {
  'rules-1': {
    0: require('../assets/audio/rules-1_s0.wav'),
    1: require('../assets/audio/rules-1_s1.wav'),
    3: require('../assets/audio/rules-1_s3.wav'),
    5: require('../assets/audio/rules-1_s5.wav'),
  },
  'rules-2': {
    0: require('../assets/audio/rules-2_s0.wav'),
    1: require('../assets/audio/rules-2_s1.wav'),
    4: require('../assets/audio/rules-2_s4.wav'),
  },
  'rules-3': {
    0: require('../assets/audio/rules-3_s0.wav'),
    2: require('../assets/audio/rules-3_s2.wav'),
  },
  'operating-1': {
    0: require('../assets/audio/operating-1_s0.wav'),
    1: require('../assets/audio/operating-1_s1.wav'),
    3: require('../assets/audio/operating-1_s3.wav'),
    5: require('../assets/audio/operating-1_s5.wav'),
  },
  'operating-2': {
    0: require('../assets/audio/operating-2_s0.wav'),
    2: require('../assets/audio/operating-2_s2.wav'),
  },
  'waves-1': {
    0: require('../assets/audio/waves-1_s0.wav'),
    2: require('../assets/audio/waves-1_s2.wav'),
    3: require('../assets/audio/waves-1_s3.wav'),
  },
  'electrical-1': {
    0: require('../assets/audio/electrical-1_s0.wav'),
    2: require('../assets/audio/electrical-1_s2.wav'),
    4: require('../assets/audio/electrical-1_s4.wav'),
  },
  'setup-1': {
    0: require('../assets/audio/setup-1_s0.wav'),
    2: require('../assets/audio/setup-1_s2.wav'),
    4: require('../assets/audio/setup-1_s4.wav'),
  },
  'circuits-1': {
    0: require('../assets/audio/circuits-1_s0.wav'),
    2: require('../assets/audio/circuits-1_s2.wav'),
    4: require('../assets/audio/circuits-1_s4.wav'),
  },
  'antennas-1': {
    0: require('../assets/audio/antennas-1_s0.wav'),
    2: require('../assets/audio/antennas-1_s2.wav'),
    4: require('../assets/audio/antennas-1_s4.wav'),
  },
  'safety-1': {
    0: require('../assets/audio/safety-1_s0.wav'),
    2: require('../assets/audio/safety-1_s2.wav'),
    4: require('../assets/audio/safety-1_s4.wav'),
  },
  'emops-1': {
    0: require('../assets/audio/emops-1_s0.wav'),
    2: require('../assets/audio/emops-1_s2.wav'),
    4: require('../assets/audio/emops-1_s4.wav'),
    6: require('../assets/audio/emops-1_s6.wav'),
  },
  'electrical-2': {
    0: require('../assets/audio/electrical-2_s0.wav'),
    2: require('../assets/audio/electrical-2_s2.wav'),
    4: require('../assets/audio/electrical-2_s4.wav'),
  },
  'waves-2': {
    0: require('../assets/audio/waves-2_s0.wav'),
    2: require('../assets/audio/waves-2_s2.wav'),
    4: require('../assets/audio/waves-2_s4.wav'),
  },
  'antennas-2': {
    0: require('../assets/audio/antennas-2_s0.wav'),
    2: require('../assets/audio/antennas-2_s2.wav'),
    4: require('../assets/audio/antennas-2_s4.wav'),
  },
  'safety-2': {
    0: require('../assets/audio/safety-2_s0.wav'),
    2: require('../assets/audio/safety-2_s2.wav'),
    4: require('../assets/audio/safety-2_s4.wav'),
  },
  'setup-2': {
    0: require('../assets/audio/setup-2_s0.wav'),
    2: require('../assets/audio/setup-2_s2.wav'),
    3: require('../assets/audio/setup-2_s3.wav'),
  },
};

export function getAudioAsset(lessonId: string, slideIndex: number): any | null {
  return AUDIO_MAP[lessonId]?.[slideIndex] ?? null;
}
