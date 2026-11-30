import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import userAxios from '../api/userAxios';
import { Button, Card, Container, Form, Row, Col } from 'react-bootstrap';

const UpdateProfile = () => {
    const navigate = useNavigate();
    const [user,setUser] = useState({
        name:"",
        phone:"",
        address:"",
    });

    const [profilePic,setProfilePic] = useState(null);

    const getProfile = async () => {
        try {
            const res = await userAxios.post("/authLogin");

            setUser({
                name: res.data.user.name || "",
                phone: res.data.user.phone || "",
                address: res.data.user.address || "",
            });
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setUser({
            ...user,
            [name]: value,
        });
    };

     const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();

            formData.append("name", user.name);
            formData.append("phone", user.phone);
            formData.append("address", user.address);

            if (profilePic) {
                formData.append("profilePic", profilePic);
            }

            const res = await userAxios.patch(
                "/update",
                formData
            );

            console.log(res.data);

            alert("Profile updated successfully!");

            navigate("/profile");

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };
  return (
    <Container className="blogify-page blogify-form-page">
      <Row className="justify-content-center">
        <Col xs={12} lg={8} xl={7}>
          <Card className="blogify-form-card">
            <Card.Body>
              <span className="blogify-eyebrow">Keep your details current</span>
              <h1 className="blogify-form-title">Update profile</h1>
              <p className="blogify-form-intro">A few details help your readers get to know you.</p>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" name="name" value={user.name} onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control type="text" name="phone" value={user.phone} onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Address</Form.Label>
                  <Form.Control type="text" name="address" value={user.address} onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Profile Picture</Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={(e) => setProfilePic(e.target.files[0])}
                  />
                </Form.Group>
                <Button type="submit" className="blogify-primary-button">Update Profile</Button>
                <Button
                  type="button"
                  className="blogify-cancel-button ms-2"
                  onClick={() => navigate("/profile")}
                >
                  Cancel
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default UpdateProfile
