import { useState } from "react";
import { Menu, X, Gem } from "lucide-react";

const links = [
  ["Home", "/"],
  ["Collections", "/collections"],
  ["Featured", "/featured"],
  ["Our Story", "/our-story"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="/">
        <Gem size={23} />
        <span className="brand-name">DUBAI JEWELLERS</span>
        <span className="brand-tagline">TIMELESS ELEGANCE</span>
      </a>

      <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? "nav-links nav-open" : "nav-links"}>
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="button button-outline nav-cta" href="/contact">Visit our shop</a>
      </nav>
    </header>
  );
}