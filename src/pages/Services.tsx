
import { motion } from "framer-motion";
import {
  Code2,
  Layers3,
  Smartphone,
  Database,
  Cloud,
  Bot,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Web App Development",
    description:
      "Powerful web applications built to deliver seamless digital experiences.",
    icon: Code2,
  },
  {
    number: "02",
    title: "UI/UX & Design Systems",
    description:
      "Thoughtful interfaces and design systems that bring ideas to life.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Mobile Apps (iOS & Android)",
    description:
      "Mobile experiences designed for performance and usability.",
    icon: Smartphone,
  },
  {
    number: "04",
    title: "Backend & Database Systems",
    description:
      "Reliable backend architecture and database systems for your products.",
    icon: Database,
  },
  {
    number: "05",
    title: "Cloud & DevOps Deployment",
    description:
      "Cloud infrastructure and deployment built for dependable delivery.",
    icon: Cloud,
  },
  {
    number: "06",
    title: "AI Chatbots & Automation",
    description:
      "Intelligent automation and AI-powered solutions for modern businesses.",
    icon: Bot,
  },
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
      staggerChildren: 0.13,
    },
  },
};

function Services() {
  return (
    <>
      <section className="services-section" id="services">
        {/* SECTION HEADING */}
        <motion.div
          className="section-top"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div>
            <span className="section-kicker">01 / WHAT WE DO</span>
            <h2>
              Our <span>Solutions.</span>
            </h2>
          </div>

          <p>
            Custom digital products and high-performance MVPs,
            designed with serious intent and delivered in structured
            4-week sprints.
          </p>
        </motion.div>

        {/* STAGGERED SERVICE CARDS */}
        <motion.div
          className="service-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                variants={reveal}
                whileHover={{
                  y: -12,
                  scale: 1.025,
                  boxShadow: "0 22px 55px rgba(214, 173, 98, 0.13)",
                  transition: {
                    type: "spring",
                    stiffness: 240,
                    damping: 18,
                  },
                }}
              >
                <span className="service-number">
                  {service.number}
                </span>

                <motion.div
                  whileHover={{
                    rotate: 8,
                    scale: 1.15,
                    color: "#D6AD62",
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Icon size={30} strokeWidth={1.3} />
                </motion.div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <motion.span
                  className="service-arrow"
                  whileHover={{ x: 5, y: -5 }}
                >
                  <ArrowUpRight size={20} />
                </motion.span>
              </motion.article>
            );
          })}
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="section-kicker">02 / START SOMETHING</span>

          <h2>
            Have an
            <br />
            <span>Idea?</span>
          </h2>

          <p>
            Let's turn your idea into a digital product built
            with serious intent.
          </p>

          <motion.a
            href="mailto:fluxurioustech@gmail.com"
            className="contact-button"
            whileHover={{
              scale: 1.06,
              y: -5,
              boxShadow: "0 12px 35px rgba(214, 173, 98, 0.28)",
            }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Let's Talk <ArrowUpRight size={17} />
          </motion.a>
        </motion.div>

        <div className="contact-decoration">F.</div>
      </section>
    </>
  );
}

export default Services;
