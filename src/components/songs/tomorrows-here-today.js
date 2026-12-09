import audioSrc from '../../assets/music/tomorrows-here-today.mp3';

// getMoveById and CRITERION_TO_LIMB are generic and already exported from the
// Baby Shark song file / a shared module. Pass this file's `moves` array in.

const SHOULDERS = { leftShoulder: { x: 0.42, y: 0.32 }, rightShoulder: { x: 0.58, y: 0.32 } };
const STANDING_LEGS = {
  leftHip: { x: 0.44, y: 0.62 }, rightHip: { x: 0.56, y: 0.62 },
  leftKnee: { x: 0.44, y: 0.80 }, rightKnee: { x: 0.56, y: 0.80 },
  leftAnkle: { x: 0.44, y: 0.96 }, rightAnkle: { x: 0.56, y: 0.96 },
  leftHeel: { x: 0.42, y: 0.98 }, rightHeel: { x: 0.58, y: 0.98 },
  leftFootIndex: { x: 0.46, y: 1.00 }, rightFootIndex: { x: 0.54, y: 1.00 },
};

const STRAIGHT_KNEES = { leftKnee: [160, 180], rightKnee: [160, 180] };
const KNEE_HINTS = {
  leftKnee: { low: 'Straighten your left leg a bit', high: null },
  rightKnee: { low: 'Straighten your right leg a bit', high: null },
};

const fwdHints = (side) => ({
  [`${side}Forward`]: {
    low: `Swing your ${side} arm further forward`,
    high: `Bring your ${side} arm back a little`,
  },
  [`${side}Elbow3D`]: { low: `Straighten your ${side} arm`, high: null },
});
const FORWARD_HINTS = { ...KNEE_HINTS, ...fwdHints('left'), ...fwdHints('right') };

export const DANCE_MOVES = [
  {
    id: 'salute',
    label: 'Salute 🫡 (stand tall, salute)',
    ranges: {
      ...STRAIGHT_KNEES,
      leftElbow: [155, 180], rightElbow: [25, 70],
      leftShoulder: [0, 20], rightShoulder: [70, 110],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Keep your left arm straight down by your side', high: null },
      rightElbow: { low: 'Open your right elbow a touch', high: 'Bend your right elbow more for the salute' },
      leftShoulder: { low: null, high: 'Keep your left arm down by your side' },
      rightShoulder: { low: 'Raise your right elbow to shoulder height', high: 'Lower your right elbow slightly' },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.41, y: 0.49 }, rightElbow: { x: 0.74, y: 0.35 },
      leftWrist: { x: 0.40, y: 0.65 }, rightWrist: { x: 0.62, y: 0.22 },
    },
  },
  {
    id: 'wave',
    label: 'Wave the Flag 🎉 (both hands up high)',
    ranges: {
      ...STRAIGHT_KNEES,
      leftElbow: [95, 145], rightElbow: [95, 145],
      leftShoulder: [105, 150], rightShoulder: [105, 150],
      wristGap: [1.2, 2.3],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Open your left elbow a bit more', high: 'Bend your left elbow slightly' },
      rightElbow: { low: 'Open your right elbow a bit more', high: 'Bend your right elbow slightly' },
      leftShoulder: { low: 'Raise your left arm higher', high: 'Bring your left arm down a touch' },
      rightShoulder: { low: 'Raise your right arm higher', high: 'Bring your right arm down a touch' },
      wristGap: { low: 'Spread your hands wider apart', high: 'Bring your hands in a little' },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.26, y: 0.22 }, rightElbow: { x: 0.74, y: 0.22 },
      leftWrist: { x: 0.26, y: 0.06 }, rightWrist: { x: 0.74, y: 0.06 },
    },
  },
  {
    id: 'march-left',
    label: 'March Left 💪 (left arm forward, right down)',
    forward: { left: 90, right: 0 },
    ranges: {
      ...STRAIGHT_KNEES,
      leftForward: [60, 120], rightForward: [0, 35],
      leftElbow3D: [140, 180], rightElbow3D: [140, 180],
    },
    hints: FORWARD_HINTS,
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.41, y: 0.37 }, rightElbow: { x: 0.60, y: 0.42 },
      leftWrist: { x: 0.43, y: 0.42 }, rightWrist: { x: 0.60, y: 0.52 },
    },
  },
  {
    id: 'march-right',
    label: 'March Right 💪 (right arm forward, left down)',
    forward: { left: 0, right: 90 },
    ranges: {
      ...STRAIGHT_KNEES,
      leftForward: [0, 35], rightForward: [60, 120],
      leftElbow3D: [140, 180], rightElbow3D: [140, 180],
    },
    hints: FORWARD_HINTS,
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.40, y: 0.42 }, rightElbow: { x: 0.59, y: 0.37 },
      leftWrist: { x: 0.40, y: 0.52 }, rightWrist: { x: 0.57, y: 0.42 },
    },
  },
  {
    id: 'clap',
    label: 'Dip and Clap 👏 (knees out, clap at chest)',
    ranges: {
      leftKnee: [105, 150], rightKnee: [105, 150],
      leftElbow: [30, 90], rightElbow: [30, 90],
      leftShoulder: [10, 55], rightShoulder: [10, 55],
      wristGap: [0, 0.4],
    },
    hints: {
      leftKnee: { low: 'Come up a little', high: 'Bend your left knee out to the side' },
      rightKnee: { low: 'Come up a little', high: 'Bend your right knee out to the side' },
      leftElbow: { low: 'Open your left elbow a bit', high: 'Bend your left elbow more' },
      rightElbow: { low: 'Open your right elbow a bit', high: 'Bend your right elbow more' },
      leftShoulder: { low: 'Move your left elbow out a touch', high: 'Lower your left elbow' },
      rightShoulder: { low: 'Move your right elbow out a touch', high: 'Lower your right elbow' },
      wristGap: { low: null, high: 'Bring your hands together to clap' },
    },
    target: {
      leftShoulder: { x: 0.42, y: 0.36 }, rightShoulder: { x: 0.58, y: 0.36 },
      leftElbow: { x: 0.36, y: 0.48 }, rightElbow: { x: 0.64, y: 0.48 },
      leftWrist: { x: 0.49, y: 0.42 }, rightWrist: { x: 0.51, y: 0.42 },
      leftHip: { x: 0.44, y: 0.66 }, rightHip: { x: 0.56, y: 0.66 },
      leftKnee: { x: 0.35, y: 0.79 }, rightKnee: { x: 0.65, y: 0.79 },
      leftAnkle: { x: 0.42, y: 0.96 }, rightAnkle: { x: 0.58, y: 0.96 },
      leftHeel: { x: 0.40, y: 0.98 }, rightHeel: { x: 0.60, y: 0.98 },
      leftFootIndex: { x: 0.40, y: 1.00 }, rightFootIndex: { x: 0.60, y: 1.00 },
    },
  },
  {
    id: 'reach',
    label: 'Reach for Tomorrow 🌅 (arms forward and up)',
    forward: { left: 135, right: 135 },
    ranges: {
      ...STRAIGHT_KNEES,
      leftForward: [105, 155], rightForward: [105, 155],
      leftElbow3D: [140, 180], rightElbow3D: [140, 180],
    },
    hints: FORWARD_HINTS,
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.41, y: 0.25 }, rightElbow: { x: 0.59, y: 0.25 },
      leftWrist: { x: 0.42, y: 0.18 }, rightWrist: { x: 0.58, y: 0.18 },
    },
  },
  {
    id: 'star',
    label: 'Star Reach ⭐ (big V, feet apart, legs straight)',
    ranges: {
      ...STRAIGHT_KNEES,
      leftElbow: [155, 180], rightElbow: [155, 180],
      leftShoulder: [120, 160], rightShoulder: [120, 160],
      wristGap: [1.7, 2.9],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Straighten your left arm out fully', high: null },
      rightElbow: { low: 'Straighten your right arm out fully', high: null },
      leftShoulder: { low: 'Reach your left arm higher', high: 'Open your left arm out into a V' },
      rightShoulder: { low: 'Reach your right arm higher', high: 'Open your right arm out into a V' },
      wristGap: { low: 'Reach both arms out wider, big finish!', high: 'Bring your hands in a little' },
    },
    target: {
      ...SHOULDERS,
      leftElbow: { x: 0.29, y: 0.19 }, rightElbow: { x: 0.71, y: 0.19 },
      leftWrist: { x: 0.18, y: 0.08 }, rightWrist: { x: 0.82, y: 0.08 },
      leftHip: { x: 0.44, y: 0.62 }, rightHip: { x: 0.56, y: 0.62 },
      leftKnee: { x: 0.38, y: 0.79 }, rightKnee: { x: 0.62, y: 0.79 },
      leftAnkle: { x: 0.32, y: 0.96 }, rightAnkle: { x: 0.68, y: 0.96 },
      leftHeel: { x: 0.30, y: 0.98 }, rightHeel: { x: 0.70, y: 0.98 },
      leftFootIndex: { x: 0.36, y: 1.00 }, rightFootIndex: { x: 0.64, y: 1.00 },
    },
  },
];

// 2.5 s per move over 30 s; no two consecutive segments are the same.
const ORDER = [
  'salute', 'march-left', 'march-right', 'wave', 'clap', 'reach',
  'salute', 'march-left', 'march-right', 'clap', 'star', 'wave',
];
const seen = {};
const TIMELINE = ORDER.map((moveId, i) => {
  seen[moveId] = (seen[moveId] || 0) + 1;
  return { id: `${moveId}-${seen[moveId]}`, moveId, start: i * 2.5, end: (i + 1) * 2.5 };
});

export default {
  id: 'tomorrows-here-today',
  title: "Tomorrow's Here Today (NDP 2017)",
  audioSrc,
  timeline: TIMELINE,
  moves: DANCE_MOVES,
};
