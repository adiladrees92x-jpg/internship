import { ArrowUpRight } from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { collections } from "../data/products.js";

export default function Collections() {
  return (
    <>
      <Navbar />
      <main>
        <section className="inner-hero">
          <span className="eyebrow">Explore our world</span>
          <h1>Our <em>collections.</em></h1>
          <p>Find the perfect expression of your personal style.</p>
        </section>

        <section className="section container">
          <div className="collection-grid">
            {collections.map((c) => (
              <a className="collection-card" href="/featured" key={c.title}>
                <img src={c.image} alt={c.title} />
                <div className="collection-gradient" />
                <div className="collection-copy">
                  <h3>{c.title}</h3>
                  <p>{c.subtitle}</p>
                  <b>Discover <ArrowUpRight size={16} /></b>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}