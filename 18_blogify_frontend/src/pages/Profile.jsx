import React, { useEffect, useState } from "react";
import userAxios from "../api/userAxios";
import blogAxios from "../api/blogAxios";
import { useNavigate } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  Container,
  Image,
  Row,
  Col,
} from "react-bootstrap";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [myBlogs, setMyBlogs] = useState([]);

  const getProfile = async () => {
    try {
      const res = await userAxios.post("/authLogin");

      console.log(res.data);

      setUser(res.data.user);

      //get all blogs

      const blogRes = await blogAxios.get("/getAllBlogs");

      console.log(blogRes.data);

      //filter logged-in user's blogs

      const allBlogs = blogRes.data.blogs;

      console.log("Logged in user:", res.data.user);
      console.log("All blogs:", allBlogs);

      const filteredBlogs = allBlogs.filter(
        (blog) => blog.author?._id === res.data.user._id,
      );

      setMyBlogs(filteredBlogs);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser) {
      setUser(savedUser);
    }

    const token = localStorage.getItem("token");

    if (token) {
      getProfile();
    }
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await blogAxios.delete(`/${id}`);

      console.log(res.data);

      getProfile();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };
  return (
    <Container className="blogify-page blogify-profile-page">
      <section className="blogify-profile-card">
        <div className="blogify-profile-identity">
          {user?.profilePic ? (
            <Image
              src={user.profilePic}
              alt={user.name}
              roundedCircle
              className="blogify-profile-avatar"
            />
          ) : (
            <div
              className="blogify-profile-avatar blogify-avatar-placeholder"
              aria-hidden="true"
            >
              {user?.name?.charAt(0)}
            </div>
          )}
          <div>
            <span className="blogify-eyebrow">Your space</span>
            <h1>My Profile</h1>
            {user && <p className="blogify-profile-name">{user.name}</p>}
          </div>
        </div>
        {user && (
          <div className="blogify-profile-details">
            <div>
              <span className="blogify-detail-label">Email</span>
              <p>{user.email}</p>
            </div>
            <div>
              <span className="blogify-detail-label">Phone</span>
              <p>{user.phone || "Not provided"}</p>
            </div>

            <div>
              <span className="blogify-detail-label">Address</span>
              <p>{user.address || "Not provided"}</p>
            </div>
            <div>
              <span className="blogify-detail-label">Role</span>
              <p>{user.role}</p>
            </div>
            <Button
              onClick={() => navigate("/update-profile")}
              className="blogify-secondary-button"
            >
              Edit Profile
            </Button>
          </div>
        )}
      </section>
      <div className="blogify-section-heading blogify-profile-post-heading">
        <div>
          <span className="blogify-eyebrow">Your writing</span>
          <h2>My Blogs</h2>
        </div>
      </div>
      {myBlogs.length === 0 ? (
        <div className="blogify-empty-state">
          <h3>Your stories will live here</h3>
          <p>You have not added any blogs yet.</p>
        </div>
      ) : (
        <Row className="g-4">
          {myBlogs.map((blog) => (
            <Col key={blog._id} xs={12} md={6} lg={4}>
              <Card className="blogify-post-card h-100">
                {blog.image && (
                  <Card.Img
                    src={blog.image}
                    alt={blog.name}
                    className="blogify-post-image"
                  />
                )}
                <Card.Body className="d-flex flex-column">
                  <Badge className="blogify-category align-self-start">
                    {blog.category}
                  </Badge>
                  <Card.Title as="h3" className="blogify-post-title">
                    {blog.title}
                  </Card.Title>
                  <Card.Text className="blogify-post-description">
                    {blog.description}
                  </Card.Text>
                  <div className="blogify-card-actions mt-auto">
                    <Button
                      onClick={() => navigate(`/update/${blog._id}`)}
                      className="blogify-secondary-button"
                    >
                      Edit
                    </Button>
                    <Button
                      onClick={() => handleDelete(blog._id)}
                      variant="outline-danger"
                    >
                      Delete
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Profile;
