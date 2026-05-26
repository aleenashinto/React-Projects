import React from "react";

const projects = [
  {
    title: "Luxury Villa Residence",
    location: "California, USA",
    price: "$1.2 Million",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
  },
  {
    title: "Modern City Apartment",
    location: "New York, USA",
    price: "$850,000",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
  },
  {
    title: "Beachside Family House",
    location: "Miami, USA",
    price: "$980,000",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80",
  },
  {
    title: "Green Valley Cottage",
    location: "Texas, USA",
    price: "$720,000",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
  },
  {
    title: "Skyline Penthouse",
    location: "Chicago, USA",
    price: "$2.5 Million",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
  },
  {
    title: "Smart Eco Home",
    location: "Seattle, USA",
    price: "$1.1 Million",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80",
  },
];

const HERO_BG =
  "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1400&q=80";

const styles = `
  .projects-page {
    font-family: 'DM Sans', sans-serif;
    background: #fff;
    color: #1a1a1a;
  }

  /* HERO */
  .projects-hero {
    position: relative;
    height: 55vh;
    background-image: url('${HERO_BG}');
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .projects-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.6);
  }

  .projects-hero-content {
    position: relative;
    z-index: 1;
    text-align: center;
    color: white;
    padding: 20px;
  }

  .projects-hero-content h1 {
    font-size: clamp(40px, 6vw, 72px);
    font-family: 'Playfair Display', serif;
    margin-bottom: 16px;
  }

  .projects-hero-content p {
    max-width: 700px;
    margin: auto;
    line-height: 1.8;
    font-size: 16px;
    color: rgba(255,255,255,0.85);
  }

  /* SECTION */
  .projects-section {
    padding: 90px 50px;
  }

  .projects-header {
    text-align: center;
    margin-bottom: 60px;
  }

  .projects-header h2 {
    font-size: 44px;
    font-family: 'Playfair Display', serif;
    margin-bottom: 14px;
  }

  .projects-header p {
    max-width: 700px;
    margin: auto;
    color: #666;
    line-height: 1.8;
  }

  /* GRID */
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 28px;
  }

  .project-card {
    background: white;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 5px 25px rgba(0,0,0,0.08);
    transition: 0.35s;
    cursor: pointer;
  }

  .project-card:hover {
    transform: translateY(-8px);
  }

  .project-image {
    position: relative;
    overflow: hidden;
  }

  .project-image img {
    width: 100%;
    height: 260px;
    object-fit: cover;
    transition: 0.4s;
  }

  .project-card:hover img {
    transform: scale(1.06);
  }

  .project-badge {
    position: absolute;
    top: 16px;
    left: 16px;
    background: #a8d87a;
    color: #1a1a1a;
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 700;
  }

  .project-body {
    padding: 24px;
  }

  .project-location {
    font-size: 13px;
    color: #888;
    margin-bottom: 10px;
  }

  .project-title {
    font-size: 24px;
    font-family: 'Playfair Display', serif;
    margin-bottom: 12px;
  }

  .project-price {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 18px;
  }

  .project-btn {
    background: #1a1a1a;
    color: white;
    border: none;
    padding: 12px 22px;
    border-radius: 30px;
    cursor: pointer;
    font-weight: 600;
    transition: 0.3s;
  }

  .project-btn:hover {
    background: #333;
  }

  /* CTA */
  .project-cta {
    margin-top: 90px;
    background: #f8f8f5;
    border-radius: 30px;
    padding: 70px 40px;
    text-align: center;
  }

  .project-cta h2 {
    font-size: 42px;
    font-family: 'Playfair Display', serif;
    margin-bottom: 18px;
  }

  .project-cta p {
    max-width: 700px;
    margin: auto;
    color: #666;
    line-height: 1.8;
    margin-bottom: 30px;
  }

  .cta-btn {
    background: #a8d87a;
    color: #1a1a1a;
    border: none;
    padding: 14px 34px;
    border-radius: 30px;
    font-weight: 700;
    cursor: pointer;
    transition: 0.3s;
  }

  .cta-btn:hover {
    background: #92c863;
  }

  @media(max-width:1000px) {
    .projects-grid {
      grid-template-columns: repeat(2,1fr);
    }
  }

  @media(max-width:768px) {

    .projects-section {
      padding: 70px 20px;
    }

    .projects-grid {
      grid-template-columns: 1fr;
    }

    .project-cta {
      padding: 50px 20px;
    }
  }
`;

export default function Projects() {
  return (
    <>
      <style>{styles}</style>

      <div className="projects-page">

        {/* HERO */}
        <section className="projects-hero">

          <div className="projects-hero-content">
            <h1>Our Projects</h1>

            <p>
              Explore our collection of luxury homes, modern apartments,
              villas, and premium investment properties built with
              comfort, elegance, and innovation.
            </p>
          </div>

        </section>

        {/* PROJECTS */}
        <section className="projects-section">

          <div className="projects-header">
            <h2>Featured Properties</h2>

            <p>
              Discover premium real estate projects designed to provide
              exceptional living experiences in the best locations.
            </p>
          </div>

          <div className="projects-grid">

            {projects.map((project, index) => (
              <div className="project-card" key={index}>

                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <span className="project-badge">For Sale</span>
                </div>

                <div className="project-body">

                  <div className="project-location">
                    📍 {project.location}
                  </div>

                  <h3 className="project-title">
                    {project.title}
                  </h3>

                  <div className="project-price">
                    {project.price}
                  </div>

                  <button className="project-btn">
                    View Details →
                  </button>

                </div>

              </div>
            ))}

          </div>

          {/* CTA */}
          <div className="project-cta">

            <h2>Looking for Your Dream Property?</h2>

            <p>
              Our expert real estate consultants are ready to help
              you discover the perfect home or investment property
              tailored to your lifestyle and goals.
            </p>

            <button className="cta-btn">
              Contact Us →
            </button>

          </div>

        </section>

      </div>
    </>
  );
}