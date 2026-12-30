"use client";

import { useState } from "react";
import { playClickSound } from "./sound";
import styles from "./DesktopSketch.module.css";

const expressions = ["a smile", "a heart", "a terminal prompt", "a wink"];

function Screen({ face }: { face: number }) {
  return (
    <g transform="matrix(1 .09 -.025 1 152 120)" fill="#fffef4" stroke="none">
      {face === 1 ? (
        <path d="M31 24h7v-7h21v7h7v7h7v-7h7v-7h21v7h7v28h-7v7h-7v7h-7v7h-7v7h-7v7h-7v-7h-7v-7h-7v-7h-7v-7h-7v-7h-7z" />
      ) : face === 2 ? (
        <path d="M27 25h9v8h9v8h9v8h9v8h-9v8h-9v8h-9v8h-9v-9h8v-8h9v-8h9v-6h-9v-8h-9v-8h-8zM71 73h38v8H71z"/>
      ) : (
        <>
          <path className={styles.eye} d="M43 25h10v23H43z" />
          {face === 3
            ? <path d="M81 38h21v8H81z" />
            : <path className={styles.eye} d="M87 25h10v23H87z" />}
          <path d="M36 58h8v8h9v7h34v-7h9v-8h8v10h-8v7h-9v6H53v-6h-9v-7h-8z" />
        </>
      )}
    </g>
  );
}

export default function DesktopSketch() {
  const [face, setFace] = useState(0);
  return (
    <button
      type="button"
      aria-label={`Retro computer showing ${expressions[face]}. Change its expression`}
      className={styles.sketch}
      onClick={() => {
        playClickSound();
        setFace((previous) => (previous + 1) % expressions.length);
      }}
    >
      <svg viewBox="0 0 500 390" fill="none" stroke="#1c2030" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <defs>
          <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(31)">
            <path d="M1 0V5" strokeWidth="1.1" />
          </pattern>
          <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r=".85" fill="#1c2030" stroke="none" />
          </pattern>
          <pattern id="scan" width="3" height="3" patternUnits="userSpaceOnUse">
            <path d="M0 1h3" stroke="#111c58" opacity=".27" strokeWidth="1"/>
          </pattern>
        </defs>

        {/* Pencil shadows and cables */}
        <g className={styles.cables}>
        <path fill="url(#hatch)" stroke="none" d="m54 338 86-49-40-7 133-51 209 28-45 24-96 27 95 25-66 22-85-10-25 32z"/>
        <path strokeWidth="3.4" d="M378 234c32-3 56-6 74 7 25 18-2 44-32 37-24-6-4-28 20-18 27 12 37 39-2 49-31 8-68-11-87 12M135 247c-32-10-66 1-62 20s40 8 28-6c-10-12-45 3-46 22-1 11 8 16 30 27"/>
        <path strokeWidth="1.5" d="M395 222q47-3 56 6M56 265l-5 6m-2 5-1 6"/>

        </g>

        {/* The computer case */}
        <path fill="#222638" d="m139 262 171 12 66-44 1 25-79 51-164-24z" />
        <path fill="#eeede4" d="m137 264 160 20-2 17-158-21z" />
        <path fill="#fefdf5" d="m125 69 88-26q6-2 16-1l149 12q10 0 13 7l-87 44z"/>
        <path d="m152 70 69-21 144 11m-198 9 55-16 79 6" strokeWidth="1.2" />
        <path fill="#d4d6e0" d="m294 89 90-33q8-1 8 10l-4 171q0 10-9 14l-81 45z" />
        <path fill="url(#hatch)" stroke="none" d="m294 89 90-33q8-1 8 10l-4 171q0 10-9 14l-81 45z" />
        <path fill="#f8f7ee" d="m299 86 18-6q7-1 7 11l-4 183q0 11-9 15l-14 7z"/>
        <path d="m318 91-4 186q0 6-4 9m74-221-4 173q0 6-5 9" strokeWidth="1.4" />
        <path d="m332 147 40-18m-40 24 40-18m-41 24 41-18m-41 25 41-19" strokeWidth="2.1" />
        <path d="m330 251 42-22m-42 16 42-22m-42 16 42-22m-42 16 42-22m-42 16 42-22m-42 16 42-22" strokeWidth="3.4" />
        <path fill="#fffef5" d="M115 82q0-16 16-14l162 15q15 1 15 16l-4 185q0 15-14 13l-165-21q-12-2-12-15z" strokeWidth="3.5" />
        <path d="M121 87q0-14 11-13l158 15m11 19-4 170q0 14-12 12l-157-20" strokeWidth="1.35" />
        <path fill="url(#dots)" stroke="none" d="m119 245 9 17 165 21-3 9-167-19-8-9z"/>

        {/* Bevel and glass */}
        <path fill="#cbcddd" d="M130 103q0-13 13-12l135 12q13 1 13 15l-2 111q0 12-13 11l-134-15q-13-1-13-14z" />
        <path fill="url(#hatch)" d="m130 103 7-11 142 12 6 4-18 21-112-3-22 90-4-6z" stroke="none" />
        <path fill="#1c2030" d="M140 118q1-16 18-15l112 10q14 2 15 17l-2 92q-1 12-15 11l-115-13q-14-2-14-17z"/>
        <path fill="#345bfa" d="M146 123q1-14 16-13l106 10q11 2 11 16l-2 78q0 14-15 12l-104-11q-14-2-14-16z"/>
        <path fill="url(#scan)" stroke="none" d="M146 123q1-14 16-13l106 10q11 2 11 16l-2 78q0 14-15 12l-104-11q-14-2-14-16z"/>
        <path d="M152 141v-11q1-14 15-13l20 2m6 1 9 1" stroke="#fbfbff" opacity=".72" strokeWidth="1.5" />
        <Screen face={face} />
        <path fill="#1c2030" d="m209 253 72 9v4l-72-9z"/>
        <path fill="#345bfa" d="m132 238 14 2v14l-14-2z" strokeWidth="2" />
        <path d="m273 274 7 1m-119-32-1 10m5-9-1 9m5-9-1 10m5-9-1 10m5-9-1 9m5-9-1 10" strokeWidth="1.6"/>

        {/* Keyboard */}
        <g transform="matrix(1 .15 -1.32 .78 99 288)">
          <rect x="0" y="7" width="192" height="52" rx="4" fill="#1c2030"/>
          <rect x="0" y="0" width="192" height="52" rx="4" fill="#fffef5" strokeWidth="2.5"/>
          <rect x="8" y="6" width="176" height="40" rx="2" fill="#232533" strokeWidth="1" />
          {[0, 1, 2, 3].map(row => (
            <g key={row} transform={`translate(10 ${6 + row * 10})`}>
              {Array.from({ length: 14 }, (_, i) => {
                const space = row === 3 && i === 3;
                if (row === 3 && i > 3 && i < 9) return null;
                return <rect key={i} x={i * 12.4} width={space ? 73 : 11} height="7.8" rx="1.4" strokeWidth="1.15" fill={i === 13 && row === 2 ? "#345bfa" : "#fffefa"} />;
              })}
            </g>
          ))}
        </g>
        <path d="m31 331 189 29 70-42-1 8-67 43-191-30z" fill="#d3d5de" strokeWidth="2.5"/>
        <path d="m220 360 2 9m-178-32 117 18" strokeWidth="1.4"/>

        {/* Mouse */}
        <path fill="#fdfcf4" d="M313 321q22-16 42-7 14 5 12 18-2 8-25 17-29 9-41-6-7-11 12-22z"/>
        <path fill="url(#hatch)" d="M300 333q3 18 32 13 27-5 35-21 3 15-30 25-37 8-37-17z" strokeWidth="1.8"/>
        <path d="M316 319q25-2 31 16m-11-11 16-10" strokeWidth="2"/>
        <path d="m338 318 4-2" stroke="#345bfa" strokeWidth="4"/>

        {/* Hand lettering and margin doodles */}
        <g stroke="currentColor" strokeWidth="2.6">
          <path d="M85 68Q51 85 78 128m-17-10 18 12 1-20"/>
          <g transform="translate(9 48) rotate(-13)" strokeWidth="2.3">
            <path d="M11 10C14 1-4 15 3 19 8 22 22 6 20 1S10 19 17 20Q21 21 27 12L28 9Q21 28 38 14M30 3l.4-1M42 11C46 2 28 18 37 20Q42 21 50 11L54 1 47 21Q54 7 60 10L51 15Q55 23 62 18"/>
            <path d="M71 11l-3 10q13-18 9 0 13-20 9-5t14-3q3-8-5-2t2 11q5-1 8-5m7-16-4 13m-1 6-.2 1"/>
          </g>
          <path fill="currentColor" d="M357 8q1 16 15 16-14 2-15 16-2-14-15-16 13-2 15-16ZM65 166q1 13 13 15-12 1-13 14-2-13-13-14 11-2 13-15Z" strokeWidth="1.3" />
          <path d="M442 119q0 18 16 19-16 2-16 19-1-17-16-19 15-1 16-19ZM93 157v12m-6-6h12M415 88v10m-5-5h11M409 349l9 6m-16 2 5 9M234 11l2 14m-19-6 8 9m24-7-3 5"/>
          <path d="m411 192 13-7m-12 15 20-1m-20 10 11 4" strokeWidth="3.5"/>
        </g>
      </svg>
    </button>
  );
}
