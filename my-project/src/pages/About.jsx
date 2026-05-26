import React from "react";

const ABOUT_IMG =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80";

const styles = `
  .about-page {
    font-family: 'DM Sans', sans-serif;
    color: #1a1a1a;
    background: #fff;
  }

  .about-hero {
    position: relative;
    height: 60vh;
    background-image: url('${ABOUT_IMG}');
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .about-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.55);
  }

  .about-hero-content {
    position: relative;
    z-index: 1;
    text-align: center;
    color: white;
    padding: 20px;
  }

  .about-hero-content h1 {
    font-size: clamp(40px, 6vw, 70px);
    font-family: 'Playfair Display', serif;
    margin-bottom: 16px;
  }

  .about-hero-content p {
    max-width: 700px;
    margin: auto;
    font-size: 16px;
    line-height: 1.8;
    color: rgba(255,255,255,0.85);
  }

  .about-section {
    padding: 80px 50px;
  }

  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 50px;
    align-items: center;
  }

  .about-image img {
    width: 100%;
    border-radius: 20px;
    object-fit: cover;
    height: 500px;
  }

  .about-content h2 {
    font-size: 42px;
    font-family: 'Playfair Display', serif;
    margin-bottom: 20px;
  }

  .about-content p {
    font-size: 15px;
    color: #666;
    line-height: 1.9;
    margin-bottom: 18px;
  }

  .about-features {
    margin-top: 30px;
    display: grid;
    gap: 18px;
  }

  .feature-box {
    background: #f8f8f5;
    padding: 18px;
    border-radius: 14px;
  }

  .feature-box h4 {
    margin-bottom: 8px;
    font-size: 18px;
  }

  .feature-box p {
    margin: 0;
    font-size: 14px;
    line-height: 1.7;
  }

  .team-section {
    padding: 80px 50px;
    background: #f8f8f5;
    text-align: center;
  }

  .team-title {
    font-size: 42px;
    font-family: 'Playfair Display', serif;
    margin-bottom: 16px;
  }

  .team-sub {
    max-width: 700px;
    margin: auto;
    color: #666;
    line-height: 1.8;
    margin-bottom: 50px;
  }

  .team-grid {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 25px;
  }

  .team-card {
    background: white;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 4px 18px rgba(0,0,0,0.08);
    transition: 0.3s;
  }

  .team-card:hover {
    transform: translateY(-6px);
  }

  .team-card img {
    width: 100%;
    height: 320px;
    object-fit: cover;
  }

  .team-card-body {
    padding: 22px;
  }

  .team-card-body h3 {
    margin-bottom: 6px;
  }

  .team-card-body p {
    color: #777;
    font-size: 14px;
  }

  @media(max-width:900px) {
    .about-grid {
      grid-template-columns: 1fr;
    }

    .team-grid {
      grid-template-columns: 1fr;
    }

    .about-section,
    .team-section {
      padding: 60px 20px;
    }
  }
`;

export default function About() {
  return (
    <>
      <style>{styles}</style>

      <div className="about-page">

        {/* HERO */}
        <section className="about-hero">
          <div className="about-hero-content">
            <h1>About EverGreen</h1>
            <p>
              We help people discover premium properties with comfort,
              elegance, and long-term value. Our mission is to make
              real estate simple, transparent, and inspiring.
            </p>
          </div>
        </section>

        {/* ABOUT CONTENT */}
        <section className="about-section">
          <div className="about-grid">

            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80"
                alt="Luxury Home"
              />
            </div>

            <div className="about-content">
              <h2>We Create Better Living Experiences</h2>

              <p>
                EverGreen is a trusted real estate platform dedicated to
                helping families and investors find properties that match
                their dreams and lifestyle.
              </p>

              <p>
                From luxury villas and modern apartments to commercial
                spaces, we provide carefully selected listings in prime
                locations with expert guidance at every step.
              </p>

              <div className="about-features">

                <div className="feature-box">
                  <h4>✔ Premium Properties</h4>
                  <p>
                    Carefully selected homes and commercial properties
                    with excellent value and modern amenities.
                  </p>
                </div>

                <div className="feature-box">
                  <h4>✔ Trusted Experts</h4>
                  <p>
                    Experienced real estate professionals helping clients
                    make confident decisions.
                  </p>
                </div>

                <div className="feature-box">
                  <h4>✔ Best Locations</h4>
                  <p>
                    Properties located in fast-growing and highly desired
                    neighborhoods.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* TEAM */}
        <section className="team-section">

          <h2 className="team-title">Meet Our Team</h2>

          <p className="team-sub">
            Our experienced professionals are passionate about helping
            clients find the perfect property while delivering exceptional
            service and support.
          </p>

          <div className="team-grid">

            <div className="team-card">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80"
                alt="Team Member"
              />
              <div className="team-card-body">
                <h3>Michael Anderson</h3>
                <p>Senior Property Consultant</p>
              </div>
            </div>

            <div className="team-card">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80"
                alt="Team Member"
              />
              <div className="team-card-body">
                <h3>Sarah Williams</h3>
                <p>Luxury Home Specialist</p>
              </div>
            </div>

            <div className="team-card">
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80"
                alt="Team Member"
              />
              <div className="team-card-body">
                <h3>David Miller</h3>
                <p>Investment Advisor</p>
              </div>
            </div>

          </div>
        </section>

      </div>
    </>
  );
}