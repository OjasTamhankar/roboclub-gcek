import { useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowRight, Mail, Menu, Play, X } from 'lucide-react';
import { contact, domains, projects, resources } from './data/siteContent.js';

const links = [
  ['About', '#about'], ['Projects', '#projects'],
  ['Achievements', '#achievements'], ['Contact', '#contact'],
];
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="nav-wrap">
      <a className="brand" href="#top" aria-label="RoboClub, back to top">
        <img src={asset('assets/roboclub-logo.png')} alt="" />
        <span>ROBOCLUB<small>GCE KARAD</small></span>
      </a>
      <button className="menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav id="primary-navigation" className={open ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
        {links.map(([label, href], i) => <a key={href} href={href} onClick={() => setOpen(false)}><span>0{i + 1}</span>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Get in touch <ArrowDownRight size={15} /></a>
      </nav>
    </div>
  </header>;
}

function Hero() {
  return <section className="hero" id="top">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-inner">
      <div className="hero-copy">
        <p className="eyebrow"><i /> Government College of Engineering, Karad</p>
        <h1>We don’t just<br />imagine<span>.</span><br /><em>We build.</em></h1>
        <p className="hero-description">A student-driven community exploring robotics, engineering and innovation through hands-on development and experimentation.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore our work <ArrowRight size={17} /></a>
          <a className="button button-text" href="#about">About RoboClub <ArrowDown size={16} /></a>
        </div>
        <div className="hero-index"><span>01 / 04</span><span>ROBOTICS&nbsp; / &nbsp;ENGINEERING&nbsp; / &nbsp;INNOVATION</span></div>
      </div>
      <div className="hero-visual">
        <div className="hero-image-frame"><img src={asset('assets/robocon-team.webp')} alt="RoboClub team at Robocon 2025" fetchPriority="high" /></div>
        <div className="hero-stamp"><span>GCEK</span><b>R</b><span>ROBOTICS<br />COMMUNITY</span></div>
        <div className="hero-caption"><span>FIELD NOTES — 2025</span><span>BUILD / TEST / REPEAT</span></div>
        <div className="hero-side-label">A COMMUNITY IN MOTION · 17°16' N 74°11' E</div>
      </div>
    </div>
    <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
  </section>;
}

function SectionHeading({ index, label, title, dark = false }) {
  return <div className={`section-heading ${dark ? 'on-dark' : ''}`}>
    <div className="section-kicker"><span>{index} /</span> {label}</div>
    <h2>{title}</h2>
  </div>;
}

function TeamVideo() {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  return <div className={`team-video-frame${started ? ' is-playing' : ''}`}>
    <video ref={videoRef} className="team-video" controls preload="metadata" playsInline poster={asset('assets/Thumbnail.png')} aria-label="RoboClub Team Roboprimus introduction video from Robocon 2025" onPlay={() => setStarted(true)}>
      <source src={asset('assets/team-intro-robocon-2025.mp4')} type="video/mp4" />Your browser does not support the video element.
    </video>
    {!started && <button className="video-play" type="button" onClick={() => videoRef.current?.play()} aria-label="Play the RoboClub team introduction video"><span className="video-play-icon"><Play size={25} fill="currentColor" /></span><span className="video-play-label">WATCH TEAM FILM <ArrowRight size={14} /></span></button>}
  </div>;
}

function About() {
  return <section className="about section-pad" id="about">
    <div className="container">
      <SectionHeading index="01" label="WHO WE ARE" title={<>Curiosity,<br />made tangible<span>.</span></>} />
      <div className="about-body">
        <p className="about-lead">RoboClub at Government College of Engineering, Karad is a student-driven technical community dedicated to robotics, innovation and hands-on engineering.</p>
        <div className="about-copy"><p>We bring together students who want to design, build and experiment with technology. Here, ideas move beyond theory into working prototypes and engineering solutions.</p><p>Through collaborative projects, technical exploration and competitions, members gain practical experience across disciplines—while learning to stay curious, work as a team and keep improving.</p></div>
      </div>
      <div className="domain-block"><div className="mini-label">WHERE WE GET HANDS-ON</div><div className="domain-list">{domains.map((d, i) => <div key={d}><span>0{i + 1}</span>{d}<ArrowDownRight size={15} /></div>)}</div></div>
      <div className="film-block" id="team-film"><div className="film-info"><div className="mini-label">MEET THE TEAM</div><h3>Built together.<br />Moving forward.</h3><p>A glimpse of the people behind Team Roboprimus and their Robocon 2025 journey.</p><span className="film-meta">TEAM INTRO · ROBOCON 2025</span></div><TeamVideo /></div>
      <div className="infra-block"><div><div className="mini-label">THE WORKSPACE</div><h3>Ideas need<br />room to work.</h3></div><div className="infra-copy"><p>Our workspace is equipped with hardware and prototyping resources that help members move from ideas to working systems.</p><div className="resource-list">{resources.map((r, i) => <span key={r}><b>0{i + 1}</b>{r}</span>)}</div></div></div>
    </div>
  </section>;
}

function Projects() {
  return <section className="projects section-pad" id="projects"><div className="container">
    <div className="projects-head"><SectionHeading index="02" label="SELECTED WORK" title={<>From brief<br />to <span>built.</span></>} /><p>Two teams. Different challenges. One instinct: make the idea work in the real world.</p></div>
    {projects.map((p, i) => <article className={`project-row ${i % 2 ? 'project-reverse' : ''}`} key={p.number}>
      <div className="project-photo"><img src={asset(p.image)} alt={p.imageAlt} loading="lazy" /><span>{p.imageNote}</span><b>{p.number}</b></div>
      <div className="project-copy"><div className="project-meta"><span>{p.team}</span><span>{p.competition}</span></div><h3>{p.title}</h3><h4>{p.name}</h4><p>{p.summary}</p><div className="project-foot"><span>ENGINEERING IN PRACTICE</span><ArrowDownRight size={19} /></div></div>
    </article>)}
  </div></section>;
}

function Achievements() {
  return <section className="achievements section-pad" id="achievements"><div className="container">
    <SectionHeading index="03" label="ON THE FIELD" title={<>Show up.<br /><span>Step up.</span></>} dark />
    <div className="achievement-layout"><article className="achievement-feature"><div className="result-top"><span>DD ROBOCON</span><span>TEAM ROBOPRIMUS</span></div><div className="result-main"><span className="result-label">FIRST-STAGE RESULT</span><div className="result-rank">AIR <strong>03</strong></div><div className="result-score"><strong>98</strong><span>/ 100<br />SCORE</span></div></div><div className="result-bottom"><span>DD ROBOCON · FIRST STAGE</span><span className="verify-note">YEAR & OFFICIAL WORDING TO VERIFY</span></div></article>
      <article className="participation"><div className="mini-label">COMPETITION / PROJECT</div><div className="participation-number">02</div><h3>SAE<br />Aerothon</h3><p>Team Abhedya’s autonomous disaster-management drone initiative.</p><div className="participation-foot"><span>TEAM ABHEDYA</span><span>PARTICIPATION</span></div></article></div>
    <div className="achievement-photo"><img src={asset('assets/robocon-team-2.webp')} alt="Team Roboprimus together at the Robocon 2025 event" loading="lazy" /><span>TEAM ROBOPRIMUS · ROBOCON 2025</span></div>
  </div></section>;
}

function Footer() {
  return <footer className="footer section-pad" id="contact"><div className="container"><div className="footer-top"><div className="mini-label">04 / KEEP MAKING</div><h2>Have an idea?<br /><span>Let’s build it.</span></h2><div className="contact-options"><a href={contact.linkedin} target="_blank" rel="noreferrer"><span className="linkedin-icon" aria-hidden="true">in</span><span>Connect on LinkedIn</span><ArrowRight size={15} /></a><a href={`mailto:${contact.email}`}><Mail size={17} /><span>{contact.email}</span><ArrowRight size={15} /></a></div><a className="contact-mark" href="#top" aria-label="Back to top"><ArrowDownRight size={30} /></a></div><div className="footer-bottom"><a className="footer-brand" href="#top"><img src={asset('assets/roboclub-logo.png')} alt="" /><span>ROBOCLUB<small>Government College of Engineering, Karad</small></span></a><p>Robotics / Engineering / Innovation</p><span className="copyright">© {new Date().getFullYear()} ROBOCLUB GCEK</span></div></div></footer>;
}

export default function App() {
  return <><Header /><main><Hero /><About /><Projects /><Achievements /></main><Footer /></>;
}
