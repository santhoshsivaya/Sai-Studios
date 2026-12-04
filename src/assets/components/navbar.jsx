
import { useState } from "react";
import { Camera, ArrowRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["Services", "#services"],
    ["Packages", "#packages"],
    ["Gallery", "#gallery"],
    ["Why Us", "#why-us"],
    ["Testimonials", "#testimonials"],
    ["FAQ", "#faq"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="navbar">
      <a
        href="#home"
        className="logo"
        onClick={() => setMenuOpen(false)}
      >
        <Camera size={27} />
        <span>SAI STUDIO</span>
      </a>

      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="nav-btn"
        onClick={() => setMenuOpen(false)}
      >
        Book Now <ArrowRight size={16} />
      </a>
    </nav>
  );
}
