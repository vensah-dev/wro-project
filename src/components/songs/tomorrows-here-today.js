import audioSrc from '../../assets/music/tomorrows-here-today.mp3';
import { scoreRange } from '../geometry';
import { CONFIG } from '../config';

// NOTE: getMoveById and CRITERION_TO_LIMB are generic (not tied to any one
// song) and already live in the Baby Shark song file / a shared module.
// No need to redefine them here — Learn/Compete should keep importing
// those from wherever they're already exported and just pass this file's
// `moves` array in.

export const DANCE_MOVES = [
  {
    id: 'salute',
    label: 'Salute 🫡 (stand tall, salute)',
    ranges: {
      leftElbow: [155, 180],
      rightElbow: [30, 75],
      leftShoulder: [0, 20],
      rightShoulder: [70, 110],
    },
    hints: {
      leftElbow: { low: 'Keep your left arm straight down by your side', high: 'Relax your left arm slightly' },
      rightElbow: { low: 'Bend your right elbow more for the salute', high: 'Straighten your right elbow a touch' },
      leftShoulder: { low: 'Lower your left arm down by your side', high: 'Your left arm is lifting too much — keep it down' },
      rightShoulder: { low: 'Raise your right arm up toward your forehead', high: 'Lower your right arm slightly' },
    },
    target: {
      leftShoulder: { x: 0.42, y: 0.32 }, rightShoulder: { x: 0.58, y: 0.32 },
      leftElbow: { x: 0.42, y: 0.50 }, rightElbow: { x: 0.64, y: 0.30 },
      leftWrist: { x: 0.42, y: 0.66 }, rightWrist: { x: 0.56, y: 0.20 },
      leftHip: { x: 0.44, y: 0.62 }, rightHip: { x: 0.56, y: 0.62 },
      leftKnee: { x: 0.44, y: 0.80 }, rightKnee: { x: 0.56, y: 0.80 },
      leftAnkle: { x: 0.44, y: 0.96 }, rightAnkle: { x: 0.56, y: 0.96 },
      leftHeel: { x: 0.42, y: 0.98 }, rightHeel: { x: 0.58, y: 0.98 },
      leftFootIndex: { x: 0.46, y: 1.00 }, rightFootIndex: { x: 0.54, y: 1.00 },
    },
  },
  {
    id: 'wave',
    label: 'Wave the Flag 🎉 (both arms overhead)',
    ranges: {
      leftElbow: [90, 140], rightElbow: [90, 140],
      leftShoulder: [150, 180], rightShoulder: [150, 180],
      wristGap: [1.5, 4.0],
    },
    hints: {
      leftElbow: { low: 'Bend your left elbow a bit more', high: 'Straighten your left elbow slightly' },
      rightElbow: { low: 'Bend your right elbow a bit more', high: 'Straighten your right elbow slightly' },
      leftShoulder: { low: 'Reach your left arm further overhead', high: 'Bring your left arm down a touch' },
      rightShoulder: { low: 'Reach your right arm further overhead', high: 'Bring your right arm down a touch' },
      wristGap: { low: 'Spread your hands wider apart overhead', high: 'Bring your hands in a little' },
    },
    target: {
      leftShoulder: { x: 0.42, y: 0.32 }, rightShoulder: { x: 0.58, y: 0.32 },
      leftElbow: { x: 0.30, y: 0.14 }, rightElbow: { x: 0.70, y: 0.14 },
      leftWrist: { x: 0.20, y: 0.04 }, rightWrist: { x: 0.80, y: 0.04 },
      leftHip: { x: 0.44, y: 0.62 }, rightHip: { x: 0.56, y: 0.62 },
      leftKnee: { x: 0.44, y: 0.80 }, rightKnee: { x: 0.56, y: 0.80 },
      leftAnkle: { x: 0.44, y: 0.96 }, rightAnkle: { x: 0.56, y: 0.96 },
      leftHeel: { x: 0.42, y: 0.98 }, rightHeel: { x: 0.58, y: 0.98 },
      leftFootIndex: { x: 0.46, y: 1.00 }, rightFootIndex: { x: 0.54, y: 1.00 },
    },
  },
  {
    id: 'swing',
    label: 'Power Swing 💪 (arms swing opposite, legs straight)',
    customScore: (a) => {
      const shoulderAsym = Math.abs(a.leftShoulder - a.rightShoulder);
      const elbowsStraightish = (
        scoreRange(a.leftElbow, [140, 180], CONFIG.ANGLE_TOLERANCE_DEG) +
        scoreRange(a.rightElbow, [140, 180], CONFIG.ANGLE_TOLERANCE_DEG)
      ) / 2;
      return (
        scoreRange(shoulderAsym, [50, 180], CONFIG.ANGLE_TOLERANCE_DEG) * 0.6 +
        elbowsStraightish * 0.4
      );
    },
    genericHint: 'Swing your arms opposite each other, like power-walking — one arm forward, one arm back, keeping legs still',
    target: {
      leftShoulder: { x: 0.42, y: 0.32 }, rightShoulder: { x: 0.58, y: 0.32 },
      leftElbow: { x: 0.34, y: 0.22 }, rightElbow: { x: 0.66, y: 0.46 },
      leftWrist: { x: 0.30, y: 0.10 }, rightWrist: { x: 0.64, y: 0.58 },
      leftHip: { x: 0.44, y: 0.62 }, rightHip: { x: 0.56, y: 0.62 },
      leftKnee: { x: 0.44, y: 0.80 }, rightKnee: { x: 0.56, y: 0.80 },
      leftAnkle: { x: 0.44, y: 0.96 }, rightAnkle: { x: 0.56, y: 0.96 },
      leftHeel: { x: 0.42, y: 0.98 }, rightHeel: { x: 0.58, y: 0.98 },
      leftFootIndex: { x: 0.46, y: 1.00 }, rightFootIndex: { x: 0.54, y: 1.00 },
    },
  },
  {
    id: 'clap',
    label: 'Clap Together 👏 (hands meet at chest)',
    ranges: {
      leftElbow: [60, 110], rightElbow: [60, 110],
      leftShoulder: [60, 100], rightShoulder: [60, 100],
      wristGap: [0, 0.4],
    },
    hints: {
      leftElbow: { low: 'Bend your left elbow a little more', high: 'Straighten your left elbow a bit' },
      rightElbow: { low: 'Bend your right elbow a little more', high: 'Straighten your right elbow a bit' },
      leftShoulder: { low: 'Raise your left arm to chest height', high: 'Lower your left arm a touch' },
      rightShoulder: { low: 'Raise your right arm to chest height', high: 'Lower your right arm a touch' },
      wristGap: { low: 'Bring your hands together to clap', high: 'Your hands have drifted apart — bring them together' },
    },
    target: {
      leftShoulder: { x: 0.42, y: 0.32 }, rightShoulder: { x: 0.58, y: 0.32 },
      leftElbow: { x: 0.32, y: 0.36 }, rightElbow: { x: 0.68, y: 0.36 },
      leftWrist: { x: 0.49, y: 0.34 }, rightWrist: { x: 0.51, y: 0.34 },
      leftHip: { x: 0.44, y: 0.62 }, rightHip: { x: 0.56, y: 0.62 },
      leftKnee: { x: 0.44, y: 0.80 }, rightKnee: { x: 0.56, y: 0.80 },
      leftAnkle: { x: 0.44, y: 0.96 }, rightAnkle: { x: 0.56, y: 0.96 },
      leftHeel: { x: 0.42, y: 0.98 }, rightHeel: { x: 0.58, y: 0.98 },
      leftFootIndex: { x: 0.46, y: 1.00 }, rightFootIndex: { x: 0.54, y: 1.00 },
    },
  },
  {
    id: 'star',
    label: 'Star Reach ⭐ (big V, feet apart, legs straight)',
    ranges: {
      leftElbow: [160, 180], rightElbow: [160, 180],
      leftShoulder: [150, 180], rightShoulder: [150, 180],
      wristGap: [2.5, 5.0],
    },
    hints: {
      leftElbow: { low: 'Straighten your left arm out fully', high: null },
      rightElbow: { low: 'Straighten your right arm out fully', high: null },
      leftShoulder: { low: 'Reach your left arm higher overhead', high: 'Bring your left arm down a touch' },
      rightShoulder: { low: 'Reach your right arm higher overhead', high: 'Bring your right arm down a touch' },
      wristGap: { low: 'Reach both arms out wider — big finish!', high: null },
    },
    genericHint: 'Stand tall with feet apart and arms up in a big V — legs stay straight',
    target: {
      leftShoulder: { x: 0.42, y: 0.32 }, rightShoulder: { x: 0.58, y: 0.32 },
      leftElbow: { x: 0.22, y: 0.14 }, rightElbow: { x: 0.78, y: 0.14 },
      leftWrist: { x: 0.06, y: 0.02 }, rightWrist: { x: 0.94, y: 0.02 },
      leftHip: { x: 0.44, y: 0.62 }, rightHip: { x: 0.56, y: 0.62 },
      leftKnee: { x: 0.34, y: 0.80 }, rightKnee: { x: 0.66, y: 0.80 },
      leftAnkle: { x: 0.28, y: 0.96 }, rightAnkle: { x: 0.72, y: 0.96 },
      leftHeel: { x: 0.26, y: 0.98 }, rightHeel: { x: 0.74, y: 0.98 },
      leftFootIndex: { x: 0.32, y: 1.00 }, rightFootIndex: { x: 0.68, y: 1.00 },
    },
  },
];

// Cycles salute -> wave -> swing -> clap -> star, repeating; each hop moves
// to a different move so no two consecutive segments are the same.
const TIMELINE = [
  { id: 'salute-1', moveId: 'salute', start: 0, end: 2.5 },
  { id: 'wave-1', moveId: 'wave', start: 2.5, end: 5 },
  { id: 'swing-1', moveId: 'swing', start: 5, end: 7.5 },
  { id: 'clap-1', moveId: 'clap', start: 7.5, end: 10 },
  { id: 'star-1', moveId: 'star', start: 10, end: 12.5 },
  { id: 'salute-2', moveId: 'salute', start: 12.5, end: 15 },
  { id: 'wave-2', moveId: 'wave', start: 15, end: 17.5 },
  { id: 'swing-2', moveId: 'swing', start: 17.5, end: 20 },
  { id: 'clap-2', moveId: 'clap', start: 20, end: 22.5 },
  { id: 'star-2', moveId: 'star', start: 22.5, end: 25 },
  { id: 'salute-3', moveId: 'salute', start: 25, end: 27.5 },
  { id: 'wave-3', moveId: 'wave', start: 27.5, end: 30 },
];

export default {
  id: 'tomorrows-here-today',
  title: "Tomorrow's Here Today (NDP 2017)",
  audioSrc,
  timeline: TIMELINE,
  moves: DANCE_MOVES,
};
