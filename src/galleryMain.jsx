import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import './contact.css';
import './gallery.css';
import './visual-fixes.css';

class GalleryBoundary extends React.Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) return <main className="gallery-load-error"><p>ROBOCLUB / GALLERY</p><h1>The gallery could not load.</h1><pre>{this.state.error.message}</pre><a href="./index.html">Return to the RoboClub homepage <span>↗</span></a></main>;
    return this.props.children;
  }
}

const root = createRoot(document.getElementById('root'));
root.render(<main className="gallery-loading">Opening the RoboClub photo archive…</main>);
import('./Gallery.jsx').then(({ default: Gallery }) => {
  root.render(<React.StrictMode><GalleryBoundary><Gallery /></GalleryBoundary></React.StrictMode>);
}).catch((error) => {
  console.error('RoboClub Gallery module failed to load.', error);
  root.render(<main className="gallery-load-error"><p>ROBOCLUB / GALLERY</p><h1>The gallery could not load.</h1><pre>{error.message}</pre><a href="./index.html">Return to the RoboClub homepage <span>↗</span></a></main>);
});
