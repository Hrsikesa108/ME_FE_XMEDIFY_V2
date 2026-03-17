import { Link } from "react-router-dom";
import logo from "../../assets/logo.jpg";
import fb from "../../assets/fb.jpg";
import twitter from "../../assets/twitter.jpg";
import youtube from "../../assets/yt.jpg";
import pinterest from "../../assets/pinterest.jpg";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <img src={logo} alt="Medify" />
          <p>
            Book faster, compare better, and keep your consultation plans in one
            place.
          </p>
          <div className="site-footer__socials">
            {[fb, twitter, youtube, pinterest].map((icon, index) => (
              <a key={index} href="/" aria-label="Medify social channel">
                <img src={icon} alt="" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="site-footer__column">
          <h3>Platform</h3>
          <Link to="/">Find Doctors</Link>
          <Link to="/#specialization">Specialities</Link>
          <Link to="/#download-app">Mobile App</Link>
        </div>

        <div className="site-footer__column">
          <h3>Support</h3>
          <Link to="/my-bookings">My Bookings</Link>
          <Link to="/#faqs">FAQs</Link>
          <Link to="/#offers">Offers</Link>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>Copyright {year} Medify Healthcare. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
