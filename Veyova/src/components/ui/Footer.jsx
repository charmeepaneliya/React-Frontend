import { AirplaneFill, ArrowUpRight } from "react-bootstrap-icons";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../../style/footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <Container className="site-footer-inner">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Link to="/" className="footer-brand">
              <span className="footer-brand-icon">
                <AirplaneFill />
              </span>
              VEYOVA
            </Link>
            <p>
              Thoughtfully curated journeys for the curious, the bold, and
              everyone ready to see the world differently.
            </p>
          </div>

          <div className="footer-links">
            <h2>Explore</h2>
            <Link to="/">Home</Link>
            <Link to="/trips">All journeys</Link>
            <Link to="/auth">Your account</Link>
          </div>

          <div className="footer-note">
            <span className="footer-eyebrow">GO A LITTLE FURTHER</span>
            <p>Your next story is waiting somewhere out there.</p>
            <Link to="/trips" className="footer-cta">
              Find your journey <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© VEYOVA. Explore beyond boundaries.</span>
          <span>Made for meaningful travel.</span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
