import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import './Gallery.css';

import gallery1 from '../../assets/gallery1.png';
import gallery2 from '../../assets/gallery2.png';
import gallery3 from '../../assets/gallery3.png';
import gallery4 from '../../assets/gallery4.png';
import gallery5 from '../../assets/gallery5.png';
import trainImg from '../../assets/train.png';
import styleImg from '../../assets/style.png';

const GALLERY_IMAGES = [
  { src: gallery1, alt: 'Chef Crafted Plating' },
  { src: gallery2, alt: 'Elegant Dining Space' },
  { src: gallery3, alt: 'Warm Ambience' },
  { src: gallery4, alt: 'Scenic Rooftop Dining' },
  { src: gallery5, alt: 'Fine Dining Experience' },
];

export default function Gallery() {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);
  const [galleryRef, galleryInView] = useInView() as [React.RefObject<HTMLElement>, boolean];

  const scrollGallery = (direction: number) => {
    if (!galleryTrackRef.current) return;
    const track = galleryTrackRef.current;
    const firstCard = track.querySelector<HTMLElement>('.hj-gallery-card');
    if (!firstCard) return;
    const gap = parseFloat(getComputedStyle(track).gap || '0');
    track.scrollBy({ left: direction * (firstCard.getBoundingClientRect().width + gap), behavior: 'smooth' });
  };

  const openGallery = (idx: number) => setGalleryIndex(idx);
  const closeGallery = () => setGalleryIndex(null);
  const prevGallery = () => setGalleryIndex(i => i !== null ? (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length : null);
  const nextGallery = () => setGalleryIndex(i => i !== null ? (i + 1) % GALLERY_IMAGES.length : null);

  useEffect(() => {
    if (galleryIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGalleryIndex(null);
      if (e.key === 'ArrowLeft') prevGallery();
      if (e.key === 'ArrowRight') nextGallery();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [galleryIndex]);

  return (
    <section id="gallery" className="hj-gallery" aria-label="Gallery section" ref={galleryRef}>
      <motion.div
        className="hj-section-title-wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={galleryInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="hj-ribbon" style={{ backgroundImage: `url(${styleImg})` }}>GALLERY</div>
        <img src={trainImg} alt="" aria-hidden="true" className="hj-ribbon-train" />
      </motion.div>

      <motion.div
        className="hj-gallery-marquee"
        initial={{ opacity: 0 }}
        animate={galleryInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <button type="button" className="hj-gallery-arrow hj-gallery-arrow-left" onClick={() => scrollGallery(-1)} aria-label="Scroll gallery left">
          &#8249;
        </button>

        <div className="hj-gallery-track" ref={galleryTrackRef}>
          {GALLERY_IMAGES.map((item, index) => (
            <figure
              className="hj-gallery-card"
              key={index}
              onClick={() => openGallery(index)}
              style={{ cursor: 'pointer' }}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
            </figure>
          ))}
        </div>

        <button type="button" className="hj-gallery-arrow hj-gallery-arrow-right" onClick={() => scrollGallery(1)} aria-label="Scroll gallery right">
          &#8250;
        </button>
      </motion.div>

      <AnimatePresence>
        {galleryIndex !== null && (
          <motion.div
            className="hj-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeGallery}
          >
            <motion.div
              className="hj-modal"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="hj-modal-close" onClick={closeGallery} aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
              <button className="hj-modal-nav hj-modal-prev" onClick={prevGallery} aria-label="Previous">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button className="hj-modal-nav hj-modal-next" onClick={nextGallery} aria-label="Next">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
              <img src={GALLERY_IMAGES[galleryIndex].src} alt={GALLERY_IMAGES[galleryIndex].alt} />
              <div className="hj-modal-footer">
                <span className="hj-modal-caption">{GALLERY_IMAGES[galleryIndex].alt}</span>
                <span className="hj-modal-counter">{galleryIndex + 1} / {GALLERY_IMAGES.length}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
