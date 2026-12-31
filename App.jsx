import { useState,useEffect} from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import About from './pages/About'

const services = [
  'Business Automation',
  'Web Technologies & Software Development',
  'IT Infrastructure Solutions',
  'AWS Cloud Solutions',
  'Digital Marketing',
  'Entrepreneur & Career Development',
  'DPDP Compliance & Data Privacy',
  'IT Consultation',
  'AI-Based Solutions',
  'Warehouse Infrastructure & Application Development',
  'Lean Six Sigma Approach',
  'ISMS 27001 Audit, Training & Certification',
  'Project Management Consultation',
  'University & Institutional IT Infrastructure',
  'Consulting'
]

const cyberServices = [
  'Advisory Services',
  'GRC Implementation',
  'vCISO Services',
  'Cyber Risk Assessments',
  'Professional Services',
  'Security Awareness',
  'OT/ICS Security',
  'AI Governance & Risk',
  'Data Privacy & Protection',
  'Digital Forensics & Incident Response'
]

const ewasteServices = [
  'E-Waste Collection & Transportation',
  'Authorized Recycling & Disposal',
  'E-Waste Rules Compliance',
  'IT Asset Disposition (ITAD)',
  'Secure Data Sanitization',
  'ITAR',
  'Carbon Footprint Reduction',
  'Environmental Reporting & Certification',
  'ESG & Sustainability Support',
  'Recycling & Destruction Certificates'
]

function ServiceCard({ title, number }) {
 

  const descriptions = {
    "Business Automation": "Streamline daily operations and improve productivity with intelligent automation solutions.",
    "Web Technologies & Software Development": "Build modern, responsive and scalable digital experiences for your business.",
    "IT Infrastructure Solutions": "Reliable IT infrastructure designed to support your growing business needs.",
    "AWS Cloud Solutions": "Secure, flexible and scalable cloud solutions powered by AWS.",
    "Digital Marketing": "Strengthen your online presence and reach the right audience.",
    "Entrepreneur & Career Development": "Empowering individuals and businesses through practical development solutions.",
    "DPDP Compliance & Data Privacy": "Protect personal data and strengthen your privacy compliance practices.",
    "IT Consultation": "Get expert technology guidance to make smarter business decisions.",
    "AI-Based Solutions": "Leverage artificial intelligence to improve efficiency and innovation.",
    "Warehouse Infrastructure & Application Development": "Modernize warehouse operations with smart infrastructure and applications.",
    "Lean Six Sigma Approach": "Improve processes, reduce waste and achieve operational excellence.",
    "ISMS 27001 Audit, Training & Certification": "Strengthen information security through ISO 27001 guidance and support.",
    "Project Management Consultation": "Plan, manage and deliver projects with effective professional guidance.",
    "University & Institutional IT Infrastructure": "Technology infrastructure solutions for educational institutions.",
    "Consulting": "Strategic consulting to help organizations grow and transform."
  };

  const icons = [
    '⚙️', '💻', '🖥️', '☁️', '📢',
    '🚀', '🔐', '💡', '🤖', '🏭',
    '📊', '🛡️', '📋', '🎓', '🤝'
  ];

  return (
    <div className="service-card">
      <span className="service-number">{number}</span>

      <div className="service-icon">
        {icons[Number(number) - 1]}
      </div>

      <h3>{title}</h3>

      <p className="service-description">
        {descriptions[title]}
      </p>

      <a href="#contact">Learn More ↗</a>
    </div>
  );
 }

function Home() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            INNOVATE • SECURE • TRANSFORM
          </p>

          <h1>
            Building a Smarter
            <span> Digital Future</span>
          </h1>

          <p>
            Empowering businesses with innovative technology,
            trusted cybersecurity and sustainable IT solutions.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-btn">
              Explore Services ↗
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Us
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="/images/abstract-digital-blue-background-global-network-earth-globe-.webp"
            alt="NETStack Technology Team"
          />
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="intro" id="who-we-are">
        <div className="intro-visual">
          <img
            src="/images/a9d6e496-13bf-4ee5-a80e-7d30326ada9e.png"
            alt="NETStack Technology Solutions"
          />
        </div>

        <div className="intro-content">
          <p className="eyebrow">WHO WE ARE</p>

          <h2>
            Technology That Moves
            <span> Businesses Forward</span>
          </h2>

          <p>
            NETStack Technology Solutions delivers innovative
            technology, cybersecurity and digital transformation
            services that help organizations grow with confidence.
          </p>

          <p>
            We combine technical expertise, strategic consulting
            and sustainable solutions to meet evolving business needs.
          </p>

          <a href="/about" className="primary-btn">
            Discover More ↗
          </a>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <p className="eyebrow">WHAT WE DO</p>
          <h2>Our <span>Services</span></h2>
          <p>
            Comprehensive technology solutions designed
            to transform your business.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service}
              number={String(index + 1).padStart(2, '0')}
            />
          ))}
        </div>
      </section>
      {/* CYBERSECURITY */}
      <section className="cybersecurity-section" id="cybersecurity">
        <div className="cybersecurity-container">

          <div className="cybersecurity-visual">
            <img
              src="/images/cyber-security.jpg"
              alt=""
            />
          </div>

          <div className="cybersecurity-content">
            <p className="eyebrow">STAY SECURE</p>
            <h2>
              Advanced <span>Cybersecurity</span> Solutions
            </h2>
            <p>
              Protect your organization against evolving cyber
              threats with our comprehensive cybersecurity
              services, expert guidance and proactive risk management.
            </p>

            <div className="security-service-list">
              {cyberServices.map((service, index) => (
                <div className="security-service-item" key={index}>
                  <span className="security-check">✓</span>
                  {service}
                </div>
              ))}
            </div>

            <a href="#contact" className="primary-btn">
              Secure Your Business ↗
            </a>
          </div>
        </div>
      </section>

      {/* E-WASTE MANAGEMENT */}
      <section className="ewaste-section" id="ewaste">
        <div className="ewaste-container">

          <div className="ewaste-content">
            <p className="eyebrow">GO GREEN WITH TECHNOLOGY</p>

            <h2>
              Responsible <span>E-Waste Management</span>
            </h2>

            <p>
              Supporting a sustainable future through responsible
              electronic waste management, secure IT asset
              disposition and environmentally friendly recycling.
            </p>

            <div className="ewaste-service-list">
              {ewasteServices.map((service, index) => (
                <div className="ewaste-service-item" key={index}>
                  <span className="ewaste-check">✓</span>
                  {service}
                </div>
              ))}
            </div>

            <a href="#contact" className="primary-btn">
              Explore E-Waste Solutions ↗
            </a>
          </div>

          <div className="ewaste-visual">
            <img
              src="/images/ewaste-recycling.jpg.jpeg"
              alt="E-Waste Recycling"
            />
          </div>

        </div>
      </section>
      {/* WHY CHOOSE NETSTACK */}
      <section className="why-section">
        <div className="section-heading">
          <p className="eyebrow">WHY NETSTACK</p>
          <h2>Why Choose <span>NETStack?</span></h2>
          <p>
            Your trusted partner for technology, security
            and business transformation.
          </p>
        </div>

        <div className="why-grid">

          <div className="why-card">
            <span>01</span>
            <div className="why-icon">✦</div>
            <h3>Industry Expertise</h3>
            <p>
              Practical technology knowledge and professional
              consulting for evolving business needs.
            </p>
          </div>

          <div className="why-card">
            <span>02</span>
            <div className="why-icon">🛡️</div>
            <h3>Security First</h3>
            <p>
              Strengthening digital environments through
              proactive security and risk management.
            </p>
          </div>

          <div className="why-card">
            <span>03</span>
            <div className="why-icon">⚡</div>
            <h3>Smart Innovation</h3>
            <p>
              Modern technology and innovative solutions
              that support business growth.
            </p>
          </div>

          <div className="why-card">
            <span>04</span>
            <div className="why-icon">🤝</div>
            <h3>End-to-End Support</h3>
            <p>
              Complete support from consultation and
              implementation to ongoing guidance.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2>Get in <span>Touch</span></h2>
          <p>
            Have a project in mind? Let's discuss how
            we can help your business.
          </p>
        </div>

        <div className="contact-container">

          <div className="contact-info">
            <h3>Let's Start a Conversation</h3>
            <p>
              Reach out to our team for technology,
              cybersecurity and e-waste solutions.
            </p>

            <div className="contact-detail">
              <span>✉</span>
              <div>
                <h4>Email</h4>
                <a href="mailto:info@netstacktech.com">
                  info@netstacktech.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span>☎</span>
              <div>
                <h4>Phone</h4>
                <a href="tel:+918220669595">
                  +91 822 066 9595
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span>⌖</span>
              <div>
                <h4>Location</h4>
                <p>Chennai, Tamil Nadu, India</p>
              </div>
            </div>

            <iframe
              title="NETStack Location"
              src="https://www.google.com/maps?q=Plot+No.9,+Door+No.55,+NSC+Bose+Road,+Thomas+Nagar,+Ullagaram,+Chennai+600091&output=embed"
              loading="lazy"
              allowFullScreen
            />
          </div>

          <form
            className="contact-form"
            action="https://formsubmit.co/info@netstacktech.com"
            method="POST"
          >
            <h3>Send Us an Enquiry</h3>

            <input
              type="hidden"
              name="_subject"
              value="New NETStack Website Enquiry"
            />

            <input
              type="hidden"
              name="_captcha"
              value="false"
            />

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
            />

            <select name="service" required defaultValue="">
              <option value="" disabled>Select a Service</option>
              {services.map((service, index) => (
                <option key={index} value={service}>
                  {service}
                </option>
              ))}
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="E-Waste Management">
                E-Waste Management
              </option>
            </select>

            <textarea
              name="message"
              placeholder="Tell us about your requirements"
              rows="5"
              required
            />

            <button type="submit" className="primary-btn">
              Send Enquiry ↗
            </button>
          </form>

        </div>
      </section>
      </main>
  )
}

// MAIN APP
function App() {useEffect(() => {
    const elements = document.querySelectorAll(
      '.hero, .intro, .service-card, .cybersecurity-section, .ewaste-section, .why-card, .contact-section'
    );

    elements.forEach((element, index) => {
      element.classList.add('reveal-element');
      element.style.transitionDelay = `${(index % 4) * 100}ms`;
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App