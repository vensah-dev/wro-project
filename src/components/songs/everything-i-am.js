// everything-i-am.js
import audioSrc from '../../assets/music/everything-i-am-song.mp3';
import { scoreRange } from '../geometry';
import { CONFIG } from '../config';

// CRITERIA USED (same vocabulary as babyShark.js):
//   - leftKnee / rightKnee ........ legs stay (nearly) straight
//   - leftShoulder / rightShoulder  lateral arm raise (0 = arm down,
//                                   90 = out to the side, 180 = overhead)
//   - leftForward / rightForward .. forward swing of the upper arm
//                                   (0 = down, 90 = straight forward)
//   - leftElbow3D / rightElbow3D .. elbow bend measured in 3D
//   - leftElbow / rightElbow / wristGap .. 2D criteria for arms that stay
//                                   in the frontal plane
// Forward + 3D-elbow criteria are used for moves where the arm comes in
// front of the body (salute, heart hands). `forward: { left, right }` is
// the puppet's forward-servo target in degrees; lateral-only moves omit it.
//
// Every move also scores both knees (standing legs) now that the robot has
// knee joints, same as the other song files.

// Standing lower-body pose reused across every move in this routine.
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

export const DANCE_MOVES = [
  {
    id: 'salute',
    label: 'Salute 🫡 (proud and tall)',
    funFact: 'The salute in National Day Parade routines represents honor and respect for the nation, inspired by uniformed youth groups and armed forces.',
    // The saluting arm comes up in front of the body with the hand at the
    // brow, so it is scored on the forward axis + 3D elbow; the other arm
    // hangs at the side.
    forward: { left: 0, right: 70 },
    ranges: {
      ...KNEE_RANGES,
      rightForward: [40, 110], rightElbow3D: [20, 80],
      leftElbow: [140, 180], leftShoulder: [0, 40], leftForward: [0, 30],
    },
    hints: {
      ...KNEE_HINTS,
      rightForward: { low: 'Raise your right elbow forward and up', high: 'Lower your right elbow a touch' },
      rightElbow3D: { low: 'Open your right elbow a little', high: 'Bend your right elbow more to bring your hand to your brow' },
      leftElbow: { low: 'Straighten your left arm down by your side', high: null },
      leftShoulder: { low: null, high: 'Relax your left arm down by your side' },
      leftForward: { low: null, high: 'Keep your left arm at your side, not out in front' },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.40, y: 0.50 }, rightElbow: { x: 0.72, y: 0.33 },
      leftWrist: { x: 0.38, y: 0.66 }, rightWrist: { x: 0.60, y: 0.22 },
    },
  },
  {
    id: 'heart',
    label: 'Heart Hands 💖 (Everything I Am)',
    funFact: 'Heart hands were prominently featured in NDP 2020 song-signing routines to express inclusivity, care, and compassion during the pandemic.',
    // Hands meet in front of the chest: forward axis + 3D elbow.
    forward: { left: 45, right: 45 },
    ranges: {
      ...KNEE_RANGES,
      leftForward: [20, 90], rightForward: [20, 90],
      leftElbow3D: [30, 130], rightElbow3D: [30, 130],
      leftShoulder: [0, 90], rightShoulder: [0, 90],
      wristGap: [0, 0.50],
    },
    hints: {
      ...KNEE_HINTS,
      leftForward: { low: 'Bring your left elbow forward a bit', high: 'Keep your left elbow closer to your side' },
      rightForward: { low: 'Bring your right elbow forward a bit', high: 'Keep your right elbow closer to your side' },
      leftElbow3D: { low: 'Open your left elbow a little', high: 'Bend your left elbow more toward your chest' },
      rightElbow3D: { low: 'Open your right elbow a little', high: 'Bend your right elbow more toward your chest' },
      leftShoulder: { low: 'Lift your left arm slightly', high: 'Lower your left arm slightly' },
      rightShoulder: { low: 'Lift your right arm slightly', high: 'Lower your right arm slightly' },
      wristGap: { low: null, high: 'Bring your hands together at chest level' },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.34, y: 0.44 }, rightElbow: { x: 0.66, y: 0.44 },
      leftWrist: { x: 0.46, y: 0.40 }, rightWrist: { x: 0.54, y: 0.40 },
    },
  },
  {
    id: 'hips',
    label: 'Hands on Hips 🙆 (stand proud)',
    funFact: 'Standing with hands on hips reflects confidence and strength—a central theme in Singapore’s national parade performances.',
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [40, 120], rightElbow: [40, 120],
      leftShoulder: [0, 60], rightShoulder: [0, 60],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Open your left elbow a little', high: 'Bend your left elbow more to reach your hip' },
      rightElbow: { low: 'Open your right elbow a little', high: 'Bend your right elbow more to reach your hip' },
      leftShoulder: { low: null, high: 'Drop your left elbow down toward your hip' },
      rightShoulder: { low: null, high: 'Drop your right elbow down toward your hip' },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.32, y: 0.50 }, rightElbow: { x: 0.68, y: 0.50 },
      leftWrist: { x: 0.45, y: 0.60 }, rightWrist: { x: 0.55, y: 0.60 },
    },
  },
  {
    id: 'clap',
    label: 'Clap it Up 👏 (overhead clap)',
    funFact: 'Overhead clapping is a staple of NDP audience interaction, uniting thousands across the Padang and heartlands in rhythm.',
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [50, 180], rightElbow: [50, 180],
      leftShoulder: [110, 180], rightShoulder: [110, 180],
      wristGap: [0, 0.45],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Reach your left arm up toward the ceiling', high: null },
      rightElbow: { low: 'Reach your right arm up toward the ceiling', high: null },
      leftShoulder: { low: 'Raise your left arm higher overhead', high: null },
      rightShoulder: { low: 'Raise your right arm higher overhead', high: null },
      wristGap: { low: null, high: 'Bring your hands closer together overhead to clap' },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.40, y: 0.14 }, rightElbow: { x: 0.60, y: 0.14 },
      leftWrist: { x: 0.49, y: 0.03 }, rightWrist: { x: 0.51, y: 0.03 },
    },
  },
  {
    id: 'open',
    label: 'Open Arms 👐 (embrace unity)',
    funFact: 'Opening arms wide is a prominent NDP mass-display movement representing openness, inclusivity, and welcoming the future together.',
    ranges: {
      ...KNEE_RANGES,
      leftElbow: [130, 180], rightElbow: [130, 180],
      leftShoulder: [60, 120], rightShoulder: [60, 120],
    },
    hints: {
      ...KNEE_HINTS,
      leftElbow: { low: 'Extend your left arm out straight to the side', high: null },
      rightElbow: { low: 'Extend your right arm out straight to the side', high: null },
      leftShoulder: { low: 'Raise your left arm to shoulder level', high: 'Lower your left arm to shoulder level' },
      rightShoulder: { low: 'Raise your right arm to shoulder level', high: 'Lower your right arm to shoulder level' },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.22, y: 0.32 }, rightElbow: { x: 0.78, y: 0.32 },
      leftWrist: { x: 0.04, y: 0.32 }, rightWrist: { x: 0.96, y: 0.32 },
    },
  },
  {
    id: 'wave',
    label: 'Big Wave 👋 (wave to the crowd)',
    funFact: 'Waving high with extended arms is an authentic NDP audience sign of unity, easily captured on camera during stadium celebrations.',
    ranges: {
      ...KNEE_RANGES,
      rightElbow: [110, 180], rightShoulder: [120, 180],
      leftElbow: [140, 180], leftShoulder: [0, 40],
    },
    hints: {
      ...KNEE_HINTS,
      rightElbow: { low: 'Reach your right arm up and wave', high: null },
      rightShoulder: { low: 'Raise your right arm higher overhead', high: 'Lower your right arm a touch' },
      leftElbow: { low: 'Keep your left arm extended down by your side', high: null },
      leftShoulder: { low: null, high: 'Relax your left arm down by your side' },
    },
    target: {
      ...SHOULDERS, ...STANDING_LEGS,
      leftElbow: { x: 0.40, y: 0.50 }, rightElbow: { x: 0.70, y: 0.18 },
      leftWrist: { x: 0.38, y: 0.66 }, rightWrist: { x: 0.78, y: 0.06 },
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
  { id: 'salute-1', moveId: 'salute', start: 0, end: 2.5 },
  { id: 'heart-1', moveId: 'heart', start: 2.5, end: 5 },
  { id: 'hips-1', moveId: 'hips', start: 5, end: 7.5 },
  { id: 'clap-1', moveId: 'clap', start: 7.5, end: 10 },
  { id: 'open-1', moveId: 'open', start: 10, end: 12.5 },
  { id: 'wave-1', moveId: 'wave', start: 12.5, end: 15 },
  { id: 'salute-2', moveId: 'salute', start: 15, end: 17.5 },
  { id: 'hips-2', moveId: 'hips', start: 17.5, end: 20 },
  { id: 'heart-2', moveId: 'heart', start: 20, end: 22.5 },
  { id: 'wave-2', moveId: 'wave', start: 22.5, end: 25 },
  { id: 'clap-2', moveId: 'clap', start: 25, end: 27.5 },
  { id: 'open-2', moveId: 'open', start: 27.5, end: 30 },
];

export default {
  id: 'ndp2020-everything-i-am',
  title: 'Everything I Am (NDP 2020)',
  audioSrc,
  timeline: TIMELINE,
  moves: DANCE_MOVES,
};
