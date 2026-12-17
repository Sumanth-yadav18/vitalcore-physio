import { Link } from 'react-router-dom';
import {ArrowRight,Calendar,CheckCircle2,ShieldCheck,Star,} from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import TeamCard from '../components/TeamCard';
import {CLINIC_INFO,SERVICES,APPROACHES,TEAM,TESTIMONIALS,FACILITIES,} from '../data/content';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-bg">
        <div className="site-container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="badge rounded-pill bg-white text-brand border px-3 py-2 mb-3 fw-semibold shadow-sm">
                Physiotherapy &amp; Rehabilitation Center
              </span>
              <h1 className="hero-heading mb-3">
                Move Better. Recover Stronger.{' '}
                <span className="text-brand">Live Pain-Free.</span>
              </h1>
              <p className="lead text-muted mb-4" style={{ maxWidth: 520 }}>
                {CLINIC_INFO.tagline}
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="btn btn-brand d-inline-flex align-items-center gap-2"
                >
                  <Calendar size={18} />
                  Book Appointment
                </Link>
                <Link
                  to="/about"
                  className="btn btn-outline-brand d-inline-flex align-items-center gap-2"
                >
                  Explore Services
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="row g-3 mt-4 pt-2">
                <div className="col-4">
                  <h4 className="fw-bold mb-0 text-brand">12+</h4>
                  <small className="text-muted">Years Experience</small>
                </div>
                <div className="col-4">
                  <h4 className="fw-bold mb-0 text-brand">5,000+</h4>
                  <small className="text-muted">Patients Treated</small>
                </div>
                <div className="col-4">
                  <h4 className="fw-bold mb-0 text-brand">98%</h4>
                  <small className="text-muted">Patient Satisfaction</small>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80"
                alt="Physiotherapist helping a patient with rehabilitation"
                className="hero-photo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brief Introduction */}
      <section className="section-pad">
        <div className="site-container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <span className="text-brand fw-bold small text-uppercase">
                Welcome to {CLINIC_INFO.shortName}
              </span>
              <h2 className="section-heading mt-2 mb-3">
                Dedicated One-on-One Care Focused on Root-Cause Recovery
              </h2>
              <p className="text-muted mb-3">
                At {CLINIC_INFO.name}, we combine clinical expertise with
                modern rehabilitation equipment to treat pain at its source—not
                just mask symptoms.
              </p>
              <p className="text-muted mb-4">
                Whether you are recovering from surgery, managing a sports
                injury, or dealing with daily neck and back pain, our team builds
                a clear plan tailored to your lifestyle.
              </p>
              <Link
                to="/about"
                className="btn btn-outline-brand d-inline-flex align-items-center gap-2"
              >
                More About Us <ArrowRight size={17} />
              </Link>
            </div>
            <div className="col-lg-6">
              <div className="row g-3">
                {[
                  'Licensed & Experienced Physiotherapists',
                  'Individual 45–60 Min Treatment Sessions',
                  'Modern Electrotherapy & Rehab Gym',
                  'Clear Home Exercise & Prevention Plans',
                ].map((item) => (
                  <div className="col-sm-6" key={item}>
                    <div className="feature-card p-3 d-flex align-items-start gap-2">
                      <CheckCircle2
                        size={20}
                        className="text-brand flex-shrink-0 mt-1"
                      />
                      <span className="small fw-semibold">{item}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-pad bg-surface">
        <div className="site-container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="text-brand fw-bold small text-uppercase">
              Our Services
            </span>
            <h2 className="section-heading mt-2 mb-3">
              Specialized Physiotherapy Treatments
            </h2>
            <p className="text-muted mb-0">
              Comprehensive rehabilitation programs designed for faster healing,
              better mobility, and lasting pain relief.
            </p>
          </div>
          <div className="row g-4">
            {SERVICES.map((service) => (
              <div className="col-md-6 col-lg-4" key={service.id}>
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Approach */}
      <section className="section-pad">
        <div className="site-container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="text-brand fw-bold small text-uppercase">
              Our Approach
            </span>
            <h2 className="section-heading mt-2 mb-3">
              A Clear 4-Step Path to Recovery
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

      {/* Meet Our Experts */}
      <section className="section-pad bg-surface">
        <div className="site-container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="text-brand fw-bold small text-uppercase">
              Our Team
            </span>
            <h2 className="section-heading mt-2 mb-3">
              Meet Our Expert Physiotherapists
            </h2>
            <p className="text-muted mb-0">
              Qualified specialists committed to guiding you safely through
              every stage of recovery.
            </p>
          </div>
          <div className="row g-4">
            {TEAM.map((member) => (
              <div className="col-md-6 col-lg-4" key={member.name}>
                <TeamCard member={member} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Highlights */}
      <section className="section-pad">
        <div className="site-container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="text-brand fw-bold small text-uppercase">
              Infrastructure
            </span>
            <h2 className="section-heading mt-2 mb-3">
              Modern Facilities &amp; Equipment
            </h2>
          </div>
          <div className="row g-4">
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
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="section-pad bg-surface">
        <div className="site-container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="text-brand fw-bold small text-uppercase">
              Testimonials
            </span>
            <h2 className="section-heading mt-2 mb-3">
              What Our Patients Say
            </h2>
          </div>
          <div className="row g-4">
            {TESTIMONIALS.map((t) => (
              <div className="col-md-6 col-lg-4" key={t.name}>
                <div className="feature-card p-4 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex gap-1 text-warning mb-3">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-muted small mb-4">“{t.quote}”</p>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0">{t.name}</h6>
                    <small className="text-brand">{t.treatment}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="section-pad">
        <div className="site-container">
          <div
            className="rounded-4 p-4 p-md-5 text-white text-center"
            style={{
              background: 'linear-gradient(135deg, #0f766e 0%, #0d9488 100%)',
            }}
          >
            <h2 className="section-heading text-white mb-3">
              Ready to Start Your Recovery?
            </h2>
            <p className="mx-auto mb-4 opacity-75" style={{ maxWidth: 560 }}>
              Book a one-on-one assessment with our physiotherapists and take
              the first step toward pain-free movement.
            </p>
            <Link
              to="/contact"
              className="btn btn-light btn-lg fw-semibold text-brand px-4"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}