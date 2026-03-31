import main from '../assests/main.png';
import mainmodel from '../assests/mainmodel.png';
import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="py-5">
      <div className="container">

        {/* SECTION 1 */}
        <div className="row align-items-center mb-5">
          <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
            <img src={main} alt="User Management" className="img-fluid" />
          </div>

          <div className="col-12 col-md-6">
            <h1 className="fw-bold mb-3">
              User Management <br /> System
            </h1>

            <p className="text-muted fs-5 mb-4">
              Manage users efficiently, securely, and effortlessly — all from one powerful platform.
            </p>

            <button className="btn btn-dark btn-lg px-4">
              Go to Dashboard
            </button>
          </div>
        </div>

        {/* SECTION 2 */}
        <div className="row mb-4">
          <div className="col-12 text-center text-md-start">
            <h2 className="fw-bold">Smart User Control Starts Here</h2>
          </div>
        </div>

        <div className="row align-items-center">
          <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
            <img src={mainmodel} alt="User Control" className="img-fluid" />
          </div>

          <div className="col-12 col-md-6">
            <p className="text-muted fs-5 mb-4">
              Manage users, roles, and permissions securely from one powerful dashboard.
              Designed for scalability, performance, and complete control.
            </p>

            {/* RESPONSIVE BUTTONS */}
            <div className="d-flex flex-column flex-sm-row gap-3">
              <Link to="/register" className="btn btn-dark btn-lg px-4">
                Create Free Account
              </Link>

              <Link to="/login" className="btn btn-outline-dark btn-lg px-4">
                Login As Admin
              </Link>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default HeroSection;
