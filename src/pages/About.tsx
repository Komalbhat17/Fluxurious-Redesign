
import { motion } from "framer-motion";
import { ShieldCheck, Clock3 } from "lucide-react";

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "7 Days", label: "Average Delivery" },
  { value: "24/7", label: "Support Available" },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

function About() {
  return (
    <>
      <section className="about-section" id="about">
        <motion.div
          className="about-heading"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="section-kicker">01 / ABOUT US</span>

          <h2>
            A CREATIVE TECH TEAM
            <br />
            <span>BUILDING SMART SOLUTIONS.</span>
          </h2>
        </motion.div>

        <motion.div
          className="about-content"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="about-line" />
          <p>
            A creative tech team building smart digital solutions.
            We design and develop web experiences that help businesses
            grow and ideas come to life.
          </p>
        </motion.div>

        {/* ANIMATED STATS */}
        <motion.div
          className="about-bottom stats-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {stats.map((stat) => (
            <motion.div
              className="stat-item"
              key={stat.label}
              variants={reveal}
              whileHover={{
                y: -8,
                scale: 1.04,
                transition: { type: "spring", stiffness: 250 },
              }}
            >
              <h3>{stat.value}</h3>
              <span>{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* ANIMATED QUOTE */}
        <motion.div
          className="quote-section"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="quote-mark">“</span>

          <blockquote>
            Innovation happens when people from different backgrounds
            work together.
          </blockquote>

          <span className="quote-author">
            — Reid Hoffman, Co-founder of LinkedIn
          </span>
        </motion.div>
      </section>

      {/* STUDIO STANDARDS */}
      <section className="services-section standards-section">
        <motion.div
          className="section-top"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div>
            <span className="section-kicker">02 / OUR COMMITMENT</span>
            <h2>
              Studio <span>Standards.</span>
            </h2>
          </div>

          <p>Direct Founder & Senior Engineer Access.</p>
        </motion.div>

        <motion.div
          className="service-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.article
            className="service-card"
            variants={reveal}
            whileHover={{
              y: -10,
              scale: 1.02,
              transition: { type: "spring", stiffness: 220 },
            }}
          >
            <ShieldCheck size={30} strokeWidth={1.3} />
            <h3>100% IP Ownership</h3>
            <p>Full code repository & Figma source handover.</p>
          </motion.article>

          <motion.article
            className="service-card"
            variants={reveal}
            whileHover={{
              y: -10,
              scale: 1.02,
              transition: { type: "spring", stiffness: 220 },
            }}
          >
            <Clock3 size={30} strokeWidth={1.3} />
            <h3>4-Week Production Handover</h3>
            <p>From kickoff to live verified deployment.</p>
          </motion.article>
        </motion.div>
      </section>
    </>
  );
}

export default About;
