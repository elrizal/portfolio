import React, { useId } from "react";

const HEART_PATH =
  "M50 84 C 18 60, 6 44, 6 28 C 6 14, 16 6, 28 6 C 38 6, 46 12, 50 22 C 54 12, 62 6, 72 6 C 84 6, 94 14, 94 28 C 94 44, 82 60, 50 84 Z";

// Traces a heart outline with a travelling spark, then blooms the fill and
// glows. Loops every 4.8s; stays static for users who prefer reduced motion.
export default function HeartReveal({ caption = "", size = 220 }) {
  // useId gives ":r0:"-style ids; colons break url(#...) references.
  const uid = useId().replace(/:/g, "");
  const pathId = `heart-reveal-path-${uid}`;
  const sparkFillId = `heart-reveal-spark-fill-${uid}`;
  const captionId = `heart-reveal-caption-${uid}`;

  return (
    <figure
      className="heart-reveal"
      aria-labelledby={caption ? captionId : undefined}
    >
      <svg
        className="heart-reveal__svg"
        viewBox="0 0 100 100"
        width={size}
        height={size}
        aria-hidden="true"
      >
        <defs>
          <path id={pathId} d={HEART_PATH} pathLength="1" />
          <radialGradient id={sparkFillId}>
            <stop offset="0%" stopColor="#fff" />
            <stop offset="45%" stopColor="#ffd6e8" />
            <stop offset="100%" stopColor="rgba(255, 94, 156, 0)" />
          </radialGradient>
        </defs>
        <g className="heart-reveal__body">
          <use
            className="heart-reveal__fill"
            href={`#${pathId}`}
            fill="#ff4d8d"
          />
          <use
            className="heart-reveal__afterglow"
            href={`#${pathId}`}
            fill="none"
            stroke="#ff6fa5"
            strokeWidth="7"
          />
          <use
            className="heart-reveal__outline"
            href={`#${pathId}`}
            fill="none"
            stroke="#ff5e9c"
            strokeWidth="3"
          />
        </g>
        <circle
          className="heart-reveal__spark"
          cx="0"
          cy="0"
          r="4.5"
          fill={`url(#${sparkFillId})`}
        />
      </svg>
      {caption && <figcaption id={captionId}>{caption}</figcaption>}

      <style jsx>{`
        .heart-reveal {
          display: inline-grid;
          justify-items: center;
          gap: 0.6rem;
          margin: 0;
          color: #f6d6e2;
          font:
            700 0.9rem/1.2 ui-sans-serif,
            system-ui;
        }
        .heart-reveal__svg {
          overflow: visible;
        }
        .heart-reveal__body {
          transform-box: view-box;
          transform-origin: 50px 50px;
          animation: heart-reveal-breathe 4.8s ease-in-out infinite;
        }
        .heart-reveal__outline {
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: heart-reveal-trace 4.8s cubic-bezier(0.45, 0, 0.25, 1)
            infinite;
        }
        .heart-reveal__afterglow {
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          opacity: 0;
          animation: heart-reveal-afterglow 4.8s ease-out infinite;
        }
        .heart-reveal__fill {
          transform-box: view-box;
          transform-origin: 50px 50px;
          transform: scale(0);
          animation: heart-reveal-bloom 4.8s cubic-bezier(0.3, 1.5, 0.5, 1)
            infinite;
        }
        .heart-reveal__spark {
          opacity: 0;
          offset-path: path("${HEART_PATH}");
          offset-distance: 0%;
          offset-rotate: 0deg;
          animation: heart-reveal-spark 4.8s cubic-bezier(0.45, 0, 0.25, 1)
            infinite;
        }
        @keyframes heart-reveal-trace {
          0%,
          2% {
            stroke-dashoffset: 1;
          }
          28% {
            stroke-dashoffset: 0;
          }
          88% {
            stroke-dashoffset: 0;
          }
          94%,
          100% {
            stroke-dashoffset: 1;
          }
        }
        @keyframes heart-reveal-afterglow {
          0%,
          4% {
            opacity: 0;
            stroke-dashoffset: 1;
          }
          10% {
            opacity: 0.5;
          }
          32% {
            opacity: 0.28;
            stroke-dashoffset: 0;
          }
          40%,
          100% {
            opacity: 0;
            stroke-dashoffset: 0;
          }
        }
        @keyframes heart-reveal-spark {
          0%,
          2% {
            opacity: 0;
            offset-distance: 0%;
          }
          6% {
            opacity: 1;
          }
          26% {
            opacity: 1;
            offset-distance: 100%;
          }
          30%,
          100% {
            opacity: 0;
            offset-distance: 100%;
          }
        }
        @keyframes heart-reveal-bloom {
          0%,
          28% {
            transform: scale(0);
          }
          44% {
            transform: scale(1);
          }
          88% {
            transform: scale(1);
          }
          94%,
          100% {
            transform: scale(0);
          }
        }
        @keyframes heart-reveal-breathe {
          0%,
          44% {
            filter: drop-shadow(0 0 6px rgba(244, 63, 126, 0.4));
          }
          62% {
            filter: drop-shadow(0 0 18px rgba(244, 63, 126, 0.75));
          }
          82%,
          100% {
            filter: drop-shadow(0 0 6px rgba(244, 63, 126, 0.4));
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .heart-reveal__body,
          .heart-reveal__outline,
          .heart-reveal__afterglow,
          .heart-reveal__fill,
          .heart-reveal__spark {
            animation: none;
          }
          .heart-reveal__outline,
          .heart-reveal__afterglow {
            stroke-dashoffset: 0;
          }
          .heart-reveal__fill {
            transform: scale(1);
          }
        }
      `}</style>
    </figure>
  );
}
