// ============================================================
// SONG: Chinese classical fan dance instrumental
// ============================================================
// This is a placeholder — no actual track ships with this file. Drop a
// licensed instrumental at src/renderer/src/assets/music/chinese-fan-dance-song.mp3
// (or point audioSrc at wherever you host it) before running this song.
//
// RESEARCH NOTE — this file uses real classical Chinese dance hand/arm
// vocabulary (基本手位), not generic "arms up / arms out" shapes:
//   - 山膀 (shan bang, "mountain shoulder"): arm rotated into a long,
//     soft arc, held out to the side at shoulder height.
//   - 抱月 (bao yue, "embracing the moon"): both arms rounded in front of
//     the chest as if hugging a large barrel.
//   - 托掌 (tuo zhang, "uphold palm"): arm arcs up so the hand is held
//     above and slightly forward of the head, palm turned upward.
//   - 顺风旗 (shun feng qi, "flag in the wind"): a signature *combination*
//     pose — one arm in shan bang (out to the side) while the other is
//     in tuo zhang (arced overhead) — genuinely asymmetric.
//   - 冲掌 (chong zhang, "thrusting palm"): one arm extends straight out
//     on a forward diagonal while the other tucks in at the ribs.
//   - 云手 (yun shou, "cloud hands"): hands flow past each other in
//     front of the torso in continuous circular arcs — one hand higher
//     near the face, the other lower near the waist, constantly
//     trading places.
// Real fan-specific technique (扇子花/fan-flower wrist twirls, snapping
// the fan open/closed) lives in wrist rotation and prop handling that
// pose tracking simply can't resolve. So the moves below capture the
// arm/torso SHAPE of each named position, not the fan-handling itself.
//
// CRITERIA USED (same vocabulary as babyShark.js):
//   - leftKnee / rightKnee ........ legs stay (nearly) straight
//   - leftShoulder / rightShoulder  lateral arm raise (0 = arm down,
//                                   90 = out to the side, 180 = overhead)
//   - leftForward / rightForward .. forward swing of the upper arm
//                                   (0 = down, 90 = straight forward,
//                                   180 = overhead). Used wherever an arm
//                                   goes in front of the body, because a
//                                   front-facing 2D shoulder angle can't
//                                   see forward reach.
//   - leftElbow3D / rightElbow3D .. elbow bend measured in 3D, used for
//                                   the same forward-facing arms (2D elbow
//                                   angles are foreshortened there).
//   - leftElbow / rightElbow / wristGap .. 2D criteria for arms that stay
//                                   in the frontal plane.
// `forward: { left, right }` on a move is the puppet's forward-servo
// target in degrees; moves without it are lateral-only, like the
// non-forward moves in babyShark.js.
//
// `moves` follows the same shape as the other song files' DANCE_MOVES:
// pose criteria + ranges (or a customScore for flowing poses), `hints` /
// `genericHint` for Learn mode, and a `target` skeleton for overlay.

import audioSrc from '../../assets/music/chinese-fan-dance-song.mp3';
import { scoreRange } from '../geometry';
import { CONFIG } from '../config';

// ============================================================
// Shared skeleton pieces (same values as babyShark.js)
// ============================================================
const STANDING_LEGS = {
  leftHip: { x: 0.44, y: 0.62 }, rightHip: { x: 0.56, y: 0.62 },
  leftKnee: { x: 0.44, y: 0.80 }, rightKnee: { x: 0.56, y: 0.80 },
  leftAnkle: { x: 0.44, y: 0.96 }, rightAnkle: { x: 0.56, y: 0.96 },
  leftHeel: { x: 0.42, y: 0.98 }, rightHeel: { x: 0.58, y: 0.98 },
  leftFootIndex: { x: 0.46, y: 1.00 }, rightFootIndex: { x: 0.54, y: 1.00 },
};
const SHOULDERS = { leftShoulder: { x: 0.42, y: 0.32 }, rightShoulder: { x: 0.58, y: 0.32 } };

const KNEE_RANGES = { leftKnee: [160, 180], rightKnee: [160, 180] };
const KNEE_HINTS = {
  leftKnee: { low: 'Straighten your left leg a bit', high: 'Relax your left knee slightly' },
  rightKnee: { low: 'Straighten your right leg a bit', high: 'Relax your right knee slightly' },
};

// Hints for a thrusting / reaching forward arm.
const reachHints = (side, name) => ({
  [`${side}Forward`]: {
    low: `Reach your ${name} arm further forward`,
    high: `Bring your ${name} arm back a little`,
  },
  [`${side}Elbow3D`]: {
    low: `Straighten your ${name} arm`,
    high: null,
  },
});

// Hints for the arm tucked in at the ribs.
const tuckHints = (side, name) => ({
  [`${side}Shoulder`]: { low: null, high: `Keep your ${name} arm low, tucked at your side` },
  [`${side}Forward`]: { low: null, high: `Keep your ${name} elbow back at your side, not out in front` },
  [`${side}Elbow3D`]: {
    low: `Open your ${name} elbow slightly`,
    high: `Tuck your ${name} hand in closer to your ribs`,
  },
});

// ============================================================
// DANCE MOVE DATASET — classical Chinese fan dance hand positions
// (used as chineseFanDance.js's `moves` array).
// ============================================================
export const DANCE_MOVES = [
  {
    id: 'shan-bang',
    label: 'Shan Bang 山膀 (mountain shoulder — arms open to the sides)',
    funFact: "Shan Bang (Mountain Shoulder) creates a broad, rounded arc with the arms. In classical Chinese dance, this posture conveys majestic presence, open strength, and the grounded dignity of a mountain.",
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [140, 175], rightElbow: [140, 175],
      leftShoulder: [80, 110], rightShoulder: [80, 110],
      wristGap: [1.6, 3.5],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Soften your left elbow into more of a gentle arc', high: 'Relax your left elbow — don\u2019t lock it fully straight' },
      rightElbow: { low: 'Soften your right elbow into more of a gentle arc', high: 'Relax your right elbow — don\u2019t lock it fully straight' },
      leftShoulder: { low: 'Raise your left arm up to shoulder height', high: 'Lower your left arm to shoulder height' },
      rightShoulder: { low: 'Raise your right arm up to shoulder height', high: 'Lower your right arm to shoulder height' },
      wristGap: { low: 'Reach both arms further out to the sides', high: null },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.20, y: 0.35 }, rightElbow: { x: 0.80, y: 0.35 },
      leftWrist: { x: 0.04, y: 0.31 }, rightWrist: { x: 0.96, y: 0.31 },
    },
  },
  {
    id: 'bao-yue',
    label: 'Bao Yue 抱月 (embracing the moon — arms form a circle in front of the chest)',
    funFact: "Bao Yue (Embracing the Moon) creates a continuous, rounded flow of energy in front of the chest. It represents completeness, gathering energy, and the graceful circular aesthetics essential to classical Chinese dance.",
    // The arms come forward to chest height, so this uses the forward-axis
    // criteria (shoulder swing + 3D elbow) instead of 2D elbow/shoulder
    // angles, which are heavily foreshortened for a pose like this.
    forward: { left: 80, right: 80 },
    ranges: {
      ...KNEE_RANGES,
      leftForward: [55, 110], rightForward: [55, 110],
      leftElbow3D: [90, 150], rightElbow3D: [90, 150],
      wristGap: [0.1, 0.9],
    },
    hints: {
      ...KNEE_HINTS,
      leftForward: { low: 'Bring your left arm forward, up to chest level', high: 'Lower your left elbow to chest level' },
      rightForward: { low: 'Bring your right arm forward, up to chest level', high: 'Lower your right elbow to chest level' },
      leftElbow3D: { low: 'Open your left arm into a rounder curve — don\u2019t fold it tight', high: 'Curve your left arm more, like hugging a large barrel' },
      rightElbow3D: { low: 'Open your right arm into a rounder curve — don\u2019t fold it tight', high: 'Curve your right arm more, like hugging a large barrel' },
      wristGap: { low: 'Bring your hands closer together in front of your chest', high: 'Separate your hands just slightly' },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.31, y: 0.35 }, rightElbow: { x: 0.69, y: 0.35 },
      leftWrist: { x: 0.44, y: 0.42 }, rightWrist: { x: 0.56, y: 0.42 },
    },
  },
  {
    id: 'tuo-zhang',
    label: 'Tuo Zhang 托掌 (uphold palm — hands arc up above the forehead)',
    funFact: "Tuo Zhang (Uphold Palm) reaches skyward like upholding a precious object. In Chinese dance aesthetics, this gesture symbolizes reverence and the harmony between earth and the heavens.",
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [110, 150], rightElbow: [110, 150],
      leftShoulder: [150, 180], rightShoulder: [150, 180],
      wristGap: [0.2, 1.0],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Open your left arm into a rounder arc', high: 'Curve your left arm up a little more' },
      rightElbow: { low: 'Open your right arm into a rounder arc', high: 'Curve your right arm up a little more' },
      leftShoulder: { low: 'Raise your left arm higher, up above your head', high: 'Lower your left arm slightly' },
      rightShoulder: { low: 'Raise your right arm higher, up above your head', high: 'Lower your right arm slightly' },
      wristGap: { low: null, high: 'Bring your hands closer together above your forehead' },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.36, y: 0.15 }, rightElbow: { x: 0.64, y: 0.15 },
      leftWrist: { x: 0.45, y: 0.04 }, rightWrist: { x: 0.55, y: 0.04 },
    },
  },
  {
    id: 'shun-feng-qi-right',
    label: 'Shun Feng Qi 顺风旗 — Right (flag in the wind: right side, left overhead)',
    funFact: "Shun Feng Qi (Flag in the Wind) pairs Shan Bang with Tuo Zhang in an iconic asymmetrical stance, evoking the image of a silk banner floating gracefully on a gentle breeze.",
    ranges: {
      ...KNEE_RANGES,
      rightElbow: [140, 175], rightShoulder: [80, 110],
      leftElbow: [110, 150], leftShoulder: [150, 180],
    },
    hints: {
      ...KNEE_HINTS,
      rightElbow: { low: 'Soften your right elbow into more of a gentle arc', high: 'Relax your right elbow — don\u2019t lock it straight' },
      leftElbow: { low: 'Open your left arm into a rounder arc', high: 'Curve your left arm up a little more' },
      rightShoulder: { low: 'Raise your right arm up to shoulder height', high: 'Lower your right arm to shoulder height' },
      leftShoulder: { low: 'Raise your left arm higher, up above your head', high: 'Lower your left arm slightly' },
    },
    genericHint: 'Right arm reaches out to the side at shoulder height (shan bang), left arm arcs up above your head (tuo zhang) — the classic "flag in the wind" pose',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.36, y: 0.15 }, rightElbow: { x: 0.80, y: 0.35 },
      leftWrist: { x: 0.45, y: 0.04 }, rightWrist: { x: 0.96, y: 0.31 },
    },
  },
  {
    id: 'shun-feng-qi-left',
    label: 'Shun Feng Qi 顺风旗 — Left (flag in the wind: left side, right overhead)',
    funFact: "Shun Feng Qi (Flag in the Wind) creates dynamic visual contrast. By sweeping one arm overhead and the other outward, it reflects fluid balance in classical fan and ribbon dances.",
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [140, 175], leftShoulder: [80, 110],
      rightElbow: [110, 150], rightShoulder: [150, 180],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Soften your left elbow into more of a gentle arc', high: 'Relax your left elbow — don\u2019t lock it straight' },
      rightElbow: { low: 'Open your right arm into a rounder arc', high: 'Curve your right arm up a little more' },
      leftShoulder: { low: 'Raise your left arm up to shoulder height', high: 'Lower your left arm to shoulder height' },
      rightShoulder: { low: 'Raise your right arm higher, up above your head', high: 'Lower your right arm slightly' },
    },
    genericHint: 'Left arm reaches out to the side at shoulder height (shan bang), right arm arcs up above your head (tuo zhang) — the mirrored "flag in the wind" pose',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.20, y: 0.35 }, rightElbow: { x: 0.64, y: 0.15 },
      leftWrist: { x: 0.04, y: 0.31 }, rightWrist: { x: 0.55, y: 0.04 },
    },
  },
  {
    id: 'chong-zhang-right',
    label: 'Chong Zhang 冲掌 — Right (thrusting palm: right hand thrusts forward, left tucks at the ribs)',
    funFact: "Chong Zhang (Thrusting Palm) combines a crisp, linear extension with a grounded core. It captures the concept of 'Gang Rou Xiang Ji'—the artistic balance between soft grace and sudden, precise energy.",
    // Thrusting arm goes forward on a diagonal (~70° swing), so it is
    // scored on the forward axis; the tucked arm hangs near the body.
    forward: { left: 10, right: 70 },
    ranges: {
      ...KNEE_RANGES,
      rightForward: [45, 100], rightElbow3D: [150, 180],
      leftShoulder: [0, 35], leftForward: [0, 40], leftElbow3D: [35, 110],
    },
    hints: {
      ...KNEE_HINTS,
      ...reachHints('right', 'right'),
      ...tuckHints('left', 'left'),
    },
    genericHint: 'Thrust your right arm out on a straight forward diagonal, left hand tucks in at your ribs, palm turned up',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.39, y: 0.46 }, rightElbow: { x: 0.65, y: 0.37 },
      leftWrist: { x: 0.45, y: 0.47 }, rightWrist: { x: 0.72, y: 0.43 },
    },
  },
  {
    id: 'chong-zhang-left',
    label: 'Chong Zhang 冲掌 — Left (thrusting palm: left hand thrusts forward, right tucks at the ribs)',
    funFact: "Chong Zhang (Thrusting Palm) directs focal energy across the body's diagonal. In fan dancing, this sudden sharp thrust creates a striking contrast against softer, continuous movements.",
    forward: { left: 70, right: 10 },
    ranges: {
      ...KNEE_RANGES,
      leftForward: [45, 100], leftElbow3D: [150, 180],
      rightShoulder: [0, 35], rightForward: [0, 40], rightElbow3D: [35, 110],
    },
    hints: {
      ...KNEE_HINTS,
      ...reachHints('left', 'left'),
      ...tuckHints('right', 'right'),
    },
    genericHint: 'Thrust your left arm out on a straight forward diagonal, right hand tucks in at your ribs, palm turned up',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.35, y: 0.37 }, rightElbow: { x: 0.61, y: 0.46 },
      leftWrist: { x: 0.28, y: 0.43 }, rightWrist: { x: 0.55, y: 0.47 },
    },
  },
  {
    id: 'yun-shou',
    label: 'Yun Shou 云手 (cloud hands — flowing circular hands in front of the torso)',
    funFact: "Yun Shou (Cloud Hands) is a classic continuous motion where the hands flow past one another like drifting clouds. Rooted in traditional philosophy, it embodies the uninterrupted exchange of Yin and Yang.",
    // Same pattern as `safe` in babyShark.js: `ranges` + `hints` drive the
    // per-limb Learn-mode feedback, `customScore` handles the part a plain
    // range can't express (one hand high, one hand low, either way round).
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [45, 140], rightElbow: [45, 140],
      leftShoulder: [10, 90], rightShoulder: [10, 90],
    },
    customScore: (a) => {
      const WRIST_OFFSET_TOLERANCE = 0.08; // normalized image units, NOT degrees
      const inRange = (v, r) => scoreRange(v, r, CONFIG.ANGLE_TOLERANCE_DEG);
      const wristVerticalOffset = Math.abs(a.leftWristY - a.rightWristY);
      return (
        inRange(a.leftKnee, [160, 180]) * 0.1 +
        inRange(a.rightKnee, [160, 180]) * 0.1 +
        inRange(a.leftElbow, [45, 140]) * 0.15 +
        inRange(a.rightElbow, [45, 140]) * 0.15 +
        inRange(a.leftShoulder, [10, 90]) * 0.075 +
        inRange(a.rightShoulder, [10, 90]) * 0.075 +
        scoreRange(wristVerticalOffset, [0.18, 0.4], WRIST_OFFSET_TOLERANCE) * 0.35
      );
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Open your left elbow a little — keep the arm soft and round', high: 'Bend your left elbow a bit more' },
      rightElbow: { low: 'Open your right elbow a little — keep the arm soft and round', high: 'Bend your right elbow a bit more' },
      leftShoulder: { low: 'Lift your left arm away from your body slightly', high: 'Let your left arm drop closer to your body' },
      rightShoulder: { low: 'Lift your right arm away from your body slightly', high: 'Let your right arm drop closer to your body' },
    },
    genericHint: 'Let your hands flow past each other in front of your chest — one arcing up near your face while the other arcs low near your waist, like drifting clouds',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.34, y: 0.46 }, rightElbow: { x: 0.70, y: 0.37 },
      leftWrist: { x: 0.46, y: 0.52 }, rightWrist: { x: 0.66, y: 0.23 },
    },
  },
];

// Generic across songs — searches whichever `moves` array is handed to it.
export const getMoveById = (moves, id) => moves.find((m) => m.id === id) || null;

// Generic criterion -> limb mapping, same as babyShark.js (including the
// forward-axis criteria). In practice this (and getMoveById above)
// probably belongs in a shared module rather than being duplicated per
// song file — kept here only to match the existing file format.
export const CRITERION_TO_LIMB = {
  leftElbow: ['leftArm'],
  leftShoulder: ['leftArm'],
  rightElbow: ['rightArm'],
  rightShoulder: ['rightArm'],
  wristGap: ['leftArm', 'rightArm'],
  leftKnee: ['leftLeg'],
  rightKnee: ['rightLeg'],
  leftForward: ['leftArm'],
  rightForward: ['rightArm'],
  leftElbow3D: ['leftArm'],
  rightElbow3D: ['rightArm'],
};

// ~24 seconds total, 2 seconds per pose.
const TIMELINE = [
  { id: 'shan-bang-1', moveId: 'shan-bang', start: 2, end: 4 },
  { id: 'bao-yue-1', moveId: 'bao-yue', start: 4, end: 6 },
  { id: 'tuo-zhang-1', moveId: 'tuo-zhang', start: 6, end: 8 },
  { id: 'shun-feng-qi-right-1', moveId: 'shun-feng-qi-right', start: 8, end: 10 },
  { id: 'shun-feng-qi-left-1', moveId: 'shun-feng-qi-left', start: 10, end: 12 },
  { id: 'yun-shou-1', moveId: 'yun-shou', start: 12, end: 14 },
  { id: 'yun-shou-2', moveId: 'yun-shou', start: 14, end: 16 },
  { id: 'chong-zhang-right-1', moveId: 'chong-zhang-right', start: 16, end: 18 },
  { id: 'chong-zhang-left-1', moveId: 'chong-zhang-left', start: 18, end: 20 },
  { id: 'tuo-zhang-2', moveId: 'tuo-zhang', start: 20, end: 22 },
  { id: 'shan-bang-2', moveId: 'shan-bang', start: 22, end: 24 },
];

export default {
  id: 'chinese-fan-dance',
  title: '扇子舞 — Shan Zi Wu',
  audioSrc,
  timeline: TIMELINE,
  moves: DANCE_MOVES,
};