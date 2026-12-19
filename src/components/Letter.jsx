import { useState } from 'react';
import { Download, Heart, MailOpen, RotateCcw } from 'lucide-react';
import { personalConfig, recipient } from '../data/personalConfig.js';
import { letterParagraphs } from '../data/personalLetter.js';

const greeting = recipient ? `Heyyy ${recipient},` : 'Heyyy you,';
const signature = `— ${personalConfig.senderName}`;

async function saveLetter() {
  const bodyFont = '400 24px Inter, Arial, sans-serif';
  const handwriting = '600 38px "Dancing Script", Georgia, serif';
  try { await Promise.all([document.fonts.load(bodyFont), document.fonts.load(handwriting)]); } catch { /* Canvas uses the fallback fonts. */ }
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const paragraphs = [greeting, ...letterParagraphs, signature].map((paragraph, index, all) => {
    const font = index === 0 || index === all.length - 1 ? handwriting : bodyFont;
    ctx.font = font;
    const lines = [];
    let line = '';
    for (const word of paragraph.split(' ')) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(candidate).width > 860) {
        lines.push(line);
        line = word;
      } else line = candidate;
    }
    return { font, lines: [...lines, line] };
  });
  const height = 174 + paragraphs.reduce((total, { lines }) => total + lines.length * 39 + 18, 0);
  canvas.width = 1060;
  canvas.height = height;
  ctx.fillStyle = '#f5e9dd';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#ba8d72';
  ctx.strokeRect(37, 37, canvas.width - 74, canvas.height - 74);
  ctx.strokeRect(43, 43, canvas.width - 86, canvas.height - 86);
  ctx.fillStyle = '#422d38';
  let y = 106;
  for (const { font, lines } of paragraphs) {
    ctx.font = font;
    for (const line of lines) {
      ctx.fillText(line, 100, y, 860);
      y += 39;
    }
    y += 18;
  }
  return new Promise((resolve, reject) => canvas.toBlob(blob => {
    if (!blob) { reject(new Error('Image export failed.')); return; }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'a-letter-from-my-side.png';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    resolve();
  }, 'image/png'));
}

export default function Letter({ open, version, onOpen, onReplay }) {
  const [downloadError, setDownloadError] = useState(false);
  return <>
    <div className={`envelope-stage ${open ? 'envelope-open' : ''}`} key={version} aria-hidden="true">
      <div className="envelope">
        <div className="envelope-sheet" />
        <div className="envelope-front" />
        <div className="envelope-flap" />
        <span className="wax-seal"><Heart size={20} /></span>
        <span className="envelope-label">For you.</span>
      </div>
    </div>
    <div className="center letter-controls">
      {!open && <button className="button primary" onClick={onOpen}><MailOpen size={17} /> Open my letter.</button>}
    </div>
    {open && <article className="paper letter-paper" key={`letter-${version}`} aria-label={`A letter from ${personalConfig.senderName}`}>
      <p className="letter-greeting">{greeting}</p>
      {letterParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      <p className="signature">{signature}</p>
      <div className="letter-actions">
        <button className="button" onClick={onReplay}><RotateCcw size={16} /> Replay letter animation</button>
        {personalConfig.enableLetterDownload && <button className="button" onClick={async () => {
          setDownloadError(false);
          try { await saveLetter(); } catch { setDownloadError(true); }
        }}><Download size={16} /> Download letter</button>}
      </div>
      {downloadError && <p role="status">The image couldn’t be saved. Please try again.</p>}
    </article>}
  </>;
}
