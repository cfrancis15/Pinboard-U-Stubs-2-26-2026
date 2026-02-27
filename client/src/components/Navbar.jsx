import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-wordmark">PinboardU</Link>
      <div className="navbar-actions">
        <Link to="/student/login" className="navbar-btn navbar-btn-outline">Find a Job</Link>
        <Link to="/business/login" className="navbar-btn navbar-btn-primary">Post a Job</Link>
      </div>
    </nav>
  );
}
