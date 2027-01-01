import { ArrowUpRight } from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { products } from "../data/products.js";

export default function Featured() {
  const featured = products.filter(p => p.tag);

  return (
    <>
      <Navbar />
      <main>
        <section className="inner-hero">
          <span className="eyebrow">Our exclusive selection</span>
          <h1>Discover the <em>extraordinary.</em></h1>
          <p>Explore our featured jewellery, selected for its elegance and timeless appeal.</p>
        </section>

        <section className="section featured-section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Handpicked designs</span>
              <h2>Featured Jewellery</h2>
              <p>Discover designs that make every moment special.</p>
            </div>

            <div className="product-grid">
              {featured.map(product => (
                <article className="product-card" key={product.id}>
                  <div className="product-image-wrap">
                    <span className="product-tag">{product.tag}</span>
                    <img src={product.image} alt={product.name} />
                    <a href="/contact" className="product-view">
                      Enquire <ArrowUpRight size={16} />
                    </a>
                  </div>
                  <div className="product-details">
                    <span>{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{product.price}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}