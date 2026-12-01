"use client";

import React, { useState } from "react";
import {
  Youtube,
  Instagram,
  Facebook,
  Linkedin,
  MapPin,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import "./Contact.css";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  botcheck: boolean;
}

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

const reveal = (
  variant: "up" | "fade" | "left" | "right" | "scale" | "text",
  delay = 0
) => ({
  "data-reveal": variant,
  style: { "--reveal-delay": `${delay}ms` } as React.CSSProperties,
});

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
    botcheck: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (submitted) setSubmitted(false);
    if (errorMessage) setErrorMessage(null);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData.botcheck) return;

    if (!WEB3FORMS_ACCESS_KEY) {
      setErrorMessage(
        "Contact form key is not configured yet. Please call +91 99701 27614."
      );
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Callback Request from ${formData.name} (${formData.phone}) – PhysioPhy`,
          from_name: "PhysioPhy Website",
          name: formData.name,
          phone: formData.phone,
          ...(formData.email.trim() ? { email: formData.email.trim() } : {}),
          message:
            formData.message.trim() || "Requested a callback via website form.",
          botcheck: "",
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success) {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          botcheck: false,
        });
      } else {
        setErrorMessage(
          result.message || "Could not send message. Please call +91 99701 27614."
        );
      }
    } catch {
      setErrorMessage(
        "Network error while sending. Please call +91 99701 27614 or try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-main">
      <div className="xai-contact-headerr" {...reveal("text")}>
        <h1>Your First Step to a Healthier, Pain-Free Life</h1>
      </div>

      <section className="xai-contact-section" aria-label="Contact PhysioPhy">
        <div className="xai-contact-card">
          {/* Left Panel: Clinic Details */}
          <div className="xai-contact-content">
            <div className="xai-contact-heading-group">
              <span className="xai-contact-badge" {...reveal("fade", 40)}>
                Dhantoli &amp; Kharbi · Nagpur
              </span>
              <h2 className="xai-contact-header" {...reveal("text", 80)}>
                Get in Touch
              </h2>
              <p className="xai-contact-text" {...reveal("up", 140)}>
                Reach out for inquiries, appointments, or home visits. Your
                journey to pain-free recovery starts here.
              </p>
            </div>

            <div className="xai-contact-info">
              <div className="xai-info-item" {...reveal("up", 180)}>
                <span className="xai-icon-wrap" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="xai-info-label">Dhantoli Branch</span>
                  <p>
                    Ground Floor, Hyatt Medicare, Besides Get Well Hospital,
                    Dhantoli, Nagpur - 440012
                  </p>
                </div>
              </div>

              <div className="xai-info-item" {...reveal("up", 220)}>
                <span className="xai-icon-wrap" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="xai-info-label">Kharbi Branch</span>
                  <p>
                    Plot No 83, beside Bhavan&apos;s School Gate No 1,
                    Shrikrishna Nagar, Kharbi, Nagpur - 440024
                  </p>
                </div>
              </div>

              <a
                href="mailto:contact@physiophy.com"
                className="xai-info-item xai-info-link"
                {...reveal("up", 260)}
              >
                <span className="xai-icon-wrap" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="xai-info-label">Email</span>
                  <p>contact@physiophy.com</p>
                </div>
              </a>

              <div className="xai-phone-row" {...reveal("up", 300)}>
                <a
                  href="tel:+919970127614"
                  className="xai-info-item xai-info-link"
                >
                  <span className="xai-icon-wrap" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="xai-info-label">Dhantoli Desk</span>
                    <p>+91 99701 27614</p>
                  </div>
                </a>

                <a
                  href="tel:+917020427614"
                  className="xai-info-item xai-info-link"
                >
                  <span className="xai-icon-wrap" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="xai-info-label">Kharbi Desk</span>
                    <p>+91 70204 27614</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="xai-social-links" {...reveal("up", 350)}>
              <p className="xai-social-text">Connect with us</p>
              <div className="social-linkssss">
                <a
                  href="https://www.facebook.com/PhysioPhyPhysiotherapyCentre/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PhysioPhy on Facebook"
                  className="xai-social-icon"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="https://www.youtube.com/@PhysioPhy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PhysioPhy on YouTube"
                  className="xai-social-icon"
                >
                  <Youtube size={18} />
                </a>
                <a
                  href="https://www.instagram.com/physio.phy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PhysioPhy on Instagram"
                  className="xai-social-icon"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/physio-phy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PhysioPhy on LinkedIn"
                  className="xai-social-icon"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Panel: Contact Form */}
          <div className="xai-contact-form-wrapper">
            <div className="xai-form-header-group" {...reveal("text", 120)}>
              <h2 className="xai-form-header">Let&apos;s Talk</h2>
              <p className="xai-form-subtext">
                Share your symptoms or preferred branch and our team will call
                you back shortly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="xai-contact-form">
              <input
                type="checkbox"
                name="botcheck"
                checked={formData.botcheck}
                onChange={(e) =>
                  setFormData({ ...formData, botcheck: e.target.checked })
                }
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="xai-field" {...reveal("up", 160)}>
                <label htmlFor="contact-name" className="xai-field-label">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="xai-form-input"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="xai-field-grid" {...reveal("up", 200)}>
                <div className="xai-field">
                  <label htmlFor="contact-phone" className="xai-field-label">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="xai-form-input"
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    required
                  />
                </div>

                <div className="xai-field">
                  <label htmlFor="contact-email" className="xai-field-label">
                    Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="xai-form-input"
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="xai-field" {...reveal("up", 240)}>
                <label htmlFor="contact-message" className="xai-field-label">
                  How can we help? (Optional)
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="xai-form-textarea"
                  placeholder="Tell us about your pain, injury, or preferred callback time..."
                  rows={4}
                />
              </div>

              {submitted && (
                <div className="xai-form-success" role="status">
                  <CheckCircle2 size={18} />
                  <span>
                    Thank you! Our team will reach out to you shortly.
                  </span>
                </div>
              )}

              {errorMessage && (
                <div className="xai-form-error" role="alert">
                  <AlertCircle size={18} />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="xai-form-actions" {...reveal("up", 280)}>
                <button
                  type="submit"
                  className="xai-form-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={17} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
