import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import blogAxios from "../api/blogAxios";
import { Button, Card, Container, Form, Row, Col } from "react-bootstrap";

const AddBlog = () => {
  const navigate = useNavigate();

  const [blogData, setBlogdata] = useState({
    title: "",
    description: "",
    category: "",
    image: null,
  });
  const [loading, setLoading] = useState(false);
  //handle input cahnge
  const handleChange = (field, e) => {
    setBlogdata((prev) => {
      return {
        ...prev,
        [field]: e.target.value,
      };
    });
  };

  const handleImage = (e) => {
    setBlogdata({
      ...blogData,
      image: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();

  formData.append("title", blogData.title);
  formData.append("description", blogData.description);
  formData.append("category", blogData.category);

  if (blogData.image) {
    formData.append("image", blogData.image);
  }

  try {
    setLoading(true);

    const token = localStorage.getItem("token");

    console.log("Token:", token);

  console.log("Blog Data:", {
    title: blogData.title,
    description: blogData.description,
    category: blogData.category,
    image: blogData.image,
  });

    const response = await blogAxios.post("/blogAdd", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(response.data);

    alert("Blog added successfully!");

    navigate("/");
  } catch (error) {
    // console.log(error.response?.data || error.message);
    // alert("Failed to add blog");
     console.log("Error status:", error.response?.status);
  console.log("Error data:", error.response?.data);
  console.log("Error message:", error.message);

  alert("Failed to add blog");
  } finally {
    setLoading(false);
  }
};
  return (
    <Container className="blogify-page blogify-form-page">
      <Row className="justify-content-center">
        <Col xs={12} lg={8} xl={7}>
          <Card className="blogify-form-card">
            <Card.Body>
              <span className="blogify-eyebrow">Make it yours</span>
              <h1 className="blogify-form-title">Add a new story</h1>
              <p className="blogify-form-intro">Share something meaningful with the Blogify community.</p>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label>Title</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    value={blogData.title}
                    onChange={(e) => handleChange("title", e)}
                  />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={6}
                    name="description"
                    value={blogData.description}
                    onChange={(e) => handleChange("description", e)}
                  />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Category</Form.Label>
                  <Form.Control
                    name="category"
                    value={blogData.category}
                    onChange={(e) => handleChange("category", e)}
                  />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Image</Form.Label>
                  <Form.Control
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleImage}
                  />
                </Form.Group>
                <Button type="submit" disabled={loading} className="blogify-primary-button">
                  {loading ? "Adding..." : "Add Blog"}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AddBlog;
