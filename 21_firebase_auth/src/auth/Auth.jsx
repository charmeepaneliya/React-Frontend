import React, { useState } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import {auth} from "../config/firebase";

const Auth = () => {
  const [auth, setAuth] = useState({
    email: "",
    password: "",
  });
  const [isLogin, setIsLogin] = useState(true);

  const handleChange = (field, e) => {
    setAuth((prev) => {
      return {
        ...prev,
        [field]: e.target.value,
      };
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      const result = await signInWithEmailAndPassword(
        auth,
        authData.email,
        authdata.password,
      );
      setUser(result.user);
    } else {
      const result = await createUserWithEmailAndPassword(
        auth,
        authData.email,
        authData.password,
      );
      setUser(result.user.email);
    }

    // if (isSignUp) {
    //   console.log("sign up data", data);
    // } else {
    //   console.log("Login data", data);
    // }
  };
  return (
    <>
      <Container className="mt-5">
        <Card className="mx-auto p-4 shadow" style={{ maxWidth: "450px" }}>
          <Card.Body>
            <h1 className="text-center mb-4">
              {isLogin ? "Sign Up" : "Login Page"}
            </h1>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={auth.email}
                  onChange={(e) => handleChange("email", e)}
                  placeholder="Enter email"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  value={auth.password}
                  onChange={(e) => handleChange("password", e)}
                  placeholder="Enter password"
                  required
                />
              </Form.Group>

              <Button type="submit" className="w-100 mb-3">
                {isLogin ? "Sign Up" : "Login"}
              </Button>

              <Button
                type="button"
                variant="outline-success"
                className="w-100 mb-3"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin
                  ? "Already have an account? Login"
                  : "New user? Sign Up"}
              </Button>

              <Button type="button" variant="outline-dark" className="w-100">
                Login with Google
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
};

export default Auth;
