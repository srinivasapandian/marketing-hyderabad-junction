import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, WorkingHour } from '../../types';
import './Home.css';
import About from '../about/About';
import MenuSection from '../menu/Menu';
import Service from '../service/Service';
import Gallery from '../gallery/Gallery';
import { isReservationEnabledByBranch } from '../../utils/branchConfig';

import heroBg from '../../assets/hero-bg.png';
import designImg from '../../assets/design.png';
import mobileBg from '../../assets/mobile-bg2.png';

const DAY_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function formatHourTime(t: string): string {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const date = new Date();
  date.setHours(h, m, 0, 0);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
}

function buildHoursDisplay(hours: WorkingHour[]): { day: string; time: string }[] {
  const map: Record<string, WorkingHour> = {};
  hours.forEach((h) => { map[h.weekday] = h; });
  return DAY_ORDER.map((day) => {
    const entry = map[day];
    if (!entry || String(entry.isEnabled) === '0') return { day, time: 'Closed' };
    return { day, time: `${formatHourTime(entry.openingTime)} – ${formatHourTime(entry.closingTime)}` };
  });
}

interface HomeProps {
  onSignInClick?: () => void;
}

function Home(_props: HomeProps) {
  const dispatch = useDispatch();
  const slugData = useSelector((s: RootState) => s.slug.data);
  const isReservationEnabled = isReservationEnabledByBranch(slugData);
  const storeHours = slugData?.workingHours as WorkingHour[] | undefined;
  const onlineHours = slugData?.onlineWorkingHours as WorkingHour[] | undefined;
  const activeHours = storeHours ?? onlineHours ?? [];
  const hoursRows = activeHours.length > 0 ? buildHoursDisplay(activeHours) : null;

  return (
    <section id="home" className="hj-home" aria-label="Hyderabad Junction home">
      {/* Hero */}
      <div className="hj-hero-shell">
        {/* Mobile hero */}
        <div className="hj-mobile-hero-top" aria-label="Mobile hero top">
          <h1>
            <span className="hj-mobile-orange">SERVED HOT TRAVELLED</span>
            <br />
            <span className="hj-mobile-orange">FAR,</span>
            <br />
            <span className="hj-mobile-blue">LOVED EVERYWHERE</span>
          </h1>
          <img src={designImg} alt="" aria-hidden="true" className="hj-hero-divider-img" />
        </div>

        <div className="hj-hero-wrap">
          <img src={heroBg} alt="Hyderabad Junction biryani hero" className="hj-hero-image" />

          <div className="hj-hero-copy-right" aria-label="Hero heading">
            <h1>
              SERVED HOT
              <br />
              <span>TRAVELLED FAR,</span>
              <br />
              LOVED EVERYWHERE
            </h1>
            <img src={designImg} alt="" aria-hidden="true" className="hj-hero-divider-img" />
          </div>
        </div>

        <div className="hj-hero-copy-left" aria-label="Hero description">
          <p>From aromatic biryanis to refreshing sides and indulgent desserts — every dish is made with passion and authenticity.</p>
          <a
            href="https://hyd-jn.maghil.com/restaurant/hyderabad-junction-tx/menu/Pickup"
            className="hj-hero-btn"
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            EXPLORE MENU
          </a>
        </div>

        {/* Mobile decorative bottom image */}
        <div className="hj-mobile-hero-bottom" aria-hidden="true">
          <img src={mobileBg} alt="" className="hj-mobile-bottom-img" />
        </div>
      </div>

      {/* About Section */}
      <About />

      {/* Menu Section (including carousel and specials) */}
      <MenuSection />

      {/* Services Section */}
      <Service />

      {/* Gallery Section */}
      <Gallery />
    </section>
  );
}

export default Home;
