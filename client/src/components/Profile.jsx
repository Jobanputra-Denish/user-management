import React, { useState, useEffect } from "react";
import axios from "axios";

function Profile() {

    const [user, setUser] = useState(null);
    const token = localStorage.getItem("token");

    const fetchUserProfile = async () => {
        try {
            const response = await axios.get(   
                "http://localhost:3000/api/users/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            console.log("User Profile Response:", response.data);

            setUser(response.data.user);

        } catch (error) {
            console.error("Error fetching user profile:", error);
        }
    };

    useEffect(() => {
        fetchUserProfile();
    }, []);

    return (
        <div className="container-fluid min-vh-100 d-flex">
            <div className="row w-100 shadow-lg rounded-4 overflow-hidden">
                <div className="col-12 p-5 d-flex">
                    <div className="w-100">

                        <h2 className="fw-bold mb-4 text-center">Profile</h2>

                        {user? (
                            <>
                                <div className="mb-3">
                                    <strong>Name:</strong> {user.name}
                                </div>

                                <div className="mb-3">
                                    <strong>Email:</strong> {user.email}
                                </div>

                                <div className="mb-3">
                                    <strong>Role:</strong> {user.role}
                                </div>
                            </>
                        ) : (
                            <p>Loading...</p>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;