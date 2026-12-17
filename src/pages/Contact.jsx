import { useState } from "react";
import {MapPin,Phone,Mail,Clock,Send,CheckCircle2,Globe,Share2,MessageCircle,} from "lucide-react";
import { CLINIC_INFO } from "../data/content";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  enquiryType: "Appointment Enquiry",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (!formData.phone.trim() || phoneDigits.length < 10) {
      newErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = "Please enter a message (at least 10 characters).";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <>
      <section className="hero-bg">
        <div className="site-container text-center">
          <span className="text-brand fw-bold small text-uppercase">
            Contact Us
          </span>
          <h1 className="hero-heading mt-2 mb-3">
            Get in Touch or Book an Appointment
          </h1>
          <p className="text-muted lead mx-auto mb-0" style={{ maxWidth: 640 }}>
            Have a question about our treatments or want to schedule a session?
            Send us a message and our team will respond promptly.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-container">
          <div className="row g-4 g-lg-5">
            
            {/* Contact Details */}
            <div className="col-lg-5">
              <div className="feature-card p-4 p-md-5 h-100">
                <h3 className="fw-bold mb-4">Clinic Details</h3>

                <div className="d-flex gap-3 mb-4">
                  <div className="icon-badge flex-shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Address</h6>
                    <p className="text-muted small mb-0">
                      {CLINIC_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="d-flex gap-3 mb-4">
                  <div className="icon-badge flex-shrink-0">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Phone</h6>
                    <a
                      href={`tel:${CLINIC_INFO.phone}`}
                      className="text-muted small text-decoration-none"
                    >
                      {CLINIC_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="d-flex gap-3 mb-4">
                  <div className="icon-badge flex-shrink-0">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Email</h6>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="text-muted small text-decoration-none"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="d-flex gap-3 mb-4">
                  <div className="icon-badge flex-shrink-0">
                    <Clock size={22} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Clinic Hours</h6>
                    <p className="text-muted small mb-0">{CLINIC_INFO.hours}</p>
                  </div>
                </div>

                <div className="pt-3 border-top">
                  <h6 className="fw-bold mb-3">Follow Us</h6>
                  <div className="d-flex gap-3">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-badge text-decoration-none"
                      aria-label="Facebook"
                    >
                      <Globe size={20} />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-badge text-decoration-none"
                      aria-label="Instagram"
                    >
                      <Share2 size={20} />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-badge text-decoration-none"
                      aria-label="LinkedIn"
                    >
                      <MessageCircle size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-7">
              <div className="feature-card p-4 p-md-5">
                <h3 className="fw-bold mb-2">Send an Enquiry</h3>
                <p className="text-muted small mb-4">
                  Fill out the form below for appointments or general questions.
                </p>

                {submitted && (
                  <div
                    className="alert alert-success d-flex align-items-center gap-2"
                    role="alert"
                  >
                    <CheckCircle2 size={20} className="flex-shrink-0" />
                    <span>
                      Thank you! Your enquiry has been received. Our team will
                      contact you shortly.
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label
                        htmlFor="name"
                        className="form-label fw-semibold small"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        className={`form-control ${errors.name ? "is-invalid" : ""}`}
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={handleChange}
                      />
                      {errors.name && (
                        <div className="invalid-feedback">{errors.name}</div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label
                        htmlFor="email"
                        className="form-label fw-semibold small"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className={`form-control ${errors.email ? "is-invalid" : ""}`}
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                      {errors.email && (
                        <div className="invalid-feedback">{errors.email}</div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label
                        htmlFor="phone"
                        className="form-label fw-semibold small"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                        placeholder="e.g. 9876543210"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                      {errors.phone && (
                        <div className="invalid-feedback">{errors.phone}</div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label
                        htmlFor="enquiryType"
                        className="form-label fw-semibold small"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="enquiryType"
                        name="enquiryType"
                        className="form-select"
                        value={formData.enquiryType}
                        onChange={handleChange}
                      >
                        <option value="Appointment Enquiry">
                          Appointment Enquiry
                        </option>
                        <option value="Treatment Information">
                          Treatment Information
                        </option>
                        <option value="Post-Surgery Rehab">
                          Post-Surgery Rehab
                        </option>
                        <option value="General Question">
                          General Question
                        </option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label
                        htmlFor="message"
                        className="form-label fw-semibold small"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        className={`form-control ${errors.message ? "is-invalid" : ""}`}
                        placeholder="Tell us about your pain, injury, or preferred appointment time..."
                        value={formData.message}
                        onChange={handleChange}
                      ></textarea>
                      {errors.message && (
                        <div className="invalid-feedback">{errors.message}</div>
                      )}
                    </div>

                    <div className="col-12 pt-2">
                      <button
                        type="submit"
                        className="btn btn-brand d-inline-flex align-items-center gap-2"
                      >
                        <Send size={17} />
                        Submit Enquiry
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
