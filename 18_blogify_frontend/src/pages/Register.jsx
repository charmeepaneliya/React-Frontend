import React, { useState } from "react";
import userAxios from "../api/userAxios";
import { Button, Card, Container, Form, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    role: "",
    profilePic: null,
  });
  const handleChange = (field, e) => {
    setUser((prev) => {
      return {
        ...prev,
        [field]: e.target.value,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("name", user.name);
    formData.append("email", user.email);
    formData.append("password", user.password);
    formData.append("phone", user.phone);
    formData.append("address", user.address);
    formData.append("role", user.role);

    if (user.profilePic) {
      formData.append("profilePic", user.profilePic);
    }

    try {
      const res = await userAxios.post("/add", formData);

      console.log("Register response:", res.data);

      if (res.data.success) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("token", res.data.token);

        console.log("Register token:", res.data.token);
        console.log("Saved token:", localStorage.getItem("token"));
        localStorage.setItem("user", JSON.stringify(res.data.user));

        alert("Register successfully!");

        navigate("/");
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };
  console.log("user", user);

  return (
    <Container className="blogify-auth-page blogify-register-page">
      <Row className="justify-content-center">
        <Col xs={12} md={9} lg={7}>
          <Card className="blogify-auth-card">
            <Card.Body>
              <span className="blogify-eyebrow">Join the conversation</span>
              <h1>Create your account</h1>
              <p className="blogify-form-intro">
                Set up your profile and start sharing stories with the
                community.
              </p>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col xs={12} md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter Name"
                        value={user.name}
                        onChange={(e) => handleChange("name", e)}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12} md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Enter Email"
                        value={user.email}
                        onChange={(e) => handleChange("email", e)}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12} md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        placeholder="Enter Password"
                        value={user.password}
                        onChange={(e) => handleChange("password", e)}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12} md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        type="tel"
                        placeholder="Enter phone no"
                        value={user.phone}
                        onChange={(e) => handleChange("phone", e)}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Form.Group className="mb-3">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Enter address"
                        value={user.address}
                        onChange={(e) => handleChange("address", e)}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12} md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Role</Form.Label>
                      <Form.Select
                        value={user.role}
                        onChange={(e) => handleChange("role", e)}
                      >
                        <option value="">Select Role</option>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col xs={12} md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label>Profile picture</Form.Label>
                      <Form.Control
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setUser((prev) => ({
                            ...prev,
                            profilePic: e.target.files[0],
                          }))
                        }
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Button type="submit" className="blogify-primary-button">
                  Register
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
