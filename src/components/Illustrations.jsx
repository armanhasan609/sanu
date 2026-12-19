import { useId, useRef } from 'react';
import { m, useInView } from 'motion/react';

const stars = Array.from({ length: 107 }, (_, index) => {
  const x = (Math.sin(index * 73.129 + 8) + 1) / 2;
  const y = (Math.sin(index * 819.13 + 2) + 1) / 2;
  return { x, y, size: index % 12 === 0 ? 1.65 : 0.65, opacity: (index % 7 + 2) / 12 };
});

export function Stars({ width, height, count = 107 }) {
  return <g fill="#f4e3e4">{stars.slice(0, count).map(({ x, y, size, opacity }, index) => (
    <circle className={index % 12 === 0 ? 'twinkle' : undefined} key={index} cx={x * width} cy={y * height} r={size} opacity={opacity} style={{ animationDelay: `${index % 9 * -.45}s` }} />
  ))}</g>;
}

export function Spark({ x, y, size = 9, color = '#f2c8c8' }) {
  return <g transform={`translate(${x} ${y})`} fill={color}>
    <path d={`M0 ${-size} Q1 0 ${size * .7} 0 Q1 1 0 ${size} Q-1 1 ${-size * .7} 0 Q-1 0 0 ${-size}`} />
    <circle r="1.6" fill="#fff4eb" />
  </g>;
}

export function Keepsake({ kind }) {
  const drawings = {
    letter: <><path d="M28 40 75 32l7 36-47 9z" /><path d="m28 41 28 13 19-21M33 69l14-16m33 9-20-11" /><path d="m56 59 3-5-4-2-4 3z" fill="currentColor" /></>,
    care: <><path d="M55 58C24 39 47 29 55 44c7-15 30-5 0 14z" /><path d="m29 55 5 12 17 9m-1-7-9-12c-3-4-7-1-4 3l5 6m39-11-5 12-17 9m1-7 9-12c3-4 7-1 4 3l-5 6" /></>,
    gift: <><path d="M35 49h40v27H35zm20 0v27" /><g className="gift-lid"><path d="M31 41h48v9H31zm24 0v9m0-9c-21 0-19-20-8-13 4 3 8 13 8 13zm0 0c21 0 19-20 8-13-4 3-8 13-8 13z" /></g></>,
    message: <><path d="M34 33h42a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H53L40 76v-9h-6a6 6 0 0 1-6-6V39a6 6 0 0 1 6-6z" /><path className="heartbeat" d="M39 50h9l4-6 5 13 4-7h10" /></>,
    website: <><path d="M31 37h48v30H31zm0 30-9 9h66l-9-9M47 72h16" /><ellipse cx="55" cy="49" rx="15" ry="5" transform="rotate(-28 55 49)" /><circle cx="55" cy="49" r="5" /><path d="M55 25v8m-4-4h8" /></>,
    sunrise: <><path d="M29 63h52M37 70h36M47 77h16M40 62a15 15 0 0 1 30 0M55 31v10m-21-3 6 8m36-8-6 8M24 53l10 3m52-3-10 3" /></>,
    sparkles: <><path d="M54 27q0 22 21 26-21 4-21 26-1-22-22-26 21-4 22-26zM78 30v12m-6-6h12m-52 29v12m-6-6h12" /></>,
    conversation: <><path d="M30 35h33a6 6 0 0 1 6 6v13a6 6 0 0 1-6 6H42l-9 8v-8h-3a6 6 0 0 1-6-6V41a6 6 0 0 1 6-6zm43 14h8a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5h-3v7l-9-7H54a5 5 0 0 1-5-5v-4m-14-17h23" /></>,
    stars: <><path d="M44 63 70 45" strokeDasharray="2 3" /><path d="M40 47q0 14 13 17-13 2-13 16 0-14-13-16 13-3 13-17zm30-20q0 13 12 16-12 2-12 15 0-13-12-15 12-3 12-16z" /></>,
  };
  return <svg viewBox="0 0 110 100" className="keepsake" aria-hidden="true">
    <circle cx="55" cy="52" r="37" fill="currentColor" opacity=".045" />
    <g stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round">{drawings[kind]}</g>
    <Spark x={21} y={33} size={4} /><Spark x={89} y={28} size={4} /><Spark x={92} y={66} size={3} />
  </svg>;
}

function Person({ tone = 'rose', sleeping = false, seated = false, reaching = false, left = true, smiling = false, shy = false }) {
  const rose = tone === 'rose';
  const leftArm = 'M-23-46q-13 11-10 23';
  const rightArm = 'M23-46q13 11 10 23';
  return <g className="person-breath">
    <ellipse cx="0" cy="3" rx="38" ry="7" fill="#0e0e18" opacity=".45" />
    <g stroke={rose ? '#61414e' : '#413c59'} strokeWidth="10" strokeLinecap="round">
      <path className="person-foot" d={seated ? 'M-17-14q-9 14-21 10' : 'M-13-15v13'} />
      <path className="person-foot" d={seated ? 'M16-14q10 14 23 10' : 'M13-15v13'} />
    </g>
    <path d="M-31-29q0-32 31-36 31 4 31 36 0 22-31 22-31 0-31-22z" fill={rose ? '#aa6f80' : '#70678d'} />
    <path d="M-22-34q0-13 13-22 8-4 16-3M-25-22q10 11 25 11 18 0 24-10" stroke={rose ? '#e1a8a9' : '#b8acca'} strokeOpacity=".54" strokeWidth="1.15" fill="none" />
    <path d="M-12-54q12 8 24 0" stroke={rose ? '#e8b9a9' : '#c6bbcf'} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <g fill="none" stroke={rose ? '#c58b97' : '#8d81a6'} strokeLinecap="round" strokeWidth="7">
      <path className={reaching && !left ? 'reaching-left' : undefined} d={leftArm} />
      <path className={reaching && left ? 'reaching-right' : undefined} d={rightArm} />
    </g>
    <g className={`person-head ${shy ? 'shy-head' : ''}`}>
      <circle cy="-77" r="27" fill={rose ? '#edb6a6' : '#d2b5ab'} />
      <path d={rose ? 'M-27-74c-9-30 18-37 34-29 14 2 24 14 20 32-7-8-12-14-13-20-8 12-29 14-41 17z' : 'M-27-74c-7-23 9-35 25-34 13-3 29 9 29 25-12 0-27-2-36-11-3 11-12 12-18 20z'} fill={rose ? '#714454' : '#42374f'} />
      <path d={rose ? 'M-21-89q5-15 24-12m9 4q9 3 12 14' : 'M-22-90q7-13 24-13m3 1q8 0 14 7'} stroke={rose ? '#a86c77' : '#786783'} strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <g transform={`translate(${left ? 3 : -3} 0)`}>
        <g className={sleeping ? 'hug-open-eyes' : 'person-eyes'} fill="#392a39"><ellipse cx="-8" cy="-76" rx="2.8" ry="3.5" /><ellipse cx="8" cy="-76" rx="2.8" ry="3.5" /><path d="M-8-77h.4m15.6 0h.4" stroke="#f7e5db" strokeLinecap="round" /></g>
        {sleeping && <path className="hug-closed-eyes" d="M-12-76q3 4 6 0m12 0q3 4 6 0" fill="none" stroke="#392a39" strokeWidth="2" />}
        <path d={smiling ? 'M-6-67q6 8 12 0' : 'M-4-66q4 3 8 0'} fill="none" stroke="#794252" strokeWidth="1.65" strokeLinecap="round" />
        <g fill="#c07080" opacity=".58"><ellipse cx="-15" cy="-69" rx="4" ry="2" /><ellipse cx="15" cy="-69" rx="4" ry="2" /></g>
      </g>
    </g>
  </g>;
}

export function Characters({ step = 0, hug = false, solo = false }) {
  const gradient = useId();
  const scene = useRef(null);
  const visible = useInView(scene);
  const distance = hug ? 28 : [86, 72, 65, 53, 44][step];
  const seated = !hug && step === 3;
  return <svg ref={scene} className={`characters ${hug ? 'hugging' : ''} ${visible ? 'scene-visible' : ''}`} viewBox={solo ? '100 12 320 212' : '36 10 448 230'} role="img" aria-label={solo ? 'A smiling illustrated character' : hug ? 'Two illustrated characters share a hug' : 'Two illustrated characters under the stars'}>
    <defs><radialGradient id={gradient}><stop stopColor="#d09686" stopOpacity=".42" /><stop offset="1" stopColor="#d09686" stopOpacity="0" /></radialGradient></defs>
    <ellipse cx="260" cy="144" rx="214" ry="109" fill={`url(#${gradient})`} />
    <Stars width={520} height={193} count={39} />
    <path d="M121 180a139 139 0 0 1 278 0m-268-10a130 130 0 0 1 258 0" fill="none" stroke="#b88383" strokeWidth=".55" opacity=".52" />
    <path d="M43 199q114-23 206-10 166-8 227 19-112 26-236 21-134-3-197-23z" fill="#362736" />
    <ellipse cx="260" cy="198" rx="144" ry="13" fill="#503545" stroke="#9d6d79" strokeWidth=".55" />
    <path d="M73 198q14-10 30-8m-14 21 18-4m311-6q12-7 26-5m-50 16 19-3" fill="none" stroke="#b38385" strokeWidth=".7" />
    {seated && <path d="M189 165h142v21H189zm12 20v16m117-16v16" fill="#815768" stroke="#ac7b81" strokeWidth="4" />}
    {!solo && <g transform="translate(260 194)"><m.g initial={hug ? { x: -83 } : false} animate={{ x: -distance, y: seated ? -5 : 0 }} transition={{ duration: hug ? 1.15 : .54 }}><Person tone="lilac" sleeping={hug} seated={seated} reaching={hug || step === 4} smiling shy={!hug && step === 2} /></m.g></g>}
    <g transform="translate(260 194)"><m.g initial={hug ? { x: 83 } : false} animate={{ x: solo ? 0 : distance, y: step === 2 && !hug ? [0, -12, 0] : seated ? -5 : 0 }} transition={{ duration: hug ? 1.15 : .54 }}><Person left={solo} sleeping={hug} seated={seated} reaching={hug || step === 4} smiling /></m.g></g>
    {!solo && !hug && step === 0 && <g className="travel-message"><path d="M249 46h22v15h-11l-5 4v-4h-6z" fill="#6d4f67" stroke="#e7b9c2" /><path d="m249 47 11 8 11-8" stroke="#e7b9c2" fill="none" /></g>}
    {!solo && !hug && step === 1 && <g className="twinkle" fill="#e7b9c2" strokeWidth="1.1" stroke="#e7b9c2">
      <path d="M219 44h22a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5h-13l-5 4v-4h-4a5 5 0 0 1-5-5v-5a5 5 0 0 1 5-5zM275 57h22a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5h-4v4l-5-4h-13a5 5 0 0 1-5-5v-5a5 5 0 0 1 5-5z" fill="#61475c" />
      <path d="M221 51h16m40 13h18" />
    </g>}
    {(hug || (!solo && step === 4)) && <path className="affection-heart" d="M260 71c-19-13-3-22 0-13 3-9 19 0 0 13z" fill="#e7b9c2" />}
    {hug && <g className="hug-hearts" fill="#dca2a8"><path d="M219 72c-11-7-2-14 0-8 2-6 11 1 0 8zm80-18c-11-7-2-14 0-8 2-6 11 1 0 8z" /></g>}
  </svg>;
}

export function ConnectedStars({ reduced }) {
  return <svg className="connected-stars" viewBox="0 0 420 142" aria-hidden="true">
    <Stars width={420} height={142} count={35} />
    <m.path d="m159 84 105-31" stroke="#e9c8a9" strokeDasharray="2 5" initial={reduced ? false : { opacity: .15 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={reduced ? { duration: 0 } : { duration: .6, delay: .65 }} />
    <m.g initial={reduced ? false : { x: -32 }} whileInView={{ x: 0 }} viewport={{ once: true }} transition={{ duration: 1.4 }}><Spark x={159} y={84} size={19} color="#e8c4d5" /></m.g>
    <m.g initial={reduced ? false : { x: 31 }} whileInView={{ x: 0 }} viewport={{ once: true }} transition={{ duration: 1.4 }}><Spark x={264} y={53} size={25} color="#ffe2cb" /></m.g>
  </svg>;
}
