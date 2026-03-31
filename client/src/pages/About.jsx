import aboutImg from "../assests/about.png"; 
import securityImg from "../assests/security.png"; 
import simpleImg from "../assests/simple.png"; 
import builtImg from "../assests/built.png"; 

function AboutSection() {
  return (
  
  <>

    <section className="py-5">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h1 className="fw-bold mb-3">About</h1>

            <h4 className="fw-semibold mb-3">
              About the User Management System
            </h4>

            <p className="text-muted mb-3">
              This User Management System helps you securely manage users,
              roles, and access from one simple dashboard.
            </p>

            <p className="text-muted">
              We provide a secure and scalable User Management System that
              simplifies user authentication, role management, and access
              control. Built with modern applications in mind, our platform
              helps teams manage users efficiently while maintaining strong
              security and flexibility as they grow.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-6 text-center">
            <img
              src={aboutImg}
              alt="User Management Illustration"
              className="img-fluid"
            />
          </div>

        </div>
      </div>
    </section>
     <section className="py-5">
          <div className="container">
    
    
            <div className="row mb-4">
              <div className="col-12">
                <h2 className="fw-bold text-center">Our Values</h2>
              </div>
            </div>
    
    
            <div className="row g-4">
    
              {/* Card 1 */}
              <div className="col-12 col-md-6 col-lg-4">
                <div className="resource-card h-100">
                  <img src={securityImg} alt="User Accounts" className="img-fluid mb-3" />
                  <h4 className="fw-bold text-center">Security First</h4>
                  <p className="text-muted text-center">
                    Protecting user data with strong authentication, role-based access, <br />and secure system design.
                  </p>
                </div>
              </div>
    
              {/* Card 2 */}
              <div className="col-12 col-md-6 col-lg-4">
                <div className="resource-card h-100">
                  <img src={simpleImg} alt="Roles & Permissions" className="img-fluid mb-3" />
                  <h4 className="fw-bold text-center">Simple & Clear</h4>
                  <p className="text-muted text-center">
                   An intuitive interface that makes managing users, roles, and permissions effortless.
                  </p>
                </div>
              </div>
    
              {/* Card 3 */}
              <div className="col-12 col-md-6 col-lg-4">
                <div className="resource-card h-100">
                  <img src={builtImg} alt="Activity Logs" className="img-fluid mb-3" />
                  <h4 className="fw-bold text-center">Built to Scale</h4>
                  <p className="text-muted text-center">
                    Designed to grow with your application, from small teams to enterprise systems.
                  </p>
                </div>
              </div>
    
            </div>
    
          </div>
        </section>



  </>  
  );
}

export default AboutSection;
