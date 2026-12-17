import { Link } from 'react-router-dom';
import {Activity,MapPin,Phone,Mail,Clock,Globe,Share2,MessageCircle,} from 'lucide-react';
import { CLINIC_INFO } from '../data/content';

export default function Footer() {
  return (
    <footer className="site-footer pt-5 pb-4">
      <div className="site-container">
        <div className="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="d-inline-flex align-items-center gap-2 text-white text-decoration-none fw-bold fs-4 mb-3">
              <span className="icon-badge" style={{ width: 38, height: 38 }}>
                <Activity size={20} />
              </span>
              {CLINIC_INFO.shortName}
              <span className="text-brand">.</span>
            </Link>
            <p className="small text-secondary-emphasis mb-3" style={{ maxWidth: 320 }}>
              {CLINIC_INFO.tagline}
            </p>
            <div className="d-flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="footer-nav-link"
                aria-label="Facebook"
              >
                <Globe size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="footer-nav-link"
                aria-label="Instagram"
              >
                <Share2 size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="footer-nav-link"
                aria-label="LinkedIn"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="text-white fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/" className="footer-nav-link">Home</Link></li>
              <li><Link to="/about" className="footer-nav-link">About Us</Link></li>
              <li><Link to="/contact" className="footer-nav-link">Contact Us</Link></li>
              <li><Link to="/contact" className="footer-nav-link">Book Appointment</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-bold mb-3">Services</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/about" className="footer-nav-link">Orthopedic Rehab</Link></li>
              <li><Link to="/about" className="footer-nav-link">Sports Injury Rehab</Link></li>
              <li><Link to="/about" className="footer-nav-link">Neurological Rehab</Link></li>
              <li><Link to="/about" className="footer-nav-link">Post-Surgical Recovery</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-bold mb-3">Contact Info</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li className="d-flex gap-2">
                <MapPin size={16} className="text-brand flex-shrink-0 mt-1" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="d-flex gap-2">
                <Phone size={16} className="text-brand flex-shrink-0 mt-1" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="footer-nav-link">
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li className="d-flex gap-2">
                <Mail size={16} className="text-brand flex-shrink-0 mt-1" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="footer-nav-link">
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="d-flex gap-2">
                <Clock size={16} className="text-brand flex-shrink-0 mt-1" />
                <span>{CLINIC_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center pt-4 small text-secondary">
          <p className="mb-2 mb-sm-0">
            © {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p className="mb-0">Patient-first physiotherapy and rehabilitation care.</p>
        </div>
      </div>
    </footer>
  );
}