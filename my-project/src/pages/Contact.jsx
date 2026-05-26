import React from "react";

const CONTACT_BG =
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1400&q=80";

const styles = `
  .contact-page {
    font-family: 'DM Sans', sans-serif;
    background: #fff;
    color: #1a1a1a;
  }

  /* HERO */
  .contact-hero {
    position: relative;
    height: 55vh;
    background-image: url('${CONTACT_BG}');
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .contact-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.6);
  }

  .contact-hero-content {
    position: relative;
    z-index: 1;
    text-align: center;
    color: white;
    padding: 20px;
  }

  .contact-hero-content h1 {
    font-size: clamp(40px, 6vw, 70px);
    font-family: 'Playfair Display', serif;
    margin-bottom: 14px;
  }

  .contact-hero-content p {
    max-width: 700px;
    margin: auto;
    font-size: 16px;
    line-height: 1.8;
    color: rgba(255,255,255,0.85);
  }

  /* MAIN */
  .contact-section {
    padding: 80px 50px;
  }

  .contact-grid {
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 50px;
    align-items: start;
  }

  /* LEFT INFO */
  .contact-info {
    background: #f8f8f5;
    padding: 40px;
    border-radius: 20px;
  }

  .contact-info h2 {
    font-size: 36px;
    font-family: 'Playfair Display', serif;
    margin-bottom: 20px;
  }

  .contact-info p {
    color: #666;
    line-height: 1.8;
    margin-bottom: 30px;
    font-size: 15px;
  }

  .info-box {
    margin-bottom: 24px;
  }

  .info-box h4 {
    margin-bottom: 6px;
    font-size: 18px;
  }

  .info-box span {
    color: #666;
    font-size: 14px;
  }

  /* FORM */
  .contact-form {
    background: white;
    padding: 40px;
    border-radius: 20px;
    box-shadow: 0 4px 25px rgba(0,0,0,0.08);
  }

  .contact-form h2 {
    font-size: 36px;
    font-family: 'Playfair Display', serif;
    margin-bottom: 24px;
  }

  .form-group {
    margin-bottom: 20px;
  }

  .form-group label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
    font-size: 14px;
  }

  .form-group input,
  .form-group textarea {
    width: 100%;
    padding: 14px 16px;
    border: 1.5px solid #ddd;
    border-radius: 10px;
    outline: none;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    transition: 0.2s;
  }

  .form-group input:focus,
  .form-group textarea:focus {
    border-color: #a8d87a;
  }

  .form-group textarea {
    resize: none;
    min-height: 140px;
  }

  .contact-btn {
    background: #a8d87a;
    color: #1a1a1a;
    border: none;
    padding: 14px 30px;
    border-radius: 30px;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: 0.3s;
  }

  .contact-btn:hover {
    background: #92c863;
  }

  /* MAP */
  .map-section {
    padding: 0 50px 80px;
  }

  .map-frame {
    width: 100%;
    height: 420px;
    border: none;
    border-radius: 20px;
  }

  @media(max-width:900px) {
    .contact-grid {
      grid-template-columns: 1fr;
    }

    .contact-section,
    .map-section {
      padding: 60px 20px;
    }
  }
`;

export default function Contact() {
  return (
    <>
      <style>{styles}</style>

      <div className="contact-page">

        {/* HERO */}
        <section className="contact-hero">
          <div className="contact-hero-content">
            <h1>Contact Us</h1>
            <p>
              Have questions about properties or investments?
              Our expert team is ready to help you find your
              perfect home or business space.
            </p>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section">

          <div className="contact-grid">

            {/* LEFT INFO */}
            <div className="contact-info">

              <h2>Get In Touch</h2>

              <p>
                We are always ready to answer your questions,
                schedule property tours, and provide expert
                guidance for your real estate journey.
              </p>

              <div className="info-box">
                <h4>📍 Office Address</h4>
                <span>
                  123 Green Avenue, Downtown City, New York
                </span>
              </div>

              <div className="info-box">
                <h4>📞 Phone Number</h4>
                <span>+1 (839) 849-8463</span>
              </div>

              <div className="info-box">
                <h4>✉ Email Address</h4>
                <span>support@evergreen.com</span>
              </div>

              <div className="info-box">
                <h4>⏰ Working Hours</h4>
                <span>Monday - Saturday : 9AM - 7PM</span>
              </div>

            </div>

            {/* FORM */}
            <div className="contact-form">

              <h2>Send a Message</h2>

              <form>

                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="Enter your name" />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="Enter your email" />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="text" placeholder="Enter your phone number" />
                </div>

                <div className="form-group">
                  <label>Your Message</label>
                  <textarea placeholder="Write your message here..." />
                </div>

                <button className="contact-btn">
                  Send Message →
                </button>

              </form>

            </div>

          </div>

        </section>

        {/* MAP */}
        <section className="map-section">

          <iframe
            className="map-frame"
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.2799140778!2d-74.25986568776273!3d40.69714941905371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c250b0fcb6c5db%3A0xa1d5dcb1f5a5d5c!2sNew%20York!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
            loading="lazy"
            allowFullScreen=""
          ></iframe>

        </section>

      </div>
    </>
  );
}