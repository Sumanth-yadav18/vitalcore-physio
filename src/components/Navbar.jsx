import { NavLink, Link } from 'react-router-dom';
import { Activity, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/content';

export default function Navbar() {
  const closeMenu = () => {
    const nav = document.getElementById('mainNav');
    if (nav && nav.classList.contains('show')) {
      nav.classList.remove('show');
    }
  };

  return (
    <nav className="navbar navbar-expand-lg site-navbar sticky-top py-3">
      <div className="site-container d-flex align-items-center justify-content-between">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2 fw-bold fs-4 text-dark m-0"onClick={closeMenu}>
          <span className="icon-badge" style={{ width: 40, height: 40 }}>
            <Activity size={22} />
          </span>
          <span>
            {CLINIC_INFO.shortName}
            <span className="text-brand">.</span>
          </span>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="mainNav">
          <ul className="navbar-nav align-items-lg-center gap-lg-2 mt-3 mt-lg-0">
            <li className="nav-item">
              <NavLink to="/" end className="nav-link nav-item-link" onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className="nav-link nav-item-link" onClick={closeMenu}>
                About Us
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className="nav-link nav-item-link" onClick={closeMenu}>
                Contact Us
              </NavLink>
            </li>
            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <Link
                to="/contact"
                className="btn btn-brand d-inline-flex align-items-center justify-content-center gap-2 w-100 w-lg-auto"
                onClick={closeMenu}
              >
                <Calendar size={17} />
                Book Appointment
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}