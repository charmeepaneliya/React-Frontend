import React,{useState} from 'react';
import { useNavigate,Link } from 'react-router-dom';
import userAxios from '../api/userAxios';
import { Button, Card, Container, Form, Row, Col } from 'react-bootstrap';


const Login = () => {
  const navigate = useNavigate();

  const [userData,setUserData] = useState({
    email:"",
    password:"",
  })

  const handleChange  =(e)=>{
    setUserData({
      ...userData,
      [e.target.name]:e.target.value,
    });
  };

  const handleSubmit = async(e)=>{
    e.preventDefault();

    try{
      const res = await userAxios.post("/login",userData);
      // console.log("Login Successfull");
      console.log("Login response:",res.data);

      //Store token in LocalStorage

      localStorage.setItem("token",res.data.token);

        // Store user details in LocalStorage
        localStorage.setItem("user",JSON.stringify(res.data.user))

      navigate("/")
    }catch(error){
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Login Failed");
    }
  }
  return (
    <Container className="blogify-auth-page">
      <Row className="justify-content-center">
        <Col xs={12} sm={10} md={7} lg={5}>
          <Card className="blogify-auth-card">
            <Card.Body>
              <span className="blogify-eyebrow">Welcome back</span>
              <h1>Sign in to Blogify</h1>
              <p className="blogify-form-intro">Pick up where you left off and find your next favorite read.</p>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" name="email" placeholder="Enter Email" value={userData.email} onChange={handleChange} required/>
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" name="password" placeholder="Enter Password" value={userData.password} onChange={handleChange} required/>
                </Form.Group>
                <Button type="submit" className="blogify-primary-button w-100">Login</Button>
              </Form>
              <p className="blogify-auth-switch">Don't have an account? <Link to="/register">Register</Link></p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Login
