import React, { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../types';
import { useInView } from '../../hooks/useInView';
import ExclusiveItemCard from '../../components/exclusiveItemCard/ExclusiveItemCard';
import { getMenuRequest } from '../../redux/menu/menuActions';
import { transformMenuResponse } from '../../utils/menuTransformer';
import './Menu.css';

import appetizersImg from '../../assets/appitizers.png';
import entreesImg from '../../assets/entrees.png';
import dessertsImg from '../../assets/desserts.png';
import trainImg from '../../assets/train.png';
import styleImg from '../../assets/style.png';

const MENU_CARDS = [
  { title: 'APPETIZERS', likes: '243k Likes', image: appetizersImg },
  { title: 'ENTREES', likes: '233k Likes', image: entreesImg },
  { title: 'DESSERTS', likes: '314k Likes', image: dessertsImg },
];

export default function MenuSection() {
  const menuTrackRef = useRef<HTMLDivElement>(null);
  const [menuRef, menuInView] = useInView() as [React.RefObject<HTMLElement>, boolean];
  const [specialsRef, specialsInView] = useInView() as [React.RefObject<HTMLElement>, boolean];

  const dispatch = useDispatch();
  const {
    data: rawMenuData,
    loading: menuLoading,
    orderType: menuOrderType,
  } = useSelector((state: RootState) => state.menu);

  useEffect(() => {
    if (menuLoading) return;
    if (menuOrderType !== 'Pickup' || !rawMenuData) {
      dispatch(getMenuRequest('Pickup'));
    }
  }, [dispatch, menuLoading, menuOrderType, rawMenuData]);

  const specialGroups = useMemo(() => {
    if (!rawMenuData) return [];
    return transformMenuResponse(rawMenuData).specialGroups || [];
  }, [rawMenuData]);

  const scrollMenu = (direction: number) => {
    if (!menuTrackRef.current) return;
    const track = menuTrackRef.current;
    const firstCard = track.querySelector<HTMLElement>('.hj-menu-card');
    if (!firstCard) return;
    const gap = parseFloat(getComputedStyle(track).gap || '0');
    track.scrollBy({ left: direction * (firstCard.getBoundingClientRect().width + gap), behavior: 'smooth' });
  };

  return (
    <>
      <section id="menu" className="hj-menu-scroll" aria-label="Menu carousel" ref={menuRef}>
        <motion.div
          className="hj-section-title-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={menuInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="hj-ribbon" style={{ backgroundImage: `url(${styleImg})` }}>MENU</div>
          <img src={trainImg} alt="" aria-hidden="true" className="hj-ribbon-train" />
        </motion.div>

        <motion.div
          className="hj-menu-shell"
          initial={{ opacity: 0, y: 30 }}
          animate={menuInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <button type="button" className="hj-menu-arrow hj-menu-arrow-left" onClick={() => scrollMenu(-1)} aria-label="Scroll menu left">
            &#8249;
          </button>

          <div className="hj-menu-track" ref={menuTrackRef}>
            {MENU_CARDS.map((item) => (
              <article className="hj-menu-card" key={item.title}>
                <div className="hj-menu-card-copy">
                  <h3>{item.title}</h3>
                  <p>{item.likes}</p>
                  <Link to="/indian-restaurant-menu" className="hj-menu-card-btn">VIEW MORE</Link>
                </div>
                <img src={item.image} alt={item.title} />
              </article>
            ))}
          </div>

          <button type="button" className="hj-menu-arrow hj-menu-arrow-right" onClick={() => scrollMenu(1)} aria-label="Scroll menu right">
            &#8250;
          </button>
        </motion.div>
      </section>

      {specialGroups.length > 0 && (
        <section className="hj-specials" ref={specialsRef}>
          <motion.div
            className="hj-section-title-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={specialsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="hj-ribbon hj-ribbon--specials" style={{ backgroundImage: `url(${styleImg})` }}>CHEF'S PICKS</div>
            <img src={trainImg} alt="" aria-hidden="true" className="hj-ribbon-train" />
          </motion.div>

          <motion.div
            className="hj-specials-inner container"
            initial={{ opacity: 0, y: 30 }}
            animate={specialsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="hj-specials-head">
              <p className="hj-specials-desc">Handpicked favorites, made fresh and served with tradition.</p>
              <Link to="/indian-restaurant-menu" className="hj-story-btn">
                View Full Menu
              </Link>
            </div>

            <div className="hj-specials-cards">
              {specialGroups.flatMap(group =>
                group.content.map(entry => (
                  <div key={entry.menuData.id || entry.dishName} className="hj-specials-slide">
                    <ExclusiveItemCard item={entry.menuData} />
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </section>
      )}
    </>
  );
}
