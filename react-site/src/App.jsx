import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Testimonials from './components/Testimonials.jsx';
import Services from './components/Services.jsx';
import Pricing from './components/Pricing.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}>
      <Hero /><About /><Projects />
      <Testimonials /><Services /><Pricing />
      <section id="faq" className="section faq">
        <div className="container section-title">
          <span className="description-title">FAQ</span>
          <h2>Frequently Asked Questions</h2>
          <p>Answers to common questions about our web development, custom software, and SEO services</p>
        </div>
        <div className="container"><div className="row justify-content-center"><div className="col-lg-10"><div className="faq-container">
          <details className="faq-item"><summary>How can I directly contact Devora?</summary><div className="faq-content"><p>For any inquiries, project quotes, or support, email <a href="mailto:devoraofficial11@gmail.com">devoraofficial11@gmail.com</a>, call or WhatsApp <a href="tel:+919428691316">+91 94286 91316</a>, or submit the <a href="#contact">contact form</a> on devoratech.co.in.</p></div></details>
          <details className="faq-item"><summary>What web and software development services does Devora offer?</summary><div className="faq-content"><p>Devora builds responsive business websites, custom ERP and CRM software, healthcare and billing applications, iOS and Android mobile apps, website redesigns, graphic design, and technical SEO services.</p></div></details>
          <details className="faq-item"><summary>How much does a website or custom software project cost?</summary><div className="faq-content"><p>Business websites start from ₹15,000, Website + Custom Software plans start from ₹40,000, and full-fledged Custom ERP or CRM systems start from ₹60,000, tailored to your final requirements.</p></div></details>
          <details className="faq-item"><summary>Are Devora websites SEO-friendly and mobile responsive?</summary><div className="faq-content"><p>Yes. Every website we build includes mobile-friendly responsive design, fast Core Web Vitals optimization, clean semantic HTML, and essential on-page SEO fundamentals out of the box.</p></div></details>
          <details className="faq-item"><summary>Do you provide ongoing support and maintenance services?</summary><div className="faq-content"><p>Yes, we offer post-launch support including website maintenance, security updates, content management, and performance optimization.</p></div></details>
        </div></div></div></div>
      </section>
      <Contact />
    </main>
    <Footer />
    <a className="whatsapp-link" href="https://wa.me/919428691316?text=I%20want%20to%20discuss%20a%20project" target="_blank" rel="noopener noreferrer" aria-label="Contact Devora on WhatsApp"><i className="bi bi-whatsapp" aria-hidden="true" /></a>
  </>;
}
