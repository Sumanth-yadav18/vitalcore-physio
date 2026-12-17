import { Link } from 'react-router-dom';
import { Target, Eye, CheckCircle2, ShieldCheck, Calendar } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import TeamCard from '../components/TeamCard';
import {CLINIC_INFO,SERVICES,APPROACHES,TEAM,FACILITIES,WHY_CHOOSE_US,} from '../data/content';

export default function About() {
  return (
    <>
      {/* Page Header Info */}
      <section className="hero-bg">
        <div className="site-container text-center">
          <span className="text-brand fw-bold small text-uppercase">
            About Us
          </span>
          <h1 className="hero-heading mt-2 mb-3">
            Compassionate Care Backed by Clinical Science
          </h1>
          <p className="text-muted lead mx-auto mb-0" style={{ maxWidth: 680 }}>
            {CLINIC_INFO.name} has been helping patients restore mobility,
            overcome chronic pain, and return to active living with personalized
            rehabilitation.
          </p>
        </div>
      </section>

      {/* Detailed Intro & Mission / Vision */}
      <section className="section-pad">
        <div className="site-container">
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-6">
              <div className="feature-card p-4 p-md-5">
                <div className="icon-badge mb-3">
                  <Target size={24} />
                </div>
                <h3 className="fw-bold mb-3">Our Mission</h3>
                <p className="text-muted mb-0">
                  To deliver evidence-based, hands-on physiotherapy tailored to
                  each individual—empowering patients with the knowledge,
                  strength, and confidence to achieve long-term recovery without
                  unnecessary surgery or medication.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="feature-card p-4 p-md-5">
                <div className="icon-badge mb-3">
                  <Eye size={24} />
                </div>
                <h3 className="fw-bold mb-3">Our Vision</h3>
                <p className="text-muted mb-0">
                  To be the most trusted community rehabilitation center known
                  for ethical care, continuous clinical innovation, and lasting
                  patient outcomes across orthopedic, sports, and neurological
                  care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us & Patient Care Approach */}
      <section className="section-pad bg-surface">
        <div className="site-container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80"
                alt="Rehabilitation session at clinic"
                className="hero-photo"
              />
            </div>
            <div className="col-lg-6">
              <span className="text-brand fw-bold small text-uppercase">
                Why Choose Us
              </span>
              <h2 className="section-heading mt-2 mb-3">
                Experience, Expertise &amp; Patient-First Care
              </h2>
              <p className="text-muted mb-4">
                With over 12 years of combined clinical practice, our
                physiotherapists stay updated with the latest rehabilitation
                research so you receive safe, effective treatment every visit.
              </p>
              <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                {WHY_CHOOSE_US.map((point) => (
                  <li key={point} className="d-flex align-items-start gap-2">
                    <CheckCircle2
                      size={20}
                      className="text-brand flex-shrink-0 mt-1"
                    />
                    <span className="fw-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services & Specializations */}
      <section className="section-pad">
        <div className="site-container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="text-brand fw-bold small text-uppercase">
              Specializations
            </span>
            <h2 className="section-heading mt-2 mb-3">
              Detailed Services &amp; Treatments
            </h2>
          </div>
          <div className="row g-4">
            {SERVICES.map((service) => (
              <div className="col-md-6 col-lg-4" key={service.id}>
                <ServiceCard service={service} showDetails />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Methods */}
      <section className="section-pad bg-surface">
        <div className="site-container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="text-brand fw-bold small text-uppercase">
              Methodology
            </span>
            <h2 className="section-heading mt-2 mb-3">
              How We Plan Your Rehabilitation
            </h2>
          </div>
          <div className="row g-4">
            {APPROACHES.map((item) => (
              <div className="col-md-6 col-lg-3" key={item.step}>
                <div className="feature-card p-4">
                  <span className="fs-2 fw-bold text-brand opacity-75">
                    {item.step}
                  </span>
                  <h5 className="fw-bold mt-2 mb-2">{item.title}</h5>
                  <p className="text-muted small mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Profiles & Qualifications */}
      <section className="section-pad">
        <div className="site-container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="text-brand fw-bold small text-uppercase">
              Specialists
            </span>
            <h2 className="section-heading mt-2 mb-3">
              Our Physiotherapists &amp; Qualifications
            </h2>
          </div>
          <div className="row g-4">
            {TEAM.map((member) => (
              <div className="col-md-6 col-lg-4" key={member.name}>
                <TeamCard member={member} showSpecialty />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities & CTA */}
      <section className="section-pad bg-surface">
        <div className="site-container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="text-brand fw-bold small text-uppercase">
              Facilities
            </span>
            <h2 className="section-heading mt-2 mb-3">
              Designed for Safe, Comfortable Recovery
            </h2>
          </div>
          <div className="row g-4 mb-5">
            {FACILITIES.map((facility) => (
              <div className="col-md-6 col-lg-3" key={facility.title}>
                <div className="feature-card p-4">
                  <div className="icon-badge mb-3">
                    <ShieldCheck size={22} />
                  </div>
                  <h5 className="fw-bold mb-2">{facility.title}</h5>
                  <p className="text-muted small mb-0">{facility.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/contact"
              className="btn btn-brand btn-lg d-inline-flex align-items-center gap-2"
            >
              <Calendar size={18} />
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}