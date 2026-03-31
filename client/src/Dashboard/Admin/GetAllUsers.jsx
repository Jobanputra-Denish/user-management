import React, { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardBody } from "react-bootstrap";

function GetAllUsers() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem("token");

    const fetchAllUsers = async () => {
        try {
            const response = await axios.get(
                "http://localhost:3000/api/users/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log("All Users Response:", response.data);

            setUsers(response.data.users);

        } catch (error) {
            console.error("Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllUsers();
    }, []);

    return (
        <div>
            <h2>All Users</h2>

            {loading ? (
                <p>Loading...</p>
            ) : users.length > 0 ? (
                users.map((users) => (   
                    <Card key={users._id} className="mb-3">
                        <CardBody>
                            <div><strong>Name:</strong> {users.name}</div>
                            <div><strong>Email:</strong> {users.email}</div>
                            <div><strong>Role:</strong> {users.role}</div>
                        </CardBody>
                    </Card>
                ))
            ) : (
                <p>No Users Found</p>
            )}
        </div>
    );
}

export default GetAllUsers;