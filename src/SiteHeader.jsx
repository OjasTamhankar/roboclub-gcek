import { useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  ['About', '#about'], ['Projects', '#projects'], ['Achievements', '#achievements'],
];
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export default function SiteHeader({ gallery = false }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="nav-wrap">
      <a className="brand" href={gallery ? `${asset('index.html')}#top` : '#top'} aria-label="RoboClub, back to top">
        <img src={asset('assets/roboclub-logo.png')} alt="" />
        <span>ROBOCLUB<small>GCE KARAD</small></span>
      </a>
      {!gallery && <button className="menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>}
      <nav id={gallery ? undefined : 'primary-navigation'} className={gallery ? 'navigation gallery-home-nav' : open ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
        {gallery ? <a className="nav-cta gallery-home-button" href={`${asset('index.html')}#top`}><ArrowLeft size={15} />Home</a> : <>
          {links.map(([label, href], i) => <a key={href} href={href} onClick={() => setOpen(false)}><span>0{i + 1}</span>{label}</a>)}
          <a className="nav-page-link" href={asset('gallery.html')} onClick={() => setOpen(false)}>Gallery <ArrowUpRight size={14} /></a>
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Get in touch <ArrowDownRight size={15} /></a>
        </>}
      </nav>
    </div>
  </header>;
}
