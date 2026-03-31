import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import {
    Building,
    BriefcaseFill,
    Newspaper,
    MegaphoneFill,
    PeopleFill,
    CalendarEvent
} from "react-bootstrap-icons";

function Features() {
    return (
        <>


            <div className="py-5 bg-light">
                <Container>

                    <div className="text-center mb-5">
                        <h2 className="fw-bold">Our Features</h2>
                        <p className="text-muted">
                            Manage users efficiently, securely, and effortlessly — all from one powerful platform.
                        </p>
                    </div>

                    <Row className="g-4">
                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <  PeopleFill size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                    User Authentication
                                </Card.Title>
                                <Card.Text className="text-muted">
                                    Securely manage user accounts and access permissions.
                                </Card.Text>
                            </Card>
                        </Col>

                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <BriefcaseFill size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                    User Profile Management
                                </Card.Title>
                                <Card.Text className="text-muted">
                                    Manage and update user profiles with ease.
                                </Card.Text>
                            </Card>
                        </Col>

                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <Newspaper size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                    Role-Based Access Control
                                </Card.Title>
                                <Card.Text className="text-muted">
                                    Control user access based on their roles and permissions.
                                </Card.Text>
                            </Card>
                        </Col>

                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <MegaphoneFill size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                    User Dashboard
                                </Card.Title>
                                <Card.Text className="text-muted">
                                    Access a centralized hub to manage your account and view important information.
                                </Card.Text>
                            </Card>
                        </Col>
                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <PeopleFill size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                    User Search & Filtering
                                </Card.Title>
                                <Card.Text className="text-muted">
                                    Find and connect with other users based on various criteria.
                                </Card.Text>
                            </Card>
                        </Col>
                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <CalendarEvent size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                    Activity Tracking
                                </Card.Title>
                                <Card.Text className="text-muted">
                                    Track user actions such as login history, posts, and interactions for better monitoring and insights.
                                </Card.Text>
                            </Card>
                        </Col>
                    </Row>

                    <div className="text-center mt-5">
                        <Button variant="dark" size="lg">
                            View all Features
                        </Button>
                    </div>
                </Container>
            </div>


        </>
    )
}

export default Features;