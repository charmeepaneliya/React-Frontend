import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import blogAxios from "../api/blogAxios";
import { Button, Card, Container, Form, Row, Col } from "react-bootstrap";

const UpdateBlog = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const [blogData, setBlogData] = useState({
    title: "",
    description: "",
    category: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);
  const [oldImage, setOldImage] = useState("");

  const getBlogById = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await blogAxios.get(`/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(res.data);
      const blog = res.data.blog;

      setBlogData({
        title: blog.title,
        description: blog.description,
        category: blog.category,
        image: null,
      });

      setOldImage(blog.image);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };
  useEffect(() => {
    getBlogById();
  }, [id]);

  const handleChange = (field, e) => {
    setBlogData((prev) => {
      return {
        ...prev,
        [field]: e.target.value,
      };
    });
  };

  const handleImage = (e) => {
    setBlogData((prev) => {
      return {
        ...prev,
        image: e.target.files[0],
      };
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

      const res = await blogAxios.patch(`/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(res.data);

      alert("Blog Updated successfully!");

      navigate("/");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Failed to update blog");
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
              <span className="blogify-eyebrow">Polish your story</span>
              <h1 className="blogify-form-title">Update blog</h1>
              <p className="blogify-form-intro">Make changes to your post and keep your readers up to date.</p>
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
                  <Form.Label>Old Image</Form.Label>
                  {oldImage && (
                    <img src={oldImage} alt="current blog" className="blogify-current-image" />
                  )}
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Change Image</Form.Label>
                  <Form.Control type="file" accept="image/*" onChange={handleImage} />
                </Form.Group>
                <Button type="submit" disabled={loading} className="blogify-primary-button">
                  {loading ? "Updatting..." : "Update Blog"}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default UpdateBlog;
