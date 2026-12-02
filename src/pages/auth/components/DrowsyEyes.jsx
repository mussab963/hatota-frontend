
import { useId } from "react";

const eyes = [
  {
    id: "left",
    left: "492.2 286.7",
    right: "505.5 286.8",

    top: "C 492 281.5 496.4 276.9 500.2 277.8 C 504.5 278.4 506.5 282.4 505.5 286.8",

    bottom: "C 491.8 290.6 495.8 293 499 293 C 502.4 293.2 505.4 291 505.5 286.8",

    upper: [
      "C 506.5 282.4 504.5 278.4 500.2 277.8 C 496.4 276.9 492 281.5 492.2 286.7",
      "C 504.2 284.9 501.6 284.1 499.3 284.4 C 496.6 284.5 493.5 285.5 492.2 286.7",
      "C 503.7 289.6 501.5 290.2 499 290 C 496 289.8 493.7 288.8 492.2 286.7",
    ],

    lower: [
      "C 505.4 291 502.4 293.2 499 293 C 495.8 293 491.8 290.6 492.2 286.7",
      "C 505 290.2 502.1 292.2 499 292 C 495.9 291.8 493 289.8 492.2 286.7",
      "C 503.7 289.6 501.5 290.2 499 290 C 496 289.8 493.7 288.8 492.2 286.7",
    ],

    y1: 278,
    y2: 293,
    colors: ["#F68F6C", "#EC8767", "#E17264"],
    delay: "0s",
  },

  {
    id: "right",
    left: "519 293.2",
    right: "535.7 293.9",

    top: "C 518.6 289 523 283.7 527.4 284.3 C 532.1 284.7 536.5 288.7 535.7 293.9",

    bottom: "C 518.8 297.1 523.2 299.6 527.8 299.8 C 532.6 300 535.8 297.9 535.7 293.9",

    upper: [
      "C 536.5 288.7 532.1 284.7 527.4 284.3 C 523 283.7 518.6 289 519 293.2",
      "C 533.2 291.6 529.2 290.7 526.2 290.8 C 523.5 290.7 520.5 291.5 519 293.2",
      "C 533.4 296.7 530.1 297.5 526.5 296.9 C 523.3 296.4 520.5 295 519 293.2",
    ],

    lower: [
      "C 535.8 297.9 532.6 300 527.8 299.8 C 523.2 299.6 518.8 297.1 519 293.2",
      "C 535.1 297.6 531.9 299.1 527.6 299 C 523.5 298.7 520.1 296.2 519 293.2",
      "C 533.4 296.7 530.1 297.5 526.5 296.9 C 523.3 296.4 520.5 295 519 293.2",
    ],

    y1: 284,
    y2: 300,
    colors: ["#FDA56F", "#F39A70", "#DD7562"],
    delay: "0.06s",
  },
];

const duration = "12s";

function createCycle(frames) {
  return [0, 0, 1, 2, 2, 1, 0, 0]
    .map((index) => frames[index])
    .join(";");
}

function LidMotion({ frames, delay }) {
  return (
    <animate
      attributeName="d"
      values={createCycle(frames)}
      keyTimes="0;0.28;0.39;0.52;0.65;0.75;0.86;1"
      keySplines="
        0 0 1 1;
        0.42 0 0.75 0.75;
        0.25 0.25 0.58 1;
        0 0 1 1;
        0.42 0 0.75 0.75;
        0.25 0.25 0.58 1;
        0 0 1 1
      "
      calcMode="spline"
      begin={delay}
      dur={duration}
      repeatCount="indefinite"
    />
  );
}

function Eye({ eye }) {
  const gradientId = useId();

  const upperFrames = eye.upper.map(
    (curve) => `M ${eye.left} ${eye.top} ${curve} Z`
  );

  const lowerFrames = eye.lower.map(
    (curve) => `M ${eye.left} ${eye.bottom} ${curve} Z`
  );

  const lashFrames = eye.upper.map(
    (curve) => `M ${eye.right} ${curve}`
  );

  return (
    <g opacity="0">
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1={eye.y1}
          x2="0"
          y2={eye.y2}
        >
          <stop offset="0%" stopColor={eye.colors[0]} />
          <stop offset="55%" stopColor={eye.colors[1]} />
          <stop offset="100%" stopColor={eye.colors[2]} />
        </linearGradient>
      </defs>

      {/* Smooth appearance and disappearance */}
      <animate
        attributeName="opacity"
        values="0;0;1;1;0;0"
        keyTimes="0;0.28;0.31;0.83;0.86;1"
        begin={eye.delay}
        dur={duration}
        repeatCount="indefinite"
      />

      {/* Upper eyelid */}
      <path
        d={upperFrames[0]}
        fill={`url(#${gradientId})`}
      >
        <LidMotion
          frames={upperFrames}
          delay={eye.delay}
        />
      </path>

      {/* Lower eyelid */}
      <path
        d={lowerFrames[0]}
        fill={`url(#${gradientId})`}
      >
        <LidMotion
          frames={lowerFrames}
          delay={eye.delay}
        />
      </path>

      {/* Moving eyelash */}
      <path
        d={lashFrames[0]}
        fill="none"
        stroke="#713A2B"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.9"
      >
        <LidMotion
          frames={lashFrames}
          delay={eye.delay}
        />
      </path>
    </g>
  );
}

export default function DrowsyEyes() {
  return (
    <svg
      viewBox="0 0 720 512"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden"
    >
      {eyes.map((eye) => (
        <Eye key={eye.id} eye={eye} />
      ))}
    </svg>
  );
}
