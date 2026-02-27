import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Landing.css';

export default function Landing() {
  return (
    <div className="landing">
      <Navbar />
      <main className="landing-main">
        <section className="landing-hero">
          <h1 className="landing-hero-title">Boulder's Job Board for Students</h1>
          <p className="landing-hero-sub">
            Connect with local businesses. Find part-time work, internships, and gigs—all in one place, built for CU Boulder.
          </p>
          <div className="landing-hero-ctas">
            <Link to="/student/login" className="landing-btn landing-btn-primary">Find a Job</Link>
            <Link to="/business/login" className="landing-btn landing-btn-outline">Post a Job</Link>
          </div>
        </section>

        <section className="landing-section how-it-works">
          <h2 className="landing-section-title">How It Works</h2>
          <div className="how-it-works-grid">
            <div className="landing-card how-it-card">
              <h3 className="how-it-card-title">For Students</h3>
              <ol className="how-it-steps">
                <li>Browse jobs posted by local Boulder businesses.</li>
                <li>Apply with one click and track your applications.</li>
                <li>Get hired and stay in touch with employers directly.</li>
              </ol>
            </div>
            <div className="landing-card how-it-card">
              <h3 className="how-it-card-title">For Businesses</h3>
              <ol className="how-it-steps">
                <li>Post your open roles and reach CU students.</li>
                <li>Review applicants and see who fits your needs.</li>
                <li>Reach out directly and fill positions faster.</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="landing-section pricing">
          <h2 className="landing-section-title">Pricing</h2>
          <div className="pricing-card-wrap">
            <div className="landing-card pricing-card">
              <p className="pricing-card-business">Businesses pay a flat monthly subscription to post jobs. No per-post fees.</p>
              <p className="pricing-card-student">Students browse and apply for free—always.</p>
            </div>
          </div>
        </section>

        <footer className="landing-footer">
          <span className="landing-footer-wordmark">PinboardU</span>
          <p className="landing-footer-tagline">Boulder's job board connecting CU students with local businesses.</p>
          <div className="landing-footer-links">
            <Link to="/student/login">Student login</Link>
            <Link to="/business/login">Business login</Link>
          </div>
          <p className="landing-footer-copy">© {new Date().getFullYear()} PinboardU. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
