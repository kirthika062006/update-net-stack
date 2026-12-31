function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
  <div className="about-hero-content">
    <p className="eyebrow">GET TO KNOW US</p>

    <h1>
      About <span>NET</span><span className="stack-text">Stack</span>
    </h1>

    <h2>Innovate • Secure • Transform</h2>

    <p className="hero-description">
      Your trusted partner in technology, cybersecurity
      and sustainable solutions.
    </p>
  </div>

  <div className="about-hero-image">
    <img
      src="/images/team-meeting-in-modern-office-diverse-professionals-collaborating-around-table-with-laptops-photo.jpg"
      alt="NETStack technology and cybersecurity"
    />
  </div>
</section>

      <section className="about-who">
  <div className="about-who-image">
    <img
      src="/images/a9d6e496-13bf-4ee5-a80e-7d30326ada9e.png"
      alt="Business technology team meeting"
    />
    <div className="who-image-caption">
      <h3>Building a Smarter, Safer</h3>
      <h3>Digital Tomorrow</h3>
    </div>
  </div>

  <div className="about-who-text">
    <p className="eyebrow">WHO WE ARE</p>

    <h2>Technology That Moves Businesses Forward</h2>

    <p>
      NETStack Technology Solutions helps organizations
      innovate, strengthen security and achieve business
      transformation through technology and expert consulting.
    </p>

    <p>
      We bring together technology expertise, strategic
      consulting and innovative solutions to address
      evolving business requirements.
    </p>
  </div>
</section>

      <section className="about-values">
  <div className="value-card vision-card">
    
    <p className="value-label">OUR PURPOSE</p>
    <h2>Our Vision</h2>
    <p>
      To contribute to a smarter, more secure and
      technology-driven future for businesses and institutions.
    </p>
  </div>

  <div className="value-card mission-card">
    
    <p className="value-label">OUR COMMITMENT</p>
    <h2>Our Mission</h2>
    <p>
      To deliver practical, reliable and innovative technology
      solutions that support business growth, security and sustainability.
    </p>
  </div>
</section>

     <section className="about-expertise">
  <p className="eyebrow">WHAT WE DO</p>
  <h2>Our Areas of Expertise</h2>
  <p className="expertise-intro">
    Connecting technology, innovation and business strategy
    to deliver solutions that create lasting value.
  </p>

  <div className="expertise-grid">
    <div className="expertise-card">
      <span>⌘</span>
      <h3>Software & Web Development</h3>
    </div>

    <div className="expertise-card">
      <span>☁</span>
      <h3>Cloud & IT Infrastructure</h3>
    </div>

    <div className="expertise-card">
      <span>⚙</span>
      <h3>Business Automation</h3>
    </div>

    <div className="expertise-card">
      <span>◇</span>
      <h3>Cybersecurity & Data Privacy</h3>
    </div>

    <div className="expertise-card">
      <span>✦</span>
      <h3>Artificial Intelligence</h3>
    </div>

    <div className="expertise-card">
      <span>♻</span>
      <h3>E-Waste Sustainability</h3>
    </div>
  </div>
</section>

      <section className="about-leadership">
  <p className="eyebrow">LEADERSHIP & EXPERTISE</p>
  <h2>Meet Our <span>Founder</span></h2>

  <div className="about-leader-card">
    <div className="leader-image-wrap">
      <img
        src="/images/profile.jpeg"
        alt="Senthilkumar S - Founder and CEO"
      />
      <span className="leader-image-line"></span>
    </div>

    <div className="leader-details">
      <p className="leader-label">FOUNDER & CEO</p>
      <h3>Senthilkumar S</h3>

      <p className="leader-description">
        Driving technology innovation, cybersecurity and
        digital transformation through industry expertise
        and strategic IT consulting.
      </p>

      <div className="leader-badge">
        <span className="badge-icon">✓</span>
        <div>
          <strong>CISA Certified</strong>
          <span>Certified Information Systems Auditor – ISACA</span>
        </div>
      </div>
    </div>
  </div>
</section>
    </main>
  )
}

export default About