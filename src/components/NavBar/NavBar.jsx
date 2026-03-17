import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/logo.jpg";

function NavBar() {
  const navLinks = [
    { label: "Find Doctors", to: "/search" },
    { label: "Hospitals", to: "/" },
    { label: "Medicines", to: "/" },
    { label: "Surgeries", to: "/" },
    { label: "Software for Provider", to: "/" },
    { label: "Facilities", to: "/" }
  ];

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-brand" aria-label="Medify home">
          <img src={logo} alt="Medify" />
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink key={link.label} to={link.to} className="site-nav__link">
              {link.label}
            </NavLink>
          ))}
        </nav>

        <NavLink to="/my-bookings" className="site-header__cta">
          My Bookings
        </NavLink>
      </div>
    </header>
  );
}

export default NavBar;
