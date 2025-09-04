import React from "react";
import Herosection from "./components/herosection";
import Navbar from "./components/navbar";
import Services from "./container/services/index";
import About from "./container/about";
import Testimonials from "./container/testimonials";
import Portfolio from "./container/portfolio";
import Event from "./container/event/index";
import Pricing from "./container/price/index";
import Contact from "./container/contact/index";
import Footer from "./container/footer";

function App() {
  return (
    <>
      {/* No need for BrowserRouter since it's one-page */}
      <div>
        <section id="hero">
          <Herosection />
        </section>

        <Navbar />

        <section id="services">
          <Services />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="portfolio">
          <Portfolio />
        </section>

        <section id="event">
          <Event />
        </section>

        <section id="pricing">
          <Pricing />
        </section>

        <section id="contact">
          <Contact />
        </section>

        <Footer />
      </div>
    </>
  );
}

export default App;
