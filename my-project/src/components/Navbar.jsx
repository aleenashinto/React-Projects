import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navStyles = `
  .navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;

    height: 72px;

    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 0 48px;

    background: rgba(255,255,255,0.92);

    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);

    border-bottom: 1px solid transparent;

    transition: 0.3s;
  }

  .navbar.scrolled {
    border-bottom-color: #e5e5e5;
    box-shadow: 0 2px 20px rgba(0,0,0,0.07);
  }

  .navbar-logo {
    font-size: 24px;
    font-weight: 700;
    cursor: pointer;
    color: #111;
  }

  .navbar-logo span {
    color: #9ad06a;
  }

  .navbar-links {
    display: flex;
    align-items: center;
    gap: 10px;
    list-style: none;
  }

  .navbar-links a {
    text-decoration: none;
  }

  .navbar-links button {
    background: none;
    border: none;

    padding: 10px 16px;

    border-radius: 10px;

    font-size: 15px;
    font-weight: 500;

    color: #555;

    cursor: pointer;

    transition: 0.3s;
  }

  .navbar-links button:hover {
    background: #f3f3f3;
    color: #111;
  }

  .navbar-links button.active {
    background: #f3f3f3;
    color: #111;
    font-weight: 700;
  }

  .navbar-cta {
    background: #a8d87a;
    color: #111;

    border: none;

    padding: 12px 24px;

    border-radius: 30px;

    font-weight: 700;

    cursor: pointer;

    transition: 0.3s;
  }

  .navbar-cta:hover {
    transform: scale(1.03);
  }

  .navbar-hamburger {
    display: none;

    flex-direction: column;

    gap: 5px;

    background: none;
    border: none;

    cursor: pointer;
  }

  .navbar-hamburger span {
    width: 24px;
    height: 2px;

    background: #111;

    transition: 0.3s;
  }

  .navbar-mobile {
    position: fixed;

    top: 72px;
    left: 0;
    right: 0;

    background: white;

    padding: 20px;

    display: flex;
    flex-direction: column;

    gap: 10px;

    box-shadow: 0 10px 20px rgba(0,0,0,0.08);
  }

  .navbar-mobile a {
    text-decoration: none;
  }

  .navbar-mobile button {
    width: 100%;

    border: none;

    background: #f5f5f5;

    padding: 14px;

    border-radius: 10px;

    text-align: left;

    font-size: 15px;

    cursor: pointer;
  }

  .navbar-mobile button.active {
    background: #a8d87a;
    color: #111;
    font-weight: 700;
  }

  @media(max-width:768px) {

    .navbar {
      padding: 0 20px;
    }

    .navbar-links,
    .navbar-cta {
      display: none;
    }

    .navbar-hamburger {
      display: flex;
    }
  }
`;

const LINKS = [
  {
    label: "Home",
    path: "/",
  },

  {
    label: "About Us",
    path: "/about",
  },

  {
    label: "Projectclws",
    path: "/projects",
  },

  {
    label: "Contact Us",
    path: "/contact",
  },
];

export default function Navbar() {

  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {

    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };

  }, []);

  return (
    <>
      <style>{navStyles}</style>

      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>

        {/* LOGO */}
        <div
          className="navbar-logo"
          onClick={() => navigate("/")}
        >
          Ever<span>Green</span>
        </div>

        {/* DESKTOP MENU */}
        <ul className="navbar-links">

          {LINKS.map((link) => (

            <li key={link.path}>

              <Link to={link.path}>

                <button
                  className={
                    location.pathname === link.path
                      ? "active"
                      : ""
                  }
                >
                  {link.label}
                </button>

              </Link>

            </li>

          ))}

        </ul>

        {/* CTA */}
        <button
          className="navbar-cta"
          onClick={() => navigate("/contact")}
        >
          Sign Up
        </button>

        {/* MOBILE ICON */}
        <button
          className="navbar-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (

        <div className="navbar-mobile">

          {LINKS.map((link) => (

            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
            >

              <button
                className={
                  location.pathname === link.path
                    ? "active"
                    : ""
                }
              >
                {link.label}
              </button>

            </Link>

          ))}

        </div>

      )}
    </>
  );
}