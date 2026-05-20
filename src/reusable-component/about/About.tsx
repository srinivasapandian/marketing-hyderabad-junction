import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import './About.css';

import menu1 from '../../assets/menu1.png';
import menu2 from '../../assets/menu2.png';
import menu3 from '../../assets/menu3.png';
import menu4 from '../../assets/menu4.jpg';

export default function About() {
  const [flavorRef, flavorInView] = useInView() as [React.RefObject<HTMLElement>, boolean];

  return (
    <section id="about" className="hj-flavor" aria-label="Our passion for flavor" ref={flavorRef}>
      <motion.div
        className="hj-flavor-left"
        initial={{ opacity: 0, x: -30 }}
        animate={flavorInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="hj-flavor-side-card"><img src={menu1} alt="Naan and curry" /></div>
        <div className="hj-flavor-side-card"><img src={menu2} alt="Signature curry" /></div>
      </motion.div>

      <motion.div
        className="hj-flavor-center"
        initial={{ opacity: 0, y: 30 }}
        animate={flavorInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="hj-flavor-main-card"><img src={menu3} alt="Biryani platter" /></div>
        <h2>OUR PASSION FOR FLAVOR</h2>
        <p>
          We bring the authentic taste of Indian cuisine to the USA.
          Our chefs combine traditional recipes with fresh ingredients to create dishes that
          celebrate flavor, culture, and hospitality.
        </p>
        <Link
          to="/indian-restaurant-menu"
          className="hj-story-btn"
          style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
        >
          EXPLORE MENU
        </Link>
      </motion.div>

      <motion.aside
        className="hj-flavor-right"
        aria-label="Google images section"
        initial={{ opacity: 0, x: 30 }}
        animate={flavorInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="hj-google-panel">
          <img src={menu4} alt="Elegant Dining Space" className="hj-about-gallery-img" />
        </div>
      </motion.aside>
    </section>
  );
}
