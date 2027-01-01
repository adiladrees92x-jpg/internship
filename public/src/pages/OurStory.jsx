import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { Gem, Award, Heart } from "lucide-react";

export default function OurStory() {
  return (
    <>
      <Navbar />
      <main>
        <section className="inner-hero">
          <span className="eyebrow">Dubai Jewellers</span>
          <h1>Where luxury meets <em>tradition.</em></h1>
          <p>Jewellery is more than an accessory. It represents memories, emotions and timeless beauty.</p>
        </section>

        <section className="section container story-detail">
          <div>
            <span className="eyebrow">Our philosophy</span>
            <h2>Beauty with a <em>meaning.</em></h2>
            <p>
              At Dubai Jewellers, we believe every jewellery piece
              should have a story. Our collections bring together
              elegance, personal expression and timeless style.
            </p>
            <p>
              From everyday jewellery to special occasion pieces,
              our goal is to make every selection memorable.
            </p>
            <a href="/collections" className="button button-gold">
              Explore collections
            </a>
          </div>

          <div className="story-values">
            <div><Gem /><h3>Elegance</h3><p>Beautiful designs for every occasion.</p></div>
            <div><Award /><h3>Quality</h3><p>Attention to every detail.</p></div>
            <div><Heart /><h3>Meaning</h3><p>Jewellery worth remembering.</p></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}