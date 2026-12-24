
import Hero3D from "../components/Hero3D";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Sparkles size={14} />
            <span>ACCEPTING Q2/Q3 PROJECTS · RAPID 4-WEEK SPRINTS</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
          >
            Who We
            <br />
            <span className="gold-text">Are.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
          >
            A creative tech team building smart digital solutions.
            <br />
            We design and develop web experiences that help businesses
            grow and ideas come to life.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <motion.a
              href="/#contact"
              className="primary-button"
              whileHover={{
                scale: 1.06,
                y: -5,
                boxShadow: "0 12px 35px rgba(214, 173, 98, 0.28)",
              }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Start Your Project <ArrowUpRight size={17} />
            </motion.a>

            <motion.a
              href="/#projects"
              className="secondary-button"
              whileHover={{
                scale: 1.05,
                y: -4,
                borderColor: "#D6AD62",
              }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              View Our Work
            </motion.a>
          </motion.div>
        </div>

        {/* 3D VISUAL */}
        <motion.div
          className="visual-stage"
          initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          <Hero3D />

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="floating-tag tag-top">
            IDEAS ✳ INTO REALITY
          </div>

          <div className="floating-tag tag-bottom">
            BUILT TO CREATE IMPACT
          </div>

          <div className="sparkle sparkle-one">✦</div>
          <div className="sparkle sparkle-two">✧</div>
        </motion.div>

        <div className="hero-bottom">
          <span>INNOVATION · DESIGN · TECHNOLOGY</span>
          <a href="/about">EXPLORE OUR STUDIO ↓</a>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        className="projects-section next-section"
        id="projects"
      >
        <motion.div
          className="section-top"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div>
            <span className="section-kicker">02 / OUR WORK</span>
            <h2>
              Let's Build
              <br />
              <span>Something Great.</span>
            </h2>
          </div>

          <p>
            Have an idea? Let's turn it into a digital product built
            with serious intent.
          </p>
        </motion.div>

        <motion.div
          className="project-placeholder"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{
            y: -10,
            scale: 1.015,
            boxShadow: "0 25px 60px rgba(214, 173, 98, 0.12)",
            transition: {
              type: "spring",
              stiffness: 180,
              damping: 18,
            },
          }}
        >
          <div className="project-art">
            <div className="project-art-circle" />
            <div className="project-art-line" />
            <span>F.</span>
          </div>

          <div className="project-info">
            <span>FEATURED CASE STUDIES</span>
            <h3>Bring Your Idea to Life.</h3>
            <p>
              Custom digital products and high-performance MVPs,
              designed with serious intent.
            </p>

            <a href="/services" aria-label="Explore services">
              <ArrowUpRight size={22} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="section-kicker">03 / GET IN TOUCH</span>

          <h2>
            Start Your
            <br />
            <span>Project.</span>
          </h2>

          <p>
            Ready to bring your idea to life? Connect with the
            Fluxurious Tech team.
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

export default Home;
