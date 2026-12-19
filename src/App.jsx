import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ChevronDown, ChevronRight, Heart, Plus, RotateCcw, SkipForward, Sparkles, X } from 'lucide-react';
import { Characters, ConnectedStars, Keepsake } from './components/Illustrations.jsx';
import { Horizon, ReflectionLandscape } from './components/Landscapes.jsx';
import Letter from './components/Letter.jsx';
import { personalConfig as config, recipient } from './data/personalConfig.js';
import {
  appreciation, explanation, finale, growingEnd, intro, littleThings, memories, moments,
  noticed, reassurance, surprise,
} from './data/story.js';

const chapters = [
  ['beginning', 'The Beginning', 'Beginning'], ['notice', 'I Notice More Than I Say', 'I Notice'],
  ['in-between', 'Somewhere In Between', 'In Between'], ['changing', 'Something Is Changing', 'Changing'],
  ['letter', 'A Letter From My Side', 'My Letter'], ['ending', 'To Be Continued', 'The Ending'],
];

const chapterNumber = index => String(index + 1).padStart(2, '0');

function useChapter(journey, readingProgress) {
  const [current, setCurrent] = useState('beginning');
  const [visible, setVisible] = useState({});
  useEffect(() => {
    let request = 0;
    const sections = chapters.map(([id]) => document.getElementById(id));
    const observer = new IntersectionObserver(entries => {
      setVisible(previous => {
        const next = { ...previous };
        entries.forEach(({ target, isIntersecting }) => { next[target.id] = isIntersecting; });
        return next;
      });
    });
    sections.forEach(section => observer.observe(section));
    function update() {
      request = 0;
      const anchor = window.innerHeight * .38;
      const active = sections.findLast(section => section.getBoundingClientRect().top <= anchor);
      setCurrent(active?.id ?? chapters[0][0]);
      const length = document.documentElement.scrollHeight - window.innerHeight;
      readingProgress.current?.style.setProperty('--reading-progress', Math.min(1, Math.max(0, window.scrollY / Math.max(1, length))));
    }
    function onScroll() {
      if (!request) request = requestAnimationFrame(update);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const layout = new ResizeObserver(onScroll);
    layout.observe(document.querySelector('main'));
    update();
    return () => {
      observer.disconnect();
      layout.disconnect();
      cancelAnimationFrame(request);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [journey, readingProgress]);
  return { current, visible };
}

function Heading({ id, title, subtitle, reduced }) {
  const index = chapters.findIndex(([chapterId]) => chapterId === id);
  return <m.header className="section-heading" initial={reduced ? false : { opacity: .75, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .42 }}>
    <p className="eyebrow"><span className="eyebrow-line" /> Chapter {chapterNumber(index)}</p>
    {title && <h2 id={`${id}-title`}>{title}</h2>}
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </m.header>;
}

function ChapterNav({ id, go, nextLabel }) {
  const index = chapters.findIndex(([item]) => item === id);
  const prev = chapters[index - 1];
  const next = chapters[index + 1];
  return <nav className="chapter-nav" aria-label="Adjacent chapters">
    {prev && <button className="text-button" onClick={() => go(prev[0])}><ArrowLeft size={15} /> {prev[1]}</button>}
    {next && <button className="text-button" onClick={() => go(next[0])}>{nextLabel || next[1]} <ArrowRight size={15} /></button>}
  </nav>;
}

function Entrance({ go, reduced, active }) {
  const [line, setLine] = useState(0);
  const [departing, setDeparting] = useState(false);
  const introDone = reduced || line >= intro.length;
  useEffect(() => {
    if (introDone || !active) return;
    const durations = [2200, 1150, 1150, 1150, 1400, 2800];
    const timer = setTimeout(() => setLine(value => value + 1), durations[line]);
    return () => clearTimeout(timer);
  }, [line, introDone, active]);
  useEffect(() => {
    if (!departing) return;
    const timer = setTimeout(() => {
      go('notice');
      setDeparting(false);
    }, reduced ? 0 : 290);
    return () => clearTimeout(timer);
  }, [departing, go, reduced]);
  const [titleStart, ...titleEnd] = config.projectName.split(' In ');
  return <section id="beginning" tabIndex={-1} className={`hero story-section ${active ? 'is-visible' : ''} ${departing ? 'departing' : ''}`} aria-labelledby="beginning-title">
    <div className="hero-art"><Horizon /></div>
    <div className="hero-frame" aria-hidden="true" />
    <div className="hero-content">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><span className="eyebrow-line" /> For someone who deserves to know.</p>
        {!reduced && <p className="sr-only">{intro.join(' ')}</p>}
        <h1 id="beginning-title">{titleStart}{titleEnd.length > 0 && <em>In {titleEnd.join(' In ')}.</em>}</h1>
        <p className="hero-subtitle">You made a little universe for me. I wanted to make a little space for you in mine.</p>
        <div className="hero-actions">
          <button className="button primary" onClick={() => { setLine(intro.length); setDeparting(true); }}>Begin This Little Journey <Heart size={16} /></button>
          {!reduced && <button className={`text-button skip-button ${introDone ? 'intro-complete' : ''}`} aria-label="Skip intro" aria-hidden={introDone} disabled={introDone} onClick={() => setLine(intro.length)}><SkipForward size={14} /> <span>Skip intro</span></button>}
        </div>
        {reduced && <details className="intro-transcript"><summary>Read the opening lines</summary>{intro.map(message => <p key={message}>{message}</p>)}</details>}
      </div>
    </div>
    <div className="hero-bottom">
      <button className="text-button discover" onClick={() => go('notice')}><span><ArrowDown size={15} /></span> Scroll to begin</button>
      <div className="intro-space" aria-hidden="true">
        <AnimatePresence mode="wait">
          {!introDone && <m.p key={line} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: .2 }}>{intro[line]}</m.p>}
        </AnimatePresence>
      </div>
      <span className="hero-meta">{recipient ? `For ${recipient}, from ${config.senderName}` : `From ${config.senderName}`} </span>
    </div>
  </section>;
}

function Appreciation({ reduced, go }) {
  const [opened, setOpened] = useState([]);
  const [seen, setSeen] = useState([]);
  function toggle(index) {
    setOpened(previous => previous.includes(index) ? previous.filter(item => item !== index) : [...previous, index]);
    setSeen(previous => previous.includes(index) ? previous : [...previous, index]);
  }
  return <>
    <div className="appreciation-layout">
    <div className="appreciation-intro">
    <Heading id="notice" title={<>I Notice More <em>Than I Say.</em></>} subtitle="Just because I don't express everything doesn't mean I don't notice anything." reduced={reduced} />
    <p className="note-instruction">Open the notes</p>
    </div>
    <div className="appreciation-grid">
      {appreciation.map(([title, kind, message], index) => {
        const open = opened.includes(index);
        return <div className={`appreciation-card ${open ? 'card-open' : ''}`} key={kind}>
          <button className="card-trigger" aria-expanded={open} aria-controls={`appreciation-${kind}`} onClick={() => toggle(index)}>
            <Keepsake kind={kind} />
            <span className="card-title">{title}</span>
            <span className="card-seal" aria-hidden="true"><Plus size={14} /></span>
          </button>
          <div id={`appreciation-${kind}`} hidden={!open} className="card-message"><p>{message}</p></div>
        </div>;
      })}
    </div>
    </div>
    <AnimatePresence>
      {seen.length === appreciation.length && <m.div className="notice-end center" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }}><p>{noticed[0]}</p><span>{noticed[1]}</span></m.div>}
    </AnimatePresence>
    <ChapterNav id="notice" go={go} />
  </>;
}

function InBetween({ reduced, go }) {
  const [note, setNote] = useState(false);
  const [warm, setWarm] = useState(false);
  return <>
    <Heading id="in-between" title={<>Somewhere <em>In Between.</em></>} subtitle={config.mainTagline} reduced={reduced} />
    <div className="reflection-layout">
    <figure className="landscape-frame">
      <ReflectionLandscape warm={warm} />
      <figcaption><span>What was.</span><span>Where I am.</span><span>What could be.</span></figcaption>
    </figure>
    <div className="memory-copy">
      <p className="memory-lede">Moving forward isn't always simple.</p>
      {memories.map((message, index) => <m.p key={message} initial={reduced ? false : { opacity: .66, y: 8 }} whileInView={{ opacity: 1, y: 0 }} onViewportEnter={index === memories.length - 1 ? () => setWarm(true) : undefined} viewport={{ once: true, amount: .6 }} transition={{ duration: .45 }}>{message}</m.p>)}
      <div className="reassurance">{reassurance.map(message => <p key={message}>{message}</p>)}</div>
      <button className="button" aria-expanded={note} aria-controls="explanation" onClick={() => setNote(!note)}>Let me explain a little more. <Plus size={16} /></button>
      <div id="explanation" hidden={!note}>{note && <p className="paper explanation">{explanation}</p>}</div>
    </div>
    </div>
    <ChapterNav id="in-between" go={go} nextLabel="There's something else I want to tell you." />
  </>;
}

function Growing({ reduced, go }) {
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);
  return <>
    <Heading id="changing" title={<>Something <em>Is Changing.</em></>} subtitle="Slowly. Unexpectedly. But genuinely." reduced={reduced} />
    <div className="growing-stage">
      <Characters step={step} />
      <div className="moment-controls">
      <div className="moment-copy" aria-live="polite">
        <p className="eyebrow">{moments[step][0]}</p>
        <p className="moment-message" key={step}>{moments[step][1]}</p>
      </div>
      <div className="moment-tabs" aria-label="Choose a moment">
        {moments.map(([title], index) => <button key={title} className={step === index ? 'active' : ''} aria-label={title} aria-pressed={step === index} onClick={() => setStep(index)}>{chapterNumber(index)}</button>)}
      </div>
      {!finished && <button className="button" onClick={() => step < moments.length - 1 ? setStep(step + 1) : setFinished(true)}>One little thing more... <ChevronRight size={16} /></button>}
      {finished && <div className="growing-end">{growingEnd.map(message => <p key={message}>{message}</p>)}</div>}
      </div>
    </div>
    <div className="little-things">
      <h3>Things I'm starting to like about you.</h3>
      <div className="little-grid">{littleThings.map(([title, message], index) => <details key={title}><summary><Keepsake kind={['sunrise', 'letter', 'care', 'sparkles', 'conversation', 'stars'][index]} /><span>{title}</span><Plus size={15} /></summary><p>{message}</p></details>)}</div>
    </div>
    <ChapterNav id="changing" go={go} />
  </>;
}

function SurpriseDialog({ dialog, reduced, presentation }) {
  return <dialog ref={dialog} className="surprise" aria-labelledby="surprise-title" onClick={event => {
    if (event.target === event.currentTarget) dialog.current.close();
  }}>
    <div className="surprise-content">
      <button className="icon-button dialog-close" aria-label="Close surprise" autoFocus onClick={() => dialog.current.close()}><X size={19} /></button>
      <Characters solo />
      <h2 id="surprise-title">{surprise[0]}</h2>
      <div className="surprise-lines" key={presentation}>
        {surprise.slice(1).map((message, index) => <m.p key={message} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduced ? 0 : .45 + index * .36 }}>{message}</m.p>)}
      </div>
    </div>
  </dialog>;
}

function Ending({ go, replay, readLetter, reduced, active }) {
  const dialog = useRef(null);
  const [hugs, setHugs] = useState(0);
  const [hugging, setHugging] = useState(false);
  const [presentation, setPresentation] = useState(0);
  useEffect(() => {
    if (!hugging) return;
    const complete = setTimeout(() => setHugging(false), 1550);
    return () => clearTimeout(complete);
  }, [hugging]);
  return <>
    <div className="finale-scene">
      {active && <div className="finale-art"><Horizon dawn /></div>}
      <div className="finale-inner">
        <Heading id="ending" reduced={reduced} />
        <ConnectedStars reduced={reduced} />
        <div className="finale-lead">{finale.lead.map((line, index) => <m.p key={line} initial={reduced ? false : { opacity: .68 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: reduced ? 0 : index * .14, duration: .65 }}>{line}</m.p>)}</div>
        <h2 id="ending-title" className="finale-title">{finale.title}</h2>
        <p className="finale-subtitle">{finale.subtitle}</p>
        <div className="finale-promises">{finale.promise.map(line => <p key={line}>{line}</p>)}</div>
      </div>
    </div>
    <div className="finale-coda chapter-inner">
    {config.enableVirtualHug && <div className="hug">
      <h3>A little something for you.</h3>
      {hugs > 0 && <><Characters step={4} hug key={hugs} /><p>Sometimes, a little hug says more than a long conversation.</p></>}
      <button className="button" aria-disabled={hugging} onClick={() => {
        if (hugging) return;
        setHugs(value => value + 1);
        if (!reduced) setHugging(true);
      }}><Heart size={16} /> {hugs ? 'Another hug?' : 'Can I give you a hug?'}</button>
    </div>}
    <p className="final-tagline">{config.finalTagline}</p>
    <div className="finale-postscript">{finale.postscript.map(line => <p key={line}>{line}</p>)}</div>
    <p className="signature">— {config.senderName}</p>
    <div className="final-actions">
      <button className="button" onClick={readLetter}>Read My Letter Again</button>
      <button className="button" onClick={replay}><RotateCcw size={16} /> Replay This Little Journey</button>
      {config.enableSecretSurprise && <button className="button primary" onClick={() => {
        setPresentation(value => value + 1);
        dialog.current.showModal();
      }}><Sparkles size={16} /> One Last Thing</button>}
    </div>
    {config.enableSecretSurprise && <SurpriseDialog dialog={dialog} reduced={reduced} presentation={presentation} />}
    <ChapterNav id="ending" go={go} />
    </div>
  </>;
}

function ChapterMenu({ current, go }) {
  const menu = useRef(null);
  const index = chapters.findIndex(([id]) => id === current);
  return <details className="chapter-menu" ref={menu} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) menu.current.open = false;
  }} onKeyDown={event => {
    if (event.key === 'Escape' && menu.current.open) {
      menu.current.open = false;
      menu.current.querySelector('summary').focus();
    }
  }}>
    <summary><span className="menu-label">{chapters[index][2]}</span><span className="menu-count">{chapterNumber(index)} / 0{chapters.length}</span><ChevronDown size={14} /></summary>
    <nav className="chapter-menu-list" aria-label="Chapter index">
      {chapters.map(([id, title], number) => <button key={id} aria-current={current === id ? 'step' : undefined} onClick={() => {
        menu.current.open = false;
        go(id);
      }}><span aria-hidden="true">{chapterNumber(number)}</span>{title}</button>)}
    </nav>
  </details>;
}

export default function App() {
  const systemReduced = useReducedMotion();
  const reduced = config.enableReducedMotion && systemReduced;
  const [journey, setJourney] = useState(0);
  const readingProgress = useRef(null);
  const { current, visible } = useChapter(journey, readingProgress);
  const [letterOpen, setLetterOpen] = useState(false);
  const [letterVersion, setLetterVersion] = useState(0);

  const go = useCallback((id, instant = false) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: instant || reduced ? 'instant' : 'smooth' });
  }, [reduced]);

  function replay() {
    setJourney(value => value + 1);
    setLetterOpen(false);
    setLetterVersion(0);
    window.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => go('beginning', true));
  }

  const currentIndex = chapters.findIndex(([id]) => id === current);
  const sectionClass = id => `story-section chapter chapter-${id} ${visible[id] ? 'is-visible' : ''}`;
  return <LazyMotion features={domAnimation} strict><MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
    <div className={reduced ? 'site reduced' : 'site'}>
      <header className="site-header" ref={readingProgress}>
        <div className="header-inner">
          <a className="wordmark" href="#beginning" onClick={event => { event.preventDefault(); go('beginning'); }}><img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" /> <span>{config.projectName}</span></a>
          <ChapterMenu current={current} go={go} />
        </div>
      </header>
      <nav className="story-progress" aria-label="Story chapters">
        {chapters.map(([id, title], index) => <button key={id} onClick={() => go(id)} aria-label={title} aria-current={id === current ? 'step' : undefined} className={index < currentIndex ? 'visited' : ''}><span /></button>)}
      </nav>
      <main key={journey}>
        <div className="hero-wrap"><Entrance go={go} reduced={reduced} active={visible.beginning} /></div>
        <section id="notice" tabIndex={-1} aria-labelledby="notice-title" className={sectionClass('notice')}><div className="chapter-inner"><Appreciation reduced={reduced} go={go} /></div></section>
        <section id="in-between" tabIndex={-1} aria-labelledby="in-between-title" className={sectionClass('in-between')}><div className="chapter-inner"><InBetween reduced={reduced} go={go} /></div></section>
        <section id="changing" tabIndex={-1} aria-labelledby="changing-title" className={sectionClass('changing')}><div className="chapter-inner"><Growing reduced={reduced} go={go} /></div></section>
        <section id="letter" tabIndex={-1} aria-labelledby="letter-title" className={sectionClass('letter')}><div className="chapter-inner">
          <div className="letter-scene">
            <Heading id="letter" title={<>A Letter <em>From My Side.</em></>} subtitle="Some things are easier to write than to say." reduced={reduced} />
            <Letter open={letterOpen} version={letterVersion} onOpen={() => setLetterOpen(true)} onReplay={() => { setLetterVersion(value => value + 1); go('letter'); }} />
          </div>
          <ChapterNav id="letter" go={go} />
        </div></section>
        <section id="ending" tabIndex={-1} aria-labelledby="ending-title" className={`${sectionClass('ending')} center`}><Ending reduced={reduced} active={visible.ending} go={go} replay={replay} readLetter={() => { setLetterOpen(true); setLetterVersion(value => value + 1); go('letter'); }} /></section>
      </main>
      <footer className="site-footer"><span>{config.secondaryTagline}</span><button className="text-button" onClick={() => go('beginning')}>Back to top <ArrowUp size={15} /></button></footer>
    </div>
  </MotionConfig></LazyMotion>;
}
