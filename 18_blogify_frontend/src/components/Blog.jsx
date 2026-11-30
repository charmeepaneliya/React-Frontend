import React, { useEffect, useState } from "react";
import blogAxios from "../api/blogAxios";
import { useNavigate } from "react-router-dom";
import { Badge, Button, Card, Container, Row, Col } from "react-bootstrap";

const Blog = () => {

  const navigate = useNavigate();

    const [blogs,setBlogs] = useState([]);


    const getAllBlogs = async()=>{
    try {
        const res = await blogAxios.get("/getAllBlogs");

      console.log(res.data);
      setBlogs(res.data.blogs);
    } catch (error) {
        console.log(error);
    }
    
    }

     useEffect(() => {
    getAllBlogs();
  }, []);

  const handleDelete = async (id) =>{
    try {
      const res = await blogAxios.delete(`/${id}`);

      console.log(res.data);

      getAllBlogs();
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <Container className="blogify-page blogify-blog-list">
      <div className="blogify-section-heading">
        <div>
          <span className="blogify-eyebrow">The Blogify journal</span>
          <h1>Stories for curious minds.</h1>
          <p>Explore ideas, experiences, and fresh perspectives from our community.</p>
        </div>
      </div>
      <Row className="g-4">
        {blogs.map((blog) => (
          <Col key={blog._id} xs={12} md={6} lg={4}>
            <Card className="blogify-post-card h-100">
              {blog.image && (
                <Card.Img variant="top" src={blog.image} alt={blog.title} className="blogify-post-image" />
              )}
              <Card.Body className="d-flex flex-column">
                <Badge className="blogify-category align-self-start">{blog.category}</Badge>
                <Card.Title as="h2" className="blogify-post-title">{blog.title}</Card.Title>
                <Card.Text className="blogify-post-description">{blog.description}</Card.Text>
                <div className="blogify-card-actions mt-auto">
                  <Button onClick={()=>navigate(`/update/${blog._id}`)} className="blogify-secondary-button">
                    Edit
                  </Button>
                  <Button onClick={()=>handleDelete(blog._id)} variant="outline-danger">
                    Delete
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {blogs.length === 0 && (
        <div className="blogify-empty-state">
          <h2>No stories just yet</h2>
          <p>Check back soon for something new to read.</p>
        </div>
      )}
    </Container>
  );
};

export default Blog;
