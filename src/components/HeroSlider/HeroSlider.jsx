import { Link } from "react-router-dom";
import heroImage from "../../assets/hero_image.jpg";

function HeroSlider() {
  return (
    <div className="hero-section">
      <div className="container hero-content">
        <div className="hero-copy">
          <h1>
            Skip the travel! Find Online{" "}
            <span>Medical Centers</span>
          </h1>
          <p className="hero-copy__text">
            Connect instantly with a 24x7 specialist or choose to video visit
            a particular doctor.
          </p>

          <div className="hero-actions">
            <Link to="/#search-panel" className="primary-btn">
              Find Centers
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual__halo" />
          <img
            src={heroImage}
            alt="Doctors ready for online consultation"
            className="hero-image"
          />
        </div>
      </div>
    </div>
  );
}

export default HeroSlider;
