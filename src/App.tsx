
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import "./App.css";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
];

function WebsiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const location = useLocation();

  return (
    <main onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}>
      <div
        className="cursor-glow"
        style={{ left: cursor.x, top: cursor.y }}
      />

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* NAVIGATION */}
      <header className="navbar">
        <Link
          to="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-symbol">F.</span>
          <span className="brand-name">
            FLUXURIOUS<span>TECH</span>
          </span>
        </Link>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={location.pathname === item.path ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <Link
          to="/services"
          className="nav-cta"
          onClick={() => setMenuOpen(false)}
        >
          Let's Talk <ArrowUpRight size={16} />
        </Link>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* PAGE CONTENT WITH TRANSITIONS */}
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{
            opacity: 0,
            y: 18,
            filter: "blur(5px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          exit={{
            opacity: 0,
            y: -12,
            filter: "blur(4px)",
          }}
          transition={{
            duration: 0.45,
            ease: "easeInOut",
          }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </motion.div>
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-main">
          <Link to="/" className="brand">
            <span className="brand-symbol">F.</span>
            <span className="brand-name">
              FLUXURIOUS<span>TECH</span>
            </span>
          </Link>

          <p>
            Custom digital products and high-performance MVPs,
            designed with serious intent and delivered in structured
            4-week sprints.
          </p>
        </div>

        <div className="footer-column">
          <h4>Solutions</h4>
          <Link to="/services">Web App Development</Link>
          <Link to="/services">UI/UX & Design Systems</Link>
          <Link to="/services">Mobile Apps</Link>
          <Link to="/services">Backend & Database Systems</Link>
          <Link to="/services">Cloud & DevOps</Link>
          <Link to="/services">AI Chatbots & Automation</Link>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <Link to="/">Home Overview</Link>
          <Link to="/about">About Our Studio</Link>
          <Link to="/services">Our Services</Link>
        </div>

        <div className="footer-column">
          <h4>Contact</h4>
          <a href="mailto:fluxurioustech@gmail.com">
            fluxurioustech@gmail.com
          </a>
          <a href="tel:+918591903004">+91 8591903004</a>
          <span>Thane, Mumbai Metro, India</span>
          <span>Engineered in Mumbai, India</span>
          <span>IST (UTC+5:30)</span>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Fluxurious Tech. All rights reserved.</span>
          <span>Innovation · Design · Technology</span>
          <Link to="/">Back to top ↑</Link>
        </div>
      </footer>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <WebsiteLayout />
    </BrowserRouter>
  );
}

export default App;
