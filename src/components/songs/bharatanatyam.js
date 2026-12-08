// ============================================================
// SONG: Bharatanatyam Thillana
// ============================================================
//
// CRITERIA USED (same vocabulary as babyShark.js / chineseFanDance.js):
//   - leftKnee / rightKnee ........ legs stay (nearly) straight
//   - leftShoulder / rightShoulder  lateral arm raise (0 = arm down,
//                                   90 = out to the side, 180 = overhead)
//   - leftForward / rightForward .. forward swing of the upper arm
//                                   (0 = down, 90 = straight forward)
//   - leftElbow3D / rightElbow3D .. elbow bend measured in 3D
//   Forward + 3D-elbow criteria are used for the hastas held in front of
//   the chest (Anjali, Swastika), where 2D shoulder/elbow angles are
//   heavily foreshortened. `forward: { left, right }` is the puppet's
//   forward-servo target in degrees; lateral-only moves omit it.
//
// NOTE: the stance here is deliberately upright (straight knees) to match
// the robot. Real Bharatanatyam is danced in aramandi (half-sit), so this
// captures the arm shapes of each adavu/hasta, not the footwork or stance.

import audioSrc from '../../assets/music/bharatanatyam-thillana-song.mp3';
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

// ============================================================
// DANCE MOVE DATASET — Bharatanatyam's named adavus/hastas
// ============================================================
export const DANCE_MOVES = [
  {
    id: 'anjali-hasta',
    label: 'Anjali Hasta 🙏 (namaskaram — opening salutation)',
    funFact: "Anjali Hasta is the traditional gesture of reverence used in Namaskaram, where the dancer seeks blessings from the divine, the Guru, and the audience before and after performing.",
    // Palms meet in front of the chest, so the forearms point forward and
    // up. Scored on the forward axis + 3D elbow; lateral shoulder stays
    // because the upper arms hang close to the body.
    forward: { left: 35, right: 35 },
    ranges: {
      ...KNEE_RANGES,
      leftForward: [10, 65], rightForward: [10, 65],
      leftElbow3D: [35, 100], rightElbow3D: [35, 100],
      leftShoulder: [10, 50], rightShoulder: [10, 50],
      wristGap: [0, 0.4],
    },
    hints: {
      ...KNEE_HINTS,
      leftForward: { low: 'Bring your left hand forward to meet your right at your chest', high: 'Keep your left elbow down by your side' },
      rightForward: { low: 'Bring your right hand forward to meet your left at your chest', high: 'Keep your right elbow down by your side' },
      leftElbow3D: { low: 'Open your left elbow a little more', high: 'Fold your left forearm up toward your chest' },
      rightElbow3D: { low: 'Open your right elbow a little more', high: 'Fold your right forearm up toward your chest' },
      leftShoulder: { low: 'Lift your left arm a touch', high: 'Lower your left arm a touch' },
      rightShoulder: { low: 'Lift your right arm a touch', high: 'Lower your right arm a touch' },
      wristGap: { low: null, high: 'Bring your palms together at your chest' },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.38, y: 0.42 }, rightElbow: { x: 0.62, y: 0.42 },
      leftWrist: { x: 0.49, y: 0.34 }, rightWrist: { x: 0.51, y: 0.34 },
    },
  },
  {
    id: 'tattadavu',
    label: 'Tattadavu (tap step — arms open on a soft downward diagonal)',
    funFact: "Tattadavu, derived from the word 'Tatta' meaning to strike, is the very first rhythm-building step taught to Bharatanatyam students to master basic footwork and rhythm.",
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [150, 180], rightElbow: [150, 180],
      leftShoulder: [50, 80], rightShoulder: [50, 80],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Straighten your left arm out fully', high: null },
      rightElbow: { low: 'Straighten your right arm out fully', high: null },
      leftShoulder: { low: 'Raise your left arm a little higher', high: 'Angle your left arm down a bit more' },
      rightShoulder: { low: 'Raise your right arm a little higher', high: 'Angle your right arm down a bit more' },
    },
    genericHint: 'Open both arms out on a soft downward diagonal from your shoulders, like the very first adavu every student learns',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.24, y: 0.42 }, rightElbow: { x: 0.76, y: 0.42 },
      leftWrist: { x: 0.10, y: 0.52 }, rightWrist: { x: 0.90, y: 0.52 },
    },
  },
  {
    id: 'nattadavu-kanan',
    label: 'Nattadavu — Right (rooting step: right arm extends at waist height)',
    funFact: "'Natta' means to stretch or root—in Nattadavu, the dancer stretches and strikes with the heel while extending the hand, creating dynamic linear posture.",
    ranges: {
      ...KNEE_RANGES,
      rightElbow: [150, 180], rightShoulder: [30, 65],
      leftElbow: [70, 110], leftShoulder: [0, 20],
    },
    hints: {
      ...KNEE_HINTS,
      rightElbow: { low: 'Straighten your right arm out fully', high: null },
      leftElbow: { low: 'Fold your left arm in a bit more', high: 'Open your left elbow slightly' },
      rightShoulder: { low: 'Extend your right arm out a little more, at waist height', high: 'Bring your right arm in slightly' },
      leftShoulder: { low: null, high: 'Keep your left arm folded in, close to your body' },
    },
    genericHint: 'As your right heel roots out, extend your right arm out at waist height — left arm stays folded in close to your body',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.38, y: 0.50 }, rightElbow: { x: 0.73, y: 0.48 },
      leftWrist: { x: 0.48, y: 0.52 }, rightWrist: { x: 0.85, y: 0.58 },
    },
  },
  {
    id: 'nattadavu-kiri',
    label: 'Nattadavu — Left (rooting step: left arm extends at waist height)',
    funFact: "Nattadavu trains balance and lateral body symmetry by mirroring precise heel strikes and sharp arm extensions across both sides of the body.",
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [150, 180], leftShoulder: [30, 65],
      rightElbow: [70, 110], rightShoulder: [0, 20],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Straighten your left arm out fully', high: null },
      rightElbow: { low: 'Fold your right arm in a bit more', high: 'Open your right elbow slightly' },
      leftShoulder: { low: 'Extend your left arm out a little more, at waist height', high: 'Bring your left arm in slightly' },
      rightShoulder: { low: null, high: 'Keep your right arm folded in, close to your body' },
    },
    genericHint: 'As your left heel roots out, extend your left arm out at waist height — right arm stays folded in close to your body',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.27, y: 0.48 }, rightElbow: { x: 0.62, y: 0.50 },
      leftWrist: { x: 0.15, y: 0.58 }, rightWrist: { x: 0.52, y: 0.52 },
    },
  },
  {
    id: 'visharu-adavu-kanan',
    label: 'Visharu Adavu — Right High (traveling diagonal: right sweeps up, left sweeps low)',
    funFact: "'Visharu' translates to 'fanning' or 'sweeping.' This adavu utilizes expansive diagonal arm sweeps to cover stage space with fluid energy.",
    ranges: {
      ...KNEE_RANGES,
      rightElbow: [150, 180], rightShoulder: [110, 150],
      leftElbow: [150, 180], leftShoulder: [20, 55],
    },
    hints: {
      ...KNEE_HINTS,
      rightElbow: { low: 'Straighten your right arm out fully', high: null },
      leftElbow: { low: 'Straighten your left arm out fully', high: null },
      rightShoulder: { low: 'Sweep your right arm up higher, toward the upper corner', high: 'Bring your right arm down slightly' },
      leftShoulder: { low: 'Angle your left arm out a little more', high: 'Keep your left arm low, angled toward the floor' },
    },
    genericHint: 'A traveling diagonal sweep — right arm rises up and out, left arm sweeps down and out, like covering ground on a diagonal path',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.29, y: 0.50 }, rightElbow: { x: 0.73, y: 0.17 },
      leftWrist: { x: 0.19, y: 0.62 }, rightWrist: { x: 0.85, y: 0.05 },
    },
  },
  {
    id: 'visharu-adavu-kiri',
    label: 'Visharu Adavu — Left High (traveling diagonal: left sweeps up, right sweeps low)',
    funFact: "Sweeping movements in Visharu Adavu emphasize geometric precision, combining high and low hand extensions across diagonal pathways.",
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [150, 180], leftShoulder: [110, 150],
      rightElbow: [150, 180], rightShoulder: [20, 55],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Straighten your left arm out fully', high: null },
      rightElbow: { low: 'Straighten your right arm out fully', high: null },
      leftShoulder: { low: 'Sweep your left arm up higher, toward the upper corner', high: 'Bring your left arm down slightly' },
      rightShoulder: { low: 'Angle your right arm out a little more', high: 'Keep your right arm low, angled toward the floor' },
    },
    genericHint: 'A traveling diagonal sweep — left arm rises up and out, right arm sweeps down and out, like covering ground on a diagonal path',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.27, y: 0.17 }, rightElbow: { x: 0.71, y: 0.50 },
      leftWrist: { x: 0.15, y: 0.05 }, rightWrist: { x: 0.81, y: 0.62 },
    },
  },
  {
    id: 'swastika-hasta',
    label: 'Swastika Hasta (forearms crossed in front of the chest)',
    funFact: "Documented in the ancient classical treatise Abhinaya Darpana, Swastika Hasta is a Samyukta (double-hand) gesture symbolizing auspiciousness and symmetry.",
    // Same pattern as `safe` in babyShark.js: `ranges` + `hints` drive
    // per-limb Learn-mode feedback; `customScore` adds the wrist-crossing
    // check a plain range can't express. The forearms point forward across
    // the chest, so elbows are scored in 3D and the upper arms on the
    // forward axis.
    forward: { left: 35, right: 35 },
    ranges: {
      ...KNEE_RANGES,
      leftForward: [15, 75], rightForward: [15, 75],
      leftElbow3D: [40, 120], rightElbow3D: [40, 120],
    },
    customScore: (a) => {
      const inRange = (v, r) => scoreRange(v, r, CONFIG.ANGLE_TOLERANCE_DEG);
      const crossed = a.leftWristX > a.rightWristX ? 1 : 0.2;
      return (
        inRange(a.leftKnee, [160, 180]) * 0.05 +
        inRange(a.rightKnee, [160, 180]) * 0.05 +
        inRange(a.leftElbow3D, [40, 120]) * 0.15 +
        inRange(a.rightElbow3D, [40, 120]) * 0.15 +
        inRange(a.leftForward, [15, 75]) * 0.1 +
        inRange(a.rightForward, [15, 75]) * 0.1 +
        crossed * 0.4
      );
    },
    hints: {
      ...KNEE_HINTS,
      leftForward: { low: 'Bring your left forearm forward, in front of your chest', high: 'Lower your left elbow a little' },
      rightForward: { low: 'Bring your right forearm forward, in front of your chest', high: 'Lower your right elbow a little' },
      leftElbow3D: { low: 'Open your left elbow a little more', high: 'Fold your left forearm in across your chest' },
      rightElbow3D: { low: 'Open your right elbow a little more', high: 'Fold your right forearm in across your chest' },
    },
    genericHint: 'Cross your forearms in front of your chest, right wrist over left (or left over right) — a documented double-hand hasta, not just hands touching',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.40, y: 0.44 }, rightElbow: { x: 0.60, y: 0.44 },
      leftWrist: { x: 0.54, y: 0.37 }, rightWrist: { x: 0.46, y: 0.37 },
    },
  },
  {
    id: 'dola-hasta',
    label: 'Dola Hasta (swing hand — arms hang low and relaxed)',
    funFact: "'Dola' translates to 'swing'—this relaxed, low arm pose is traditionally used in classical dance during rest transitions or to express calm, grounded poise.",
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [130, 170], rightElbow: [130, 170],
      leftShoulder: [10, 30], rightShoulder: [10, 30],
      wristGap: [0.6, 1.3],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Let your left arm relax, not fully straight', high: null },
      rightElbow: { low: 'Let your right arm relax, not fully straight', high: null },
      leftShoulder: { low: null, high: 'Let your left arm hang low, relaxed at your side' },
      rightShoulder: { low: null, high: 'Let your right arm hang low, relaxed at your side' },
      wristGap: { low: null, high: null },
    },
    genericHint: 'Let both arms hang low and relaxed, elbows softly bent, hands pointing down — the resting position between phrases',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.37, y: 0.50 }, rightElbow: { x: 0.63, y: 0.50 },
      leftWrist: { x: 0.39, y: 0.64 }, rightWrist: { x: 0.61, y: 0.64 },
    },
  },
  {
    id: 'alapadma',
    label: 'Alapadma 🪷 (blooming lotus — hands open above the head)',
    funFact: "Alapadma literally means 'fully bloomed lotus.' It is one of the most expressive hand gestures in Indian classical dance, evoking beauty and spiritual blossoming.",
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [150, 180], rightElbow: [150, 180],
      leftShoulder: [140, 175], rightShoulder: [140, 175],
    },
    customScore: (a) => {
      const armsUp = (v) => scoreRange(v, [140, 180], CONFIG.ANGLE_TOLERANCE_DEG);
      const kneeOk = (v) => scoreRange(v, [160, 180], CONFIG.ANGLE_TOLERANCE_DEG);
      const leftUp = a.leftWristY < a.leftShoulderY - 0.08 ? 1 : 0.3;
      const rightUp = a.rightWristY < a.rightShoulderY - 0.08 ? 1 : 0.3;
      return (
        kneeOk(a.leftKnee) * 0.05 +
        kneeOk(a.rightKnee) * 0.05 +
        armsUp(a.leftElbow) * 0.175 +
        armsUp(a.rightElbow) * 0.175 +
        armsUp(a.leftShoulder) * 0.125 +
        armsUp(a.rightShoulder) * 0.125 +
        leftUp * 0.15 +
        rightUp * 0.15
      );
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Straighten your left arm up', high: null },
      rightElbow: { low: 'Straighten your right arm up', high: null },
      leftShoulder: { low: 'Raise your left arm higher, up above your head', high: 'Lower your left arm slightly' },
      rightShoulder: { low: 'Raise your right arm higher, up above your head', high: 'Lower your right arm slightly' },
    },
    genericHint: 'Raise both arms up and slightly out, like petals blossoming above your head',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.31, y: 0.15 }, rightElbow: { x: 0.69, y: 0.15 },
      leftWrist: { x: 0.25, y: 0.02 }, rightWrist: { x: 0.75, y: 0.02 },
    },
  },
  {
    id: 'mayura-chari',
    label: 'Mayura 🦚 (peacock finale — one arm crests overhead, other extends out)',
    funFact: "Mayura represents the peacock, India's national bird. This pose mimics the grace and elevated crest of a peacock in a grand, celebratory flourish.",
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [100, 140], leftShoulder: [140, 175],
      rightElbow: [150, 180], rightShoulder: [80, 110],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Open your left elbow slightly', high: 'Curve your left arm in a bit more, like a peacock\u2019s crest' },
      rightElbow: { low: 'Straighten your right arm out fully', high: null },
      leftShoulder: { low: 'Raise your left arm higher, curving up and over your head', high: 'Lower your left arm slightly' },
      rightShoulder: { low: 'Raise your right arm up to shoulder height', high: 'Lower your right arm to shoulder height' },
    },
    genericHint: 'Curve your left arm up and in over your head like a peacock\u2019s crest, right arm extends straight out to the side — the closing flourish',
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.37, y: 0.16 }, rightElbow: { x: 0.80, y: 0.33 },
      leftWrist: { x: 0.47, y: 0.06 }, rightWrist: { x: 0.96, y: 0.32 },
    },
  },
];

export const getMoveById = (moves, id) => moves.find((m) => m.id === id) || null;

// Same mapping as babyShark.js, including the forward-axis criteria.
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

const TIMELINE = [
  { id: 'anjali-1', moveId: 'anjali-hasta', start: 2, end: 4 },
  { id: 'tattadavu-1', moveId: 'tattadavu', start: 4, end: 6 },
  { id: 'nattadavu-kanan-1', moveId: 'nattadavu-kanan', start: 6, end: 8 },
  { id: 'nattadavu-kiri-1', moveId: 'nattadavu-kiri', start: 8, end: 10 },
  { id: 'visharu-kanan-1', moveId: 'visharu-adavu-kanan', start: 10, end: 12 },
  { id: 'visharu-kiri-1', moveId: 'visharu-adavu-kiri', start: 12, end: 14 },
  { id: 'swastika-1', moveId: 'swastika-hasta', start: 14, end: 16 },
  { id: 'dola-1', moveId: 'dola-hasta', start: 16, end: 18 },
  { id: 'alapadma-1', moveId: 'alapadma', start: 18, end: 20 },
  { id: 'alapadma-2', moveId: 'alapadma', start: 20, end: 22 },
  { id: 'nattadavu-kanan-2', moveId: 'nattadavu-kanan', start: 22, end: 24 },
  { id: 'nattadavu-kiri-2', moveId: 'nattadavu-kiri', start: 24, end: 26 },
  { id: 'anjali-2', moveId: 'anjali-hasta', start: 26, end: 28 },
  { id: 'mayura-1', moveId: 'mayura-chari', start: 28, end: 30 },
];

export default {
  id: 'bharatanatyam-thillana',
  title: 'பரதநாட்டியம்: தில்லானா — Bharatanatyam: Thillana',
  audioSrc,
  timeline: TIMELINE,
  moves: DANCE_MOVES,
};
