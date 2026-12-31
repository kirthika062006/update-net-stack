import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <>
      <div className="top-bar">
        <div className="top-bar-info">
          <a href="mailto:info@netstacktech.com">
            ✉ info@netstacktech.com
          </a>
          <a href="tel:+918220669595">
            ☎ +91 822 066 9595
          </a>
        </div>

        <div className="top-bar-tagline">
          Innovate • Secure • Transform
        </div>
      </div>

      <nav className="navbar">
        <Link className="logo" to="/">
          <img src="/images/profile.webp" alt="NETStack Technology Solutions" />
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <a href="/#services">Services</a>
          <a href="/#cybersecurity">Cybersecurity</a>
          <a href="/#ewaste">E-Waste</a>
          <a href="/#contact">Contact</a>
        </div>

        <a className="nav-button" href="/#contact">
          Let's Talk ↗
        </a>
      </nav>
    </>
  )
}

export default Navbar