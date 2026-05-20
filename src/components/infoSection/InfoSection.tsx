
import { motion } from 'framer-motion';
import './InfoSection.css';
import businessHoursJson from '../../pages/businessHours.json';

const DAY_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

type JsonDayHours = { open: string; close: string };
type JsonHoursMap = Record<string, JsonDayHours>;

function buildHoursFromJson(hours: JsonHoursMap): { day: string; time: string }[] {
  return DAY_ORDER.map((day) => {
    const entry = hours[day];
    if (!entry) return { day, time: 'Closed' };
    return { day, time: `${entry.open} – ${entry.close}` };
  });
}

const staticRows = buildHoursFromJson(businessHoursJson.businessHours as unknown as JsonHoursMap);

export default function InfoSection() {
  const rows = staticRows;

  return (
    <section className="info" id="contact">
      <div className="container info__inner">

        {/* Left side: Order Online button */}
        <div className="info__btns">
          <a
            href="https://hyd-jn.maghil.com/restaurant/hyderabad-junction-tx/menu/Pickup"
            className="info__btn info__btn--filled"
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            Order Online
          </a>
        </div>

        {/* Right side: Business hours */}
        <motion.div
          className="info__hours"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          <div className="info__hours-header">
            <p className="info__hours-label"><i className="fas fa-clock" /> Business Hours</p>

          </div>

          <div className="info__hours-grid">
            {rows && rows.map(({ day, time }) => (
              <p key={day} className="info__hours-row">
                <span className="info__hours-day">{day}</span>
                <span className={`info__hours-time${time === 'Closed' ? ' info__hours-time--closed' : ''}`}>{time}</span>
              </p>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
