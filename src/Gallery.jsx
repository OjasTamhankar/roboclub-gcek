import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import SiteHeader from './SiteHeader.jsx';
import items from './data/galleryItems.json';

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
const categories = ['All moments', 'Robocon', 'Aerothon', 'Team'];
const counts = Object.fromEntries(categories.map((category) => [category, category === 'All moments' ? items.length : items.filter((item) => item.category === category).length]));
const categoryNotes = {
  Robocon: 'Team Roboprimus / competition, builds, and moments around the arena',
  Aerothon: 'Team Abhedya / SAE Aerothon and induction',
  Team: 'RoboClub / induction, faculty, and club life',
};
const categoryNumbers = { Robocon: '01', Aerothon: '02', Team: '03' };

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All moments');
  const [selected, setSelected] = useState(null);
  const visibleGroups = useMemo(() => {
    const selectedCategories = activeCategory === 'All moments' ? categories.slice(1) : [activeCategory];
    return selectedCategories.map((category) => ({ category, photos: items.filter((item) => item.category === category) }));
  }, [activeCategory]);
  const visibleItems = visibleGroups.flatMap((group) => group.photos);

  const moveSelection = (step) => setSelected((current) => {
    const index = visibleItems.findIndex((item) => item.image === current?.image);
    return visibleItems[(index + step + visibleItems.length) % visibleItems.length];
  });

  useEffect(() => {
    if (!selected) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowRight') moveSelection(1);
      if (event.key === 'ArrowLeft') moveSelection(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected, visibleItems]);

  return <div className="gallery-page" id="gallery-top">
    <SiteHeader gallery />
    <main>
      <section className="gallery-intro">
        <div className="gallery-intro-inner">
          <div className="gallery-intro-copy">
            <div className="gallery-eyebrow"><span /> ROBOCLUB / FIELD NOTES</div>
            <h1>People.<br />Projects.<br /><em>In motion.</em></h1>
            <p>A look back at the builds, competition days, and club moments that make the work ours.</p>
          </div>
          <div className="gallery-intro-aside">
            <span className="gallery-index">05 / ARCHIVE</span>
            <div className="gallery-intro-rule" />
            <div className="gallery-stat"><strong>{String(items.length).padStart(2, '0')}</strong><span>FRAMES<br />FROM THE CLUB</span></div>
            <span className="gallery-aside-note">GOVERNMENT COLLEGE<br />OF ENGINEERING, KARAD</span>
          </div>
          <a href="#gallery-grid" className="gallery-scroll">SCROLL THE ARCHIVE <ArrowDownRight size={15} /></a>
        </div>
      </section>

      <section className="gallery-archive" id="gallery-grid">
        <div className="gallery-archive-head">
          <div><div className="gallery-section-label">01 / THE ARCHIVE</div><h2>Collected<br /><span>along the way.</span></h2></div>
          <p>Competition floors, workshop builds, new faces and familiar ones. A few views into RoboClub life.</p>
        </div>
        <div className="gallery-filters" role="group" aria-label="Filter gallery by event">
          {categories.map((category) => <button key={category} type="button" className={activeCategory === category ? 'is-active' : ''} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category}><span>{category}</span><b>{String(counts[category]).padStart(2, '0')}</b></button>)}
        </div>
        <div className="gallery-grid" aria-live="polite">
          {visibleGroups.map(({ category, photos }) => <section className="gallery-group" key={category} aria-labelledby={`gallery-${category.toLowerCase()}`}>
            <div className="gallery-group-heading"><div><span>{categoryNumbers[category]} / EVENT ARCHIVE</span><h3 id={`gallery-${category.toLowerCase()}`}>{category}</h3></div><p>{categoryNotes[category]} <b>{String(photos.length).padStart(2, '0')} PHOTOS</b></p></div>
            <div className="gallery-group-grid">{photos.map((item, index) => <button className={`gallery-card ${index === 0 ? 'gallery-card-feature' : ''}`} key={item.image} type="button" onClick={() => setSelected(item)} aria-label={`Open ${item.caption}, ${item.category}`}>
              <span className="gallery-card-image"><img src={asset(item.image)} alt={item.caption} loading="lazy" /><span className="gallery-card-open"><ArrowUpRight size={18} /></span></span>
              <span className="gallery-card-caption"><span><b>{item.caption}</b><small>{item.category.toUpperCase()} / GCEK</small></span><span className="gallery-card-number">{String(index + 1).padStart(2, '0')}</span></span>
            </button>)}</div>
          </section>)}
        </div>
      </section>
    </main>
    <footer className="gallery-footer"><a className="gallery-footer-brand" href={asset('index.html')}>ROBOCLUB <span>GCE KARAD</span></a><span>ROBOTICS / ENGINEERING / INNOVATION</span><a href="#gallery-top">BACK TO TOP ↑</a></footer>
    {selected && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={`${selected.caption} photo`} onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
      <button className="lightbox-close" type="button" onClick={() => setSelected(null)} aria-label="Close photo viewer"><X size={22} /></button>
      <button className="lightbox-arrow lightbox-prev" type="button" onClick={() => moveSelection(-1)} aria-label="Previous photo"><ArrowLeft size={20} /></button>
      <figure><img src={asset(selected.image)} alt={selected.caption} /><figcaption><span>{selected.caption}</span><small>{selected.category.toUpperCase()} / GCEK</small></figcaption></figure>
      <button className="lightbox-arrow lightbox-next" type="button" onClick={() => moveSelection(1)} aria-label="Next photo"><ArrowRight size={20} /></button>
    </div>}
  </div>;
}

export default Gallery;
