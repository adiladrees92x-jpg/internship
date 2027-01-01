import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

export default function Contact() {
  const submit = (e) => {
    e.preventDefault();
    alert("Thank you for your enquiry. This is a demo form.");
    e.currentTarget.reset();
  };

  return (
    <>
      <Navbar />
      <main>
        <section className="section contact-section container">
          <div className="contact-intro">
            <span className="eyebrow">We would love to hear from you</span>
            <h2>Let's start a <em>conversation.</em></h2>
            <p>Ask about a product or plan a visit to our shop.</p>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label>Your name<input name="name" required /></label>
            <label>Phone or email<input name="contact" required /></label>
            <label>Your message<textarea name="message" rows="4" required /></label>
            <button className="button button-gold" type="submit">Send enquiry</button>
          </form>
        </section>
      </main>
      <Footer />
    </>
  );
}