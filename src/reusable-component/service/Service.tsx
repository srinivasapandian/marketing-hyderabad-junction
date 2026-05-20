import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import './Service.css';

import service1 from '../../assets/service1.png';
import service2 from '../../assets/service2.png';
import service3 from '../../assets/service3.png';
import service4 from '../../assets/service4.png';
import trainImg from '../../assets/train.png';
import styleImg from '../../assets/style.png';

const SERVICE_CARDS = [
  { title: 'DINE IN', image: service1, desc: 'Enjoy a warm and inviting dining experience.Savor every bite in a cozy atmosphere.' },
  { title: 'HOME DELIVERY', image: service2, desc: 'Fresh flavors delivered right to your doorstep.Enjoy restaurant-quality meals at home.' },
  { title: 'FRESHLY SERVED', image: service3, desc: 'Prepared fresh with quality ingredients every day.Taste the goodness in every serving.' },
  { title: 'EVENT HOSTING', image: service4, desc: 'Create unforgettable moments with our event services.Perfect food and ambiance for every celebration.' },
];

export default function Service() {
  const [serviceRef, serviceInView] = useInView() as [React.RefObject<HTMLElement>, boolean];

  return (
    <section id="services" className="hj-services" aria-label="Services section" ref={serviceRef}>
      <motion.div
        className="hj-section-title-wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={serviceInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="hj-ribbon" style={{ backgroundImage: `url(${styleImg})` }}>SERVICES</div>
        <img src={trainImg} alt="" aria-hidden="true" className="hj-ribbon-train" />
      </motion.div>

      <div className="hj-services-grid">
        {SERVICE_CARDS.map((service, i) => (
          <motion.article
            className="hj-service-card"
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            animate={serviceInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
          >
            <img src={service.image} alt={service.title} className="hj-service-icon" />
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
