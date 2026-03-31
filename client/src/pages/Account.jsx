import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

const Register = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "User"
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/users/register", formData);

      setMessage(res.data.message);
      setError("");

      // After success redirect to login
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong"
      );
      setMessage("");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{
        backgroundColor: "#f4f6fb",
      }}
    >
      <div
        className="card border-0 shadow-sm"
        style={{
          width: "460px",
          borderRadius: "14px",
        }}
      >
        <div className="card-body p-4 p-md-5">

          <div className="text-center mb-4">
            <h3 className="fw-bold text-dark">Create Your Account</h3>
            <p className="text-muted">
              Join the User Management System
            </p>
          </div>

          {message && (
            <div className="alert alert-success">
              {message}
            </div>
          )}

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                className="form-control py-2"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                className="form-control py-2"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">
                Password
              </label>
              <input
                type="password"
                name="password"
                className="form-control py-2"
                placeholder="Minimum 6 characters"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold text-dark">
                Register As
              </label>
              <select
                className="form-select py-2"
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option>User</option>
                <option>Admin</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn w-100 py-2 fw-semibold text-white"
              style={{
                backgroundColor: "#1f1f1f",
                borderRadius: "10px",
              }}
            >
              Create Account
            </button>

          </form>

          <p className="text-center mt-4 mb-0">
            Already have an account?{" "}
            <a
              href="/login"
              className="fw-bold text-decoration-none"
              style={{ color: "#1f1f1f" }}
            >
              Login
            </a>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;
