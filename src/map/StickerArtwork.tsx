import type { ReactNode } from "react";

// A shared ink and paper palette keeps the material changes legible across the set.
const cream = "#f7f2e3";
const paper = "#e9e1cc";
const kraft = "#d0a878";
const darkKraft = "#b38053";
const paleKraft = "#e8c9a1";
const sage = "#aabca1";
const moss = "#668064";
const forest = "#334f43";
const water = "#acd0dc";
const lilac = "#c9b7d8";
const rose = "#a14b71";
const clay = "#b86d50";
const paleClay = "#e4b095";
const ochre = "#dfb36a";

function Detail({ d, tone = forest }: { d: string; tone?: string }) {
  return <path d={d} fill="none" stroke={tone} strokeWidth="1.15" />;
}

function Sheet({ color = cream, printed = false }: { color?: string; printed?: boolean }) {
  return (
    <>
      <path d="M0 0h28l10 10v40H0Z" fill={color} />
      <path d="M28 0v10h10" fill={paper} />
      {printed && <Detail d="M7 17h22M7 23h22M7 29h14M7 38h22M7 43h9" />}
    </>
  );
}

function Fibre({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="none" fill={darkKraft} opacity=".8">
      <path d="m0 2 3-2 2 1-3 2Zm9 4 4-1 1 2-4 1Zm5-7 3-1 1 1-3 2Zm6 5 4 2-1 1-4-2ZM6 9l3 1-1 1-3-1Z" />
    </g>
  );
}

function Arrow({ d, color = moss }: { d: string; color?: string }) {
  return <path d={d} fill="none" stroke={color} strokeWidth="2.8" />;
}

function Cycle({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Arrow d="M3 19C8 4 27-1 39 10m-1-7 1 7-7 1m7 13C35 39 15 46 3 33m1 7-1-7 7-1" color={rose} />
    </g>
  );
}

function Box({ open = false }: { open?: boolean }) {
  return (
    <>
      <path d="m10 38 48-20 49 20v35L59 91 10 73Z" fill={paleKraft} />
      <path d="m59 57 48-19v35L59 91Z" fill={kraft} />
      {open ? (
        <>
          <path d="m10 38 48-20 49 20-48 19Z" fill={darkKraft} />
          <path d="m10 38 48-20-9-16L2 24Zm48-20 49 20 10-14L69 2Z" fill={paleKraft} />
          <path d="m10 38 49 19-10 16L1 54Zm49 19 48-19 10 15-49 20Z" fill={paleKraft} />
        </>
      ) : (
        <>
          <path d="m10 38 48-20 49 20-48 19Z" fill={paleKraft} />
          <path d="m34 28 7-3 49 19v12l-7 3V47Z" fill={cream} />
          <path d="m18 51 18 7v11l-18-7Z" fill={cream} />
          <Detail d="m21 55 11 4m-11 0 7 3" />
        </>
      )}
      <Detail d="m65 83 35-13" tone={darkKraft} />
    </>
  );
}

function Bin({ fill = sage }: { fill?: string }) {
  return (
    <>
      <path d="M31 45h58l-7 37H38Z" fill={fill} />
      <path d="M27 43h66v9H27Z" fill={cream} />
      <Detail d="M43 59l3 16m9-16 1 16m9-16-1 16m12-16-3 16" />
    </>
  );
}

function Lamp() {
  return (
    <>
      <path d="M60 11v12" strokeWidth="2" />
      <ellipse cx="60" cy="72" rx="34" ry="9" fill={ochre} />
      <path d="M44 24c7-5 25-5 32 0l18 48c-15 12-52 12-68 0Z" fill={paleKraft} />
      <path d="M48 23c7-3 18-4 24-1l9 49c-10 5-22 6-32 4Z" fill={cream} stroke="none" />
      <path d="M26 72c18-6 49-6 68 0-10 13-57 13-68 0Z" fill={ochre} />
      <path d="M32 74c14-4 40-4 56 0-8 6-43 7-56 0Z" fill={paleKraft} stroke="none" />
      <Detail d="M44 29 31 66m25-38-5 37m19-37 7 38m1-32 12 32" tone={darkKraft} />
      <Fibre x={42} y={40} />
      <Fibre x={56} y={56} />
    </>
  );
}

function Bulb() {
  return (
    <>
      <path d="M54 77h13l-2 6h-9Z" fill={forest} />
      <path d="M51 61h18v16H51Z" fill={sage} />
      <path d="M43 40a17 17 0 0 1 34 0c0 11-8 14-8 21H51c0-7-8-10-8-21Z" fill={cream} />
      <path d="M47 37c2-8 8-12 15-11" fill="none" stroke="#fffef9" strokeWidth="3" />
      <Detail d="M52 66h16m-16 5h16m-14-17h12m-9-8h6v8h-6Z" />
      <Arrow d="M60 13v-6m21 15 5-5m-47 5-5-5m52 24h7m-59 0h-7" color={darkKraft} />
    </>
  );
}

const bags = (
  <>
    <path
      d="M34 42V29c0-9 5-14 11-14s11 5 11 14v13m9 0V30c0-9 4-13 10-13s10 4 10 13v12"
      fill="none"
      stroke={darkKraft}
      strokeWidth="2.5"
    />
    <path d="m55 36 33-1 6 46-40 4Z" fill={kraft} />
    <path d="m24 34 45-4 3 54-51 3Z" fill={paleKraft} />
    <path d="m62 31 7-1 3 54-6 1Z" fill={darkKraft} />
    <path d="M35 40v-9c0-8 5-12 10-12s10 4 10 12v7" fill="none" stroke={forest} strokeWidth="1.9" />
    <Detail d="m26 77 36-3m-33-8 1-13m48 26 10-2" tone={darkKraft} />
    <Fibre x={31} y={64} />
  </>
);

const restaurant = (
  <>
    <path d="M33 54h54v29H33Z" fill={cream} />
    <path d="M30 50h60v8H30Z" fill={paleClay} />
    <path d="m37 39-7 11h60l-7-11Zm4-14h38v14H41Z" fill={paleClay} />
    <path d="M40 61h21v12H40Zm29 0h10v22H69Z" fill={water} />
    <path d="M46 34c0-5 5-7 14-7s14 2 14 7Zm2 2h24" fill={ochre} />
    <Detail d="M43 40 39 50m14-10-2 10m12-10 2 10m9-10 5 10m-28 11v12" />
  </>
);

const delivery = (
  <>
    <rect x="25" y="23" width="62" height="43" rx="4" fill={sage} />
    <path d="M31 29h50v31H31Z" fill={cream} />
    <path d="m18 72 7-6h62l7 6v6H18Z" fill={moss} />
    <path d="m44 40 12-6 12 6v11l-12 5-12-5Z" fill={paleKraft} />
    <Detail d="m44 40 12 5 12-5m-12 5v10m-5-18 12 5m-38 31h61" />
    <path d="m71 51 13 9-6 1-3 6Z" fill={forest} />
  </>
);

const deliveryTruck = (
  <>
    <path d="M25 31c13-1 36-1 49 1l1 39H24Z" fill={paleKraft} />
    <path d="M75 45h13l10 13 1 13H74Z" fill={sage} />
    <path d="M80 49h6l7 10H80Z" fill={water} />
    <path d="m40 47 10-5 10 4 1 10-10 5-11-5Z" fill={cream} />
    <Detail d="m40 47 11 5 9-6m-9 6v9M31 36c14-1 29-1 39 0" />
    <ellipse cx="38" cy="72" rx="8" ry="8.5" fill={forest} />
    <ellipse cx="85" cy="72" rx="8" ry="8.5" fill={forest} />
    <path d="M37 73h2m45 0h2" stroke={cream} />
    <Arrow d="m14 49-6 1m5 7-9 1m11 7-5 1" color={rose} />
  </>
);

const office = (
  <>
    <g transform="translate(37 24) rotate(-9)">
      <Sheet color={water} />
    </g>
    <g transform="translate(45 31) rotate(9)">
      <Sheet color={paper} />
    </g>
    <g transform="translate(39 27) rotate(-2)">
      <Sheet printed />
    </g>
    <path
      d="M52 37V24a3 3 0 0 1 6 0v14a5 5 0 0 1-10 0V22"
      fill="none"
      stroke={moss}
      strokeWidth="2.4"
    />
  </>
);

const printer = (
  <>
    <path d="M42 14h29l8 8v25H42Z" fill={cream} />
    <Detail d="M70 15v8h7M48 28h21m-21 6h15" />
    <path d="M27 42 34 34h50l9 8v29H27Z" fill={sage} />
    <path d="M27 47h66v24H27Z" fill={moss} />
    <path d="M39 59h42v7H39Z" fill={forest} />
    <path d="m44 63-6 20h45l-7-20Z" fill={cream} />
    <Detail d="M49 69h23m-25 5h15m-32-25h62" />
    <circle cx="84" cy="53" r="2" fill={ochre} stroke="none" />
  </>
);

const packaging = (
  <>
    <path d="m35 27 26-9 23 10v53l-27 8-22-9Z" fill={paleKraft} />
    <path d="m57 37 27-9v53l-27 8Z" fill={kraft} />
    <path d="m35 27 26-9 23 10-27 9Z" fill={cream} />
    <path d="m60 46 21-6v25l-21 7Z" fill={sage} />
    <Detail d="m64 53 13-4m-13 9 11-4m-34-2 10 4m-10 4 10 4m-10 4 8 3" />
    <path d="m44 24 19 10 9-3-20-10Z" fill={paper} />
  </>
);

const collection = (
  <>
    <path d="m35 53-2-24 24-4 3 24Z" fill={paleKraft} />
    <path d="m49 52 4-35 25 4-4 31Z" fill={cream} />
    <path d="m67 52 11-22 13 6-8 16Z" fill={kraft} />
    <Detail d="m59 26 10 2m-11 3 12 2m-11 3 6 1" />
    <Bin />
    <Arrow d="M24 18c-2 6-2 13 0 19m-5-5 5 5 5-5" color={rose} />
  </>
);

const sorting = (
  <>
    <path d="M53 12h14v19H53Z" fill={paper} />
    <Detail d="M56 18h8m-8 4h8" />
    <Arrow d="M60 32v8m0 0-28 1-1 9m-4-4 4 4 4-4m25-6 28 1 1 9m-4-4 4 4 4-4" color={rose} />
    <path d="M21 60h21l-2 20H23Z" fill={kraft} />
    <path d="m45 60 5-16 20 5-2 14Z" fill={cream} />
    <path d="M48 60h23l-2 20H50Z" fill={sage} />
    <path d="m82 59 3-7 7 4 5 4" fill={paleClay} />
    <path d="M77 60h23l-2 20H79Z" fill={paleClay} />
    <Detail d="M27 68h9m19 0h9m21 0h8" />
  </>
);

const pulp = (
  <>
    <path d="M23 53h74c-2 15-12 28-30 30H53C35 82 25 68 23 53Z" fill={sage} />
    <ellipse cx="60" cy="53" rx="37" ry="13" fill={cream} />
    <path
      d="M29 55c8-7 10-2 16-7s9-2 14 1 12-3 16-4 10 2 16 10c-11 9-49 11-62 0Z"
      fill={paleKraft}
    />
    <Fibre x={39} y={52} />
    <Fibre x={61} y={54} />
    <path d="m61 49 23-25c3-4 8 0 5 4L65 53c-3 3-7-1-4-4Z" fill={darkKraft} />
    <Detail d="M32 65c4 7 10 11 19 13" />
  </>
);

const shredding = (
  <>
    <path d="M22 48c11-4 25-7 38-10l16 31c-11 6-24 9-40 12Z" fill={paleKraft} />
    <path d="m47 41 13-4 4 12-10 6Z" fill={cream} />
    <path d="m58 38-16-20c12 5 24 13 34 21l11 14-5 6-15-12-21 9Z" fill={water} />
    <path d="m61 38 11-20 6 4-10 18-1 7" fill={paper} />
    <path d="M75 15c7-3 11 2 10 8-1 5-6 10-11 9-5-2-5-7-2-12Z" fill={lilac} />
    <path d="M85 49c6-2 12 2 13 8 1 6-2 11-8 10-6-1-10-5-9-10Z" fill={lilac} />
    <ellipse cx="77" cy="23" rx="3" ry="4" fill={cream} />
    <ellipse cx="90" cy="58" rx="3" ry="4" fill={cream} />
    <path d="m25 31 4-6 6 3-3 6Zm10-9 5-7 4 3-3 6Zm-19 3 3-6 4 1-1 6Z" fill={kraft} />
    <Arrow d="m18 43-5-2m8 9-5 2" color={rose} />
  </>
);

const soaking = (
  <>
    <path d="M30 39h60l-6 39H36Z" fill={cream} />
    <path d="M33 52c12-5 15 1 26 1s16-6 28-1l-4 24H37Z" fill={water} />
    <path d="m41 61 10-8 12 4-7 10Zm22 6 9-8 7 4-4 8Z" fill={paper} />
    <path d="M27 37c18-1 46-1 66 0v5c-23 1-46 1-66 0Z" fill={lilac} />
    <path d="M58 15c1 6 6 9 6 13a6 6 0 0 1-12 0c0-4 5-8 6-13Z" fill={water} />
    <Detail d="M37 50h9m28-2h9" />
    <Arrow d="m41 28-5-3m37 3 5-4" color={rose} />
  </>
);

const blender = (
  <>
    <path d="M75 29h10c11 0 10 22-1 22h-9v-7h7c4 0 4-8 0-8h-7Z" fill={paper} />
    <path d="M39 24h41l-5 42H46Z" fill={water} />
    <path d="M42 43c10-2 17 6 25 1l11-5-3 26H46Z" fill={paleKraft} />
    <path d="M36 21c14-1 34-1 47 0v6c-13-1-33-1-47 0Zm8 48h33l5 14c-14 1-31 1-43 0Z" fill={moss} />
    <path d="M47 64h26v6H47Z" fill={forest} />
    <path d="M50 30h7m-6 6h5m-3 23 13-3m-6 4 2-5" fill="none" strokeWidth="1.2" />
    <Fibre x={48} y={49} />
    <circle cx="60" cy="76" r="3" fill={ochre} />
    <Arrow d="m28 35-4-3m4 13-5 1m71-7 5-3m-6 14 5 2" color={rose} />
  </>
);

const molding = (
  <>
    <path d="m25 43 44-18 28 16-41 27-31-18Z" fill={kraft} />
    <path d="m25 43 44-18 28 16-41 22Z" fill={paleKraft} />
    <path d="m35 44 33-14 19 11-31 16Z" fill={water} />
    <Detail d="m42 42 18 10m-12-13 18 10m-12-12 18 9m-11-12 18 9m-34 6 30-15m-24 18 31-15" />
    <path d="m44 44 18-8 7 2 8 5-19 10-8-2Z" fill={cream} />
    <Fibre x={49} y={44} />
    <path
      d="M39 64c-1 4-4 6-4 9a4 4 0 0 0 8 0c0-3-3-5-4-9Zm19 7c-1 4-4 6-4 9a4 4 0 0 0 8 0c0-3-3-5-4-9Z"
      fill={water}
    />
    <Arrow d="M32 31c-3 0-6 2-7 4m-4-8-4 4" color={rose} />
  </>
);

const recycledPaper = (
  <>
    <path d="m29 46 8-20 16 2 21-7 18 7 2 29-7 15-16-1-21 10-20-5Z" fill={kraft} />
    <path d="m25 46 6-20 16 1 21-8 20 6-1 16 9 16-6 12-18-1-24 9-23-6Z" fill={cream} />
    <path
      d="M34 35c10 2 17-1 24-4m-27 28 3 6 11 2m31-30 5 6 2 12"
      stroke={paleKraft}
      strokeWidth="1.4"
      fill="none"
    />
    <Fibre x={35} y={45} />
    <Fibre x={53} y={54} />
    <Fibre x={51} y={34} />
    <Arrow d="m94 19 2-5m3 12 6-2m-7 9 6 2" color={rose} />
  </>
);

const compression = (
  <>
    <path d="M32 84V29h56v55h-6V35H38v49Z" fill={moss} />
    <path d="M28 80h64v7H28Z" fill={sage} />
    <path d="M57 17h6v38h-6Z" fill={water} />
    <path d="M46 18h28v5H46Zm-3 36h34v8H43Z" fill={forest} />
    <path d="M43 69h35v9H43Z" fill={paleKraft} />
    <Detail d="M46 72h29m-29 3h29m-18-35h6m-6 4h6m-6 4h6" />
    <Arrow d="M48 40v9m-3-3 3 3 3-3m21-6v9m-3-3 3 3 3-3" />
  </>
);

const drying = (
  <>
    <path d="M27 39h66v39H27Z" fill={sage} />
    <Detail d="M33 47h54m-54 7h54m-54 7h54m-54 7h54m-46-25v31m12-31v31m14-31v31m12-31v31" />
    <path d="m37 43 8-2 13 1 22 1 2 16-2 11-14 2-13-2-15 1-3-13Z" fill={paleKraft} />
    <Fibre x={43} y={51} />
    <Fibre x={57} y={59} />
    <Arrow d="M47 35c-5-7 5-9 0-16m13 16c-5-7 5-9 0-16m13 16c-5-7 5-9 0-16" />
    <Detail d="M30 79v5m60-5v5" />
  </>
);

const texture = (
  <>
    <path d="m27 39 42-8 15 9-2 33-40 10-17-9Z" fill={paleKraft} />
    <path d="m28 67 15 9 38-9m-53 5 15 8 38-9" fill="none" stroke={darkKraft} />
    <Fibre x={30} y={51} />
    <Fibre x={44} y={61} />
    <path d="m74 56 19 18 5-5-18-19Z" fill={moss} />
    <circle cx="66" cy="43" r="21" fill={sage} />
    <circle cx="66" cy="43" r="17" fill={cream} />
    <Fibre x={54} y={40} />
    <Fibre x={52} y={45} />
    <Fibre x={56} y={32} />
  </>
);

const strength = (
  <>
    <path d="M28 78h20V63H28Zm44 0h20V63H72Z" fill={sage} />
    <path d="M22 54h76v9H22Z" fill={paleKraft} />
    <path d="M24 58h72" stroke={darkKraft} />
    <path d="M48 54l3-17h18l3 17Z" fill={moss} />
    <path d="M55 37v-4a5 5 0 0 1 10 0v4" fill="none" />
    <Arrow d="M60 10v12m-5-5 5 5 5-5" />
    <Detail d="M32 72h12m32 0h12" />
  </>
);

const reuse = (
  <>
    <path d="m40 32 15-5 24 9v37l-15 6-24-9Z" fill={paleKraft} />
    <path d="m64 42 15-6v37l-15 6Z" fill={kraft} />
    <path d="m40 32 15-5 24 9-15 6Z" fill={cream} />
    <Detail d="m46 48 12 4m-12 4 12 4m-12 4 7 3" />
    <Arrow d="M27 47C25 23 46 12 63 13l-5-5m5 5-5 5m35 31c4 18-6 35-25 38m5 4-5-4 4-6" />
  </>
);

const artwork = (
  <>
    <path d="M33 20h54v64H33Z" fill={kraft} />
    <path d="M39 26h42v52H39Z" fill={cream} />
    <path d="M43 68c5-15 10-25 19-25 6 0 10 7 15 8v21H43Z" fill={sage} stroke="none" />
    <path d="M47 73c6-17 15-22 29-18v18Z" fill={forest} stroke="none" />
    <circle cx="54" cy="39" r="7" fill={paleClay} stroke="none" />
    <path d="m43 69 5-8 4 2 4-7 6 1 2-4 11 2" fill="none" stroke={darkKraft} />
    <Fibre x={47} y={64} />
  </>
);

const interiors = (
  <>
    <path d="M30 77h63v7H30Z" fill={paleKraft} />
    <path d="M42 31h10v14c10 7 14 19 6 32H36c-7-12-4-24 6-32Z" fill={paper} />
    <ellipse cx="47" cy="31" rx="5" ry="2" fill={darkKraft} />
    <path d="M69 53h21c0 15-5 24-11 24s-11-9-10-24Z" fill={sage} />
    <ellipse cx="79" cy="53" rx="11" ry="4" fill={moss} />
    <Detail
      d="M42 50c-3 7-4 14-1 21m6-22c-3 9-3 17-1 23m6-21c3 8 2 16 0 21m20-12c2 5 4 8 6 10"
      tone={darkKraft}
    />
  </>
);

const merchandise = (
  <>
    <path d="M32 43h42l-3 37H34Z" fill={sage} />
    <path d="M38 34h39l-4 9H32Z" fill={forest} />
    <path d="M43 51h21l-1 19H42Z" fill={paper} />
    <path d="m72 52 13-9 11 5 4 12-17 17-13-12Z" fill={paleKraft} />
    <circle cx="84" cy="51" r="2" fill={cream} />
    <path d="M84 51c-15-22-28-27-29-9" fill="none" stroke={moss} strokeWidth="1.5" />
    <Detail d="M46 57h14m-14 5h9m28 5 8-8" />
  </>
);

const cardboard = (
  <>
    <path d="m22 42 50-16 26 15v13L48 71 22 56Z" fill={paleKraft} />
    <path d="m22 55 26 15 50-16v11L48 82 22 67Z" fill={darkKraft} />
    <path d="m22 42 26 15 50-16v12L48 70 22 55Z" fill={kraft} />
    <path
      d="m23 48 3-1 4 6 4-1 4 6 5-1 4 6 5-5 6 1 6-5 5 1 7-5 5 1 6-5 5 1 5-5"
      fill="none"
      stroke={cream}
      strokeWidth="2"
    />
    <Detail d="M48 71v10m-19-21 13 8m13 4 39-13" />
  </>
);

const printing = (
  <>
    <g transform="translate(34 26) rotate(-11)">
      <Sheet color={paper} />
    </g>
    <g transform="translate(47 22) rotate(9)">
      <Sheet printed />
    </g>
    <path d="M29 73 60 58l33 12-34 15Z" fill={cream} />
    <Detail d="m36 75 23 8 28-12m-39-2 14-6m-9 8 14-6m-8 8 10-4" />
  </>
);

const dyeing = (
  <>
    <path d="m23 61 20-12 18 9-18 15Z" fill={paper} />
    <path d="m36 68 21-13 20 10-21 16Z" fill={sage} />
    <path d="m49 73 22-13 23 10-22 16Z" fill={paleClay} />
    <path d="m68 43 12-15 5 4-13 15Z" fill={cream} />
    <path d="m78 29 8-9a5 5 0 0 1 7 6l-8 9Z" fill={forest} />
    <path d="M65 49c-1 5-6 9-6 13a5 5 0 0 0 10 0c0-4-4-8-4-13Z" fill={clay} />
    <Detail d="m54 75 18 8 17-12" tone={clay} />
  </>
);

const flammability = (
  <>
    <path d="m60 16 35 62a4 4 0 0 1-4 6H29a4 4 0 0 1-4-6Z" fill={paleClay} />
    <path d="m60 26 28 51H32Z" fill={cream} />
    <path
      d="M60 44c4 7 9 10 9 17a9 9 0 0 1-18 0c0-4 3-7 5-11 0 3 1 4 2 5 3-4 3-7 2-11Z"
      fill={clay}
    />
    <path d="M60 61c3 4 3 7 0 8-3 0-4-4 0-8Z" fill={ochre} stroke="none" />
  </>
);

const use = (
  <>
    <path d="M19 77h82v7H19Z" fill={kraft} />
    <path d="M28 51l32 8 31-8v24l-31 7-32-7Z" fill={paper} />
    <path
      d="M29 46c12-4 22 0 31 8v26c-8-7-19-10-31-8Zm62 0c-13-4-22 0-31 8v26c8-7 19-10 31-8Z"
      fill={cream}
    />
    <Detail d="M36 54c8-1 13 2 18 5m-18 1c8-1 13 2 18 5m12-6c6-4 11-5 17-5m-17 11c6-4 11-5 17-5" />
    <path d="M42 29h36l-9-12H51Z" fill={ochre} />
    <Detail d="M60 13v4M50 34l-5 5m15-5v8m10-8 5 5" tone={darkKraft} />
  </>
);

const repair = (
  <>
    <path d="m26 35 26-13 14 11-2 12 8 7-1 11 15 10-26 13-32-14Z" fill={paleKraft} />
    <path d="m52 22 31 13 3 38-15-10 1-11-8-7 2-12Z" fill={paper} />
    <path d="m56 49 12-6 9 5-11 13-13-4Z" fill={sage} />
    <path d="m63 47 7 9m-5-10 7 8" stroke={moss} />
    <path d="m78 42 16-15a3 3 0 0 1 4 4L82 46Z" fill={forest} />
    <path d="m81 46-7 4 4-8Z" fill={cream} />
    <Detail d="m33 61 15 7m-13-17 19 7" tone={darkKraft} />
  </>
);

const recovery = (
  <>
    <path d="m45 25 20-8 15 10-18 9Z" fill={paleKraft} />
    <path d="m46 29 16 10 17-8v12l-19 9-15-9Z" fill={paper} />
    <path d="m43 60 17 6 13-6v18L60 83 43 77Z" fill={paleKraft} />
    <path d="m43 60 17-8 13 8-13 6Z" fill={cream} />
    <Arrow d="M31 37c-7 8-7 20 1 29m-7-2 7 2 1-7m56 1c6-9 6-19-1-28m7 2-7-2-1 7" />
    <Detail d="M60 66v17" />
  </>
);

const reprocessing = (
  <>
    <path d="m44 48 6 7-8 5-10-6Zm-15-8 7-6 7 5-4 8Zm1 23 6-4 8 10-9 4Z" fill={kraft} />
    <path d="m69 49 18-8 13 6-19 10-13-6Zm-2 9 14 7 20-10v8l-20 10-14-7Z" fill={cream} />
    <path
      d="M44 36c8-13 18-16 31-10m-2-6 2 6-6 4m6 45c-8 8-18 10-29 6m1 6-1-6 6-2"
      fill="none"
      stroke={moss}
      strokeWidth="2.2"
    />
    <Fibre x={71} y={47} />
  </>
);

const disposal = (
  <>
    <path d="M42 39h36l-4 44H46Z" fill={paper} />
    <path d="M38 33h44v7H38Zm15-5h14v5H53Z" fill={sage} />
    <Detail d="M50 49l2 25m8-25v25m10-25-2 25" />
    <circle cx="84" cy="66" r="11" fill={paleClay} />
    <path d="m80 62 8 8m0-8-8 8" stroke={clay} strokeWidth="2" />
  </>
);

export const artworkByNode: Record<string, ReactNode> = {
  central: (
    <>
      <g transform="translate(44 28) rotate(5)">
        <Sheet />
      </g>
      <Fibre x={50} y={51} />
      <Cycle x={24} y={24} scale={1.75} />
    </>
  ),
  food: bags,
  delivery: deliveryTruck,
  work: office,
  school: printer,
  merchandise,
  collection_sorting: sorting,
  diy_recycling: pulp,
  applications: interiors,
  final_project: <Lamp />,
  recirculation: reprocessing,
  brown_bags: bags,
  mcdonalds: restaurant,
  amazon: delivery,
  amazon_boxes: (
    <g transform="translate(5 1) scale(.92)">
      <Box />
    </g>
  ),
  office_paper: office,
  print_center: printer,
  product_packaging: packaging,
  material_collection: collection,
  sorting,
  paper_pulp: pulp,
  shredding,
  soaking,
  blending: blender,
  molding,
  compression,
  drying,
  recycled_paper: recycledPaper,
  texture,
  structural_strength: strength,
  direct_reuse: reuse,
  artwork,
  interior_objects: interiors,
  recycled_merchandise: merchandise,
  sample_a: cardboard,
  sample_b: printing,
  dyeing,
  final_lampshade: <Lamp />,
  led_source: <Bulb />,
  flammability,
  product_use: use,
  repair,
  material_recovery: recovery,
  reprocessing,
  final_disposal: disposal,
};
