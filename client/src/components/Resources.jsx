import userImg from '../assests/user.png';
import roleImg from '../assests/roles.png';
import activityImg from '../assests/activity.png';

function Resources() {
  return (
    <section className="py-5">
      <div className="container">


        <div className="row mb-4">
          <div className="col-12">
            <h2 className="fw-bold">Resources</h2>
          </div>
        </div>


        <div className="row g-4">

          {/* Card 1 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="resource-card h-100">
              <img src={userImg} alt="User Accounts" className="img-fluid mb-3" />
              <h5 className="fw-bold">User Accounts</h5>
              <p className="text-muted">
                Create, update, and manage user profiles with role-based access
                and secure credentials.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="resource-card h-100">
              <img src={roleImg} alt="Roles & Permissions" className="img-fluid mb-3" />
              <h5 className="fw-bold">Roles & Permissions</h5>
              <p className="text-muted">
                Control access levels by assigning roles and managing permissions securely.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="resource-card h-100">
              <img src={activityImg} alt="Activity Logs" className="img-fluid mb-3" />
              <h5 className="fw-bold">Activity Logs</h5>
              <p className="text-muted">
                Track user actions and system events in real time.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Resources;
