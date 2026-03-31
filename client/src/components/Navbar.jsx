import { Link } from "react-router-dom";
import logo from "../assests/logo.png";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white py-0">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/">
          <img
            src={logo}
            alt="Logo"
            width="100"
            height="84"
            className="d-inline-block align-text-center"
          />
          ACCESS
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-center gap-5">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/profile">Profile</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/features">Features</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact Us</Link>
            </li>

            <li className="nav-item">
              <Link to="/login" className="btn btn-dark px-4">
                Login
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
