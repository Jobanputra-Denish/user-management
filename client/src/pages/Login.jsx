import React, { useState } from "react";
import axios from "axios";
import loginimage from "../assests/loginimage.png";
import { useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all the fields");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/api/users/login",
        {
          email,
          password
        }
      );

      console.log("RESPONSE:", response.data);

      if (response.status === 200) {
        alert("Login successful");

        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }

        navigate("/");
      }

    } catch (error) {
      console.log("ERROR:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center">
      <div className="row w-100 shadow-lg rounded-4 overflow-hidden">

        <div className="col-12 col-lg-5 bg-white p-5 d-flex align-items-center">
          <div className="w-100">

            <h2 className="fw-bold mb-4">Login</h2>

            <form onSubmit={handleLogin}>

              <div className="mb-3">
                <label>Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label>Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-dark w-100">
                Login
              </button>

            </form>

            <p className="mt-3">
              Don’t have an account?{" "}
              <span
                style={{ cursor: "pointer", color: "blue" }}
                onClick={() => navigate("/signup")}
              >
                Register
              </span>
            </p>

          </div>
        </div>

        <div className="col-lg-7 d-none d-lg-flex align-items-center justify-content-center bg-light">
          <img src={loginimage} alt="Login" className="img-fluid p-5" />
        </div>

      </div>
    </div>
  );
}

export default Login;