function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <img src="/images/profile.webp" alt="NETStack logo" />
          <h3>NETStack <span>Technology Solutions</span></h3>
          <p>
            Empowering businesses through technology,
            cybersecurity and sustainable IT solutions.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/#services">Our Services</a>
          <a href="/#cybersecurity">Cybersecurity</a>
          <a href="/#ewaste">E-Waste Management</a>
          <a href="/#contact">Contact Us</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Chennai, Tamil Nadu, India</p>
          <a href="mailto:info@netstacktech.com">
            info@netstacktech.com
          </a>
          <a href="tel:+918220669595">
            +91 822 066 9595
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} NETStack Technology Solutions.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer