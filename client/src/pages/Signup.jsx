import { useState } from "react";
import axios from 'axios';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";


function Signup() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const navigate = useNavigate();


    const handleSignup = async (e) => {
        e.preventDefault();

        if (!name || !email || !password || !role) {
            alert("Please fill all the fields");
            return;
        }
        try {
            const response = await axios.post(
                "http://localhost:3000/api/users/register",
                {
                    name,
                    email,
                    password,
                    role
                },
                {
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );
            if (response.status === 201) {
                alert("Signup successful");
            }
            else {
                alert("Signup failed");
            }


        } catch (error) {
            alert("An error occurred during signup");
        }

    }

    return (
        <>
            <div className="container-fluid min-vh-100 d-flex align-items-center">
                <div className="row w-100 shadow-lg rounded-4 overflow-hidden">

                    <div className="col-12 col-lg-5 bg-white p-5 d-flex align-items-center">
                        <div className="w-100">

                            <h2 className="fw-bold mb-4">Sign Up</h2>

                            <div className="mb-3">
                                <label className="form-label">Name</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label        
                                ">Email address</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Role</label>
                                <select
                                    className="form-control"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                >
                                    <option value="">Select a role</option>
                                    <option value="User">User</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>

                            <button type="submit" className="btn btn-primary w-100" onClick={handleSignup}>
                                Sign Up
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );

}
export default Signup;
