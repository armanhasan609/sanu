import { useId, useSyncExternalStore } from 'react';
import { Spark, Stars } from './Illustrations.jsx';

const portraitQuery = '(max-width: 620px)';

function subscribePortrait(notify) {
  const query = window.matchMedia(portraitQuery);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
}

function usePortrait() {
  return useSyncExternalStore(subscribePortrait, () => window.matchMedia(portraitQuery).matches);
}

const reflections = Array.from({ length: 28 }, (_, i) => {
  const depth = i / 27;
  return {
    x: Math.sin(i * 29) * (9 + depth * 66),
    y: depth ** 1.75 * 121,
    width: 3 + (i % 7 + 1) * (2 + depth * 3),
    opacity: .14 + (i % 5) * .075,
  };
});

function WaterLight({ x, y, color }) {
  return <g transform={`translate(${x} ${y})`} stroke={color} strokeLinecap="round" aria-hidden="true">
    {reflections.map((line, i) => <path key={i} d={`M${line.x} ${line.y}h${line.width}`} opacity={line.opacity} strokeWidth={i % 7 === 0 ? 1.3 : .7} />)}
  </g>;
}

function Pines({ x, y, width, count, height, color }) {
  return <g transform={`translate(${x} ${y})`} fill={color}>
    {Array.from({ length: count }, (_, i) => {
      const offset = i / (count - 1) * width;
      const size = height * (.45 + .55 * ((Math.sin(i * 36.5) + 1) / 2));
      return <path key={i} transform={`translate(${offset} ${Math.sin(i * .68) * 6}) scale(${size / 40})`} d="M0-41 4-27 2-27 7-16 4-17 10-6 2-8 2 0h-4v-8l-8 2 6-11-3 1 5-11-2 1z" />;
    })}
  </g>;
}

export function Horizon({ dawn = false }) {
  const id = useId();
  const portrait = usePortrait();
  const moonX = portrait ? 734 : 903;
  const moonY = dawn ? 420 : portrait ? 131 : 158;
  const glow = dawn ? '#e6a57c' : '#a4accb';
  return <svg className={`horizon ${dawn ? 'dawn' : ''}`} viewBox={portrait ? '440 0 458 680' : '0 0 1440 680'} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1">
        <stop stopColor={dawn ? '#201a2b' : '#0b0e17'} />
        <stop offset=".61" stopColor={dawn ? '#56404e' : '#151d33'} />
        <stop offset=".83" stopColor={dawn ? '#99655f' : '#3b415b'} />
        <stop offset="1" stopColor={dawn ? '#30243c' : '#181e31'} />
      </linearGradient>
      <radialGradient id={`${id}-glow`}>
        <stop stopColor={glow} stopOpacity={dawn ? '.79' : '.34'} />
        <stop offset=".37" stopColor={glow} stopOpacity=".23" />
        <stop offset="1" stopColor={glow} stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-water`} x2="0" y2="1">
        <stop stopColor={dawn ? '#66505b' : '#353c54'} />
        <stop offset=".75" stopColor={dawn ? '#2a2331' : '#151c2e'} />
        <stop offset="1" stopColor="#0b0e17" />
      </linearGradient>
      <linearGradient id={`${id}-ridge`} x2="1" y2=".4">
        <stop stopColor={dawn ? '#2e2537' : '#1c263b'} />
        <stop offset=".6" stopColor={dawn ? '#8a5c63' : '#475169'} />
        <stop offset="1" stopColor={dawn ? '#3e3045' : '#202a40'} />
      </linearGradient>
    </defs>
    <rect width="1440" height="680" fill={`url(#${id}-sky)`} />
    <ellipse className="horizon-light" cx={moonX} cy={dawn ? 460 : 422} rx={portrait ? 245 : 540} ry={dawn ? 201 : 153} fill={`url(#${id}-glow)`} />
    <Stars width={1440} height={432} count={92} />
    {!dawn && <g className="horizon-moon">
      <circle cx={moonX} cy={moonY} r="82" fill={`url(#${id}-glow)`} />
      <circle cx={moonX} cy={moonY} r={portrait ? 16 : 22} fill="#e5d2b0" opacity=".92" />
      <path d={`M${moonX + 5} ${moonY - (portrait ? 15 : 21)}a${portrait ? 16 : 22} ${portrait ? 16 : 22} 0 0 1-4 ${portrait ? 31 : 42}c11-9 13-24 4-${portrait ? 31 : 42}z`} fill="#ba9b89" opacity=".26" />
    </g>}
    {dawn && <circle cx={moonX} cy="447" r="40" fill="#f0bd9e" opacity=".45" />}
    {!dawn && <g className="hero-constellation" transform={portrait ? 'translate(566 170) scale(.64)' : 'translate(1000 185)'}>
      <path d="M-39 130 13 52 101 75 161 8 237 39" fill="none" stroke="#d8bd9c" strokeWidth=".85" strokeDasharray="2 5" opacity=".66" />
      <path d="M13 52 101 75" stroke="#e1bd91" strokeWidth=".6" opacity=".5" />
      <Spark x={13} y={52} size={10} color="#f1dcac" /><Spark x={101} y={75} size={14} color="#f4dfbb" />
      <Spark x={161} y={8} size={4} /><circle cx="-39" cy="130" r="1.6" fill="#e1cbaa" /><circle cx="237" cy="39" r="1.8" fill="#dfc9aa" />
    </g>}
    <path d="M0 457 75 406l47 8 63-57 38-16 32-47 39 37 28 4 66 48 34-7 60 36 42-3 62 30 42-13 75 23 63-18 45 10 46-15 70 17 48-28 56 15 59-41 38 4 55-50 34 4 64-28 45 18 31 31 44-5 59 26v119H0z" fill={`url(#${id}-ridge)`} />
    <path d="m0 460 90-42 111-43 27-35 27-46 38 37-31-9-41 50-51 13-47 44-75 1zm918-12 49-28 59 11 56-39 38 4 55-50 34 4 64-28-47 35-49 3-47 50-54 6-54 24z" fill={glow} opacity=".16" />
    <path d="M0 411l71 8 26 14 51-8 41 15 43-10 57 22 38-2 48 14 67 4 45 21H0zM1440 380l-66 26-52-8-55 34-43-11-51 16-55-1-51 23-42 6-42 24h457z" fill={dawn ? '#382d44' : '#232d44'} />
    <path d="M0 487q239-16 460-8 392 11 980-4v205H0z" fill={`url(#${id}-water)`} />
    <WaterLight x={moonX - 17} y={481} color={dawn ? '#f9be8f' : '#a9a9c9'} />
    <g fill="none" stroke={dawn ? '#d69985' : '#8494ad'} opacity=".28">
      <path d="M361 495h70m27 0h143m-88 12h198m206-13h79m-42 19h108m34 19h120m-826 14h109m61-32h111m36 38h50m217 25h91" />
      <path d="M148 577h100m145-91h118m28 43h180m87 27h109m108 22h147m44-68h123" opacity=".65" />
    </g>
    <path d="M0 508q90 23 177 17l127 35 187 48-74 26 49 46H0zm1440-22q-76 33-132 47-69 8-98 41l-140 43-29 63h399z" fill={dawn ? '#251f30' : '#111829'} />
    <path d="M0 555q91-12 165 30l52 3 67 43 108 49H0zm1440-36q-105 37-164 108l-139 53h303z" fill={dawn ? '#1a1820' : '#0b101d'} />
    <Pines x={28} y={552} width={255} count={26} height={35} color={dawn ? '#281f31' : '#151e31'} />
    <Pines x={1155} y={560} width={270} count={28} height={51} color={dawn ? '#282033' : '#172136'} />
    <path d="M0 651q132-9 252 29H0zm1440-31q-144 14-248 60h248z" fill="#0b0e17" />
  </svg>;
}

export function ReflectionLandscape({ warm }) {
  const id = useId();
  const portrait = usePortrait();
  return <svg className={`landscape ${warm ? 'landscape-warm' : ''}`} viewBox={portrait ? '220 0 660 600' : '0 0 1100 500'} role="img" aria-label="A solitary figure on a path between a cool moonlit forest and a warm sunrise">
    <defs>
      <linearGradient id={`${id}-sky`} x2="1" y2=".56">
        <stop stopColor="#141b2d" /><stop offset=".46" stopColor="#2c304b" /><stop offset=".76" stopColor="#674a61" /><stop offset="1" stopColor="#b57970" />
      </linearGradient>
      <radialGradient id={`${id}-sun`}><stop stopColor="#ffdaab" stopOpacity=".9" /><stop offset=".31" stopColor="#db9b83" stopOpacity=".49" /><stop offset="1" stopColor="#e7977f" stopOpacity="0" /></radialGradient>
      <linearGradient id={`${id}-ridge`}><stop stopColor="#303d59" /><stop offset=".49" stopColor="#353349" /><stop offset="1" stopColor="#785568" /></linearGradient>
      <linearGradient id={`${id}-path`} x2="1" y2="0"><stop stopColor="#34415a" /><stop offset=".56" stopColor="#8d786f" /><stop offset="1" stopColor="#e3b18b" /></linearGradient>
    </defs>
    <rect width="1100" height="600" fill={`url(#${id}-sky)`} />
    <Stars width={1100} height={265} count={65} />
    <circle cx={portrait ? 328 : 219} cy="106" r="16" fill="#bfc5dc" opacity=".84" />
    <ellipse className="reflection-sun" cx={portrait ? 775 : 870} cy="207" rx="251" ry="175" fill={`url(#${id}-sun)`} />
    <circle cx={portrait ? 775 : 870} cy="211" r="39" fill="#ffd0aa" opacity=".58" />
    <path d="M0 280l87-53 48 6 87-74 31 20 42-19 76 66 57-2 72 44 98-16 39-30 69 35 62-37 33 10 66-14 39 14 78-47 40 20 76 32v364H0z" fill={`url(#${id}-ridge)`} />
    <path d="M0 282l99-26 97 23 111-29 89 22 78 43 98-13 73-26 125 24 130-36 100-12 100 15v332H0z" fill="#272c44" />
    <path d="M0 348q112-41 220-38 123-19 242 46 87 16 138-3 184-34 285-50 144-18 215-41v338H0z" fill="#202237" />
    <path d="M0 385q110-48 261-41 121 0 256 37 135 9 220-25 146-55 363-45v289H0z" fill="#191c2d" />
    <Pines x={0} y={335} width={409} count={35} height={58} color="#1a2135" />
    <Pines x={73} y={381} width={280} count={28} height={84} color="#141b2b" />
    <Pines x={827} y={328} width={266} count={23} height={44} color="#342b42" />
    <path d="M831 278c-38 13-103 22-125 40-24 21-62 40-108 50-69 15-103 22-117 42-24 31 95 62 214 96l74 94H373l-43-58c-59-69-82-121 18-147 58-15 120-24 193-36 68-13 89-19 126-38 49-24 110-33 164-43z" fill={`url(#${id}-path)`} opacity=".72" />
    <path d="M827 281c-131 34-110 25-167 58-54 32-199 39-234 61-32 23 80 62 189 99" fill="none" stroke="#f2c49c" strokeWidth="1.35" opacity=".53" />
    <path d="M0 441q62-33 142-32l72-23q51-9 116 10c-55 31-72 79-32 133l40 71H0zm1100-87q-124 19-191 57l-48 43-219 28 73 30 58 88h327z" fill="#131726" />
    <g className="drifting-fragments" fill="#71809c" fillOpacity=".37" stroke="#a4abc2" strokeWidth=".65">
      <path d="m264 155 15 4-4 18-16-3zM333 203l19-8 6 13-17 10zM369 137l8-4 4 9-7 5zM205 218l11 4-5 10-10-5z" />
      <path d="m264 162 10 2m-10 2 8 2m67 36 11-4" fill="none" />
    </g>
    <g transform={portrait ? 'translate(552 445) scale(1.18)' : 'translate(553 402)'}>
      <ellipse rx="26" ry="5" fill="#181827" opacity=".63" />
      <g className="person-breath">
        <path d="M-10-34-15-6l6 5 8-26L4-5l8 4-1-31z" fill="#303849" />
        <path d="M-7-2q-8 1-11-2l4-5 6 2zm13-4 6-2 8 4-2 4H7z" fill="#151927" />
        <path d="M-15-45q-4 16-6 29l7 1 5-14m20-17q6 11 8 28l-6 2-8-20" fill="#55566b" />
        <path d="M-13-44q4-11 11-11 10 0 14 11l4 15q-12 9-30 1z" fill="#727080" />
        <path d="M4-52q7 2 11 12l4 11-6 3q-2-12-9-18z" fill="#cba38c" opacity=".5" />
        <g className="person-head">
          <path d="M-9-63q12-6 18 3l1 7-3 2q-9 7-15-2z" fill="#b28e84" />
          <path d="M-9-53q-7-8-1-15 4-7 13-5 11 2 9 14-7 1-12-5-3 8-9 11z" fill="#28283a" />
          <path d="M4-68q6 2 7 8" stroke="#b49184" strokeWidth="1.2" fill="none" />
        </g>
      </g>
    </g>
    <Spark x={662} y={284} size={4} /><Spark x={401} y={268} size={3} color="#b7bfd9" />
  </svg>;
}
