import { Container, Form, Button, Card } from "react-bootstrap";
import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

import { firebaseAuth, googleAuthProvider } from "../config/firebase";

const Auth = () => {
  const [isLogin, setLogin] = useState(true);

  const [auth, SetAuth] = useState({
    email: "",
    password: "",
  });

  const [user, setUser] = useState("");

  const handleChange = (field, e) => {
    SetAuth((prev) => {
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
        firebaseAuth,
        auth.email,
        auth.password,
      );

      console.log(" login result", result);

      setUser(result.user.email);
    } else {
      const result = await createUserWithEmailAndPassword(
        firebaseAuth,
        auth.email,
        auth.password,
      );

      console.log(" sign up result", result);

      setUser(result.user.email);
    }
  };

  const handleGoogleLogin = async () => {
    const result = await signInWithPopup(firebaseAuth, googleAuthProvider);

    console.log(" login result", result);

    setUser(result.user.email);
  };

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Card className="shadow p-4 w-100" style={{ maxWidth: "420px" }}>
        <Card.Body>
          <h2 className="text-center mb-4">{isLogin ? "Login" : "Sign Up"}</h2>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>

              <Form.Control
                type="email"
                value={auth.email}
                onChange={(e) => handleChange("email", e)}
                placeholder="Enter your email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>

              <Form.Control
                type="password"
                value={auth.password}
                onChange={(e) => handleChange("password", e)}
                placeholder="Enter your password"
                required
              />
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100 mb-3">
              {isLogin ? "Login" : "Sign Up"}
            </Button>

            <Button
              onClick={handleGoogleLogin}
              type="button"
              variant="outline-dark"
              className="w-100 mb-3"
            >
              Continue with Google
            </Button>

            <div className="text-center">
              <Button
                type="button"
                variant="link"
                onClick={() => setLogin(!isLogin)}
              >
                {isLogin
                  ? "New user? Sign Up"
                  : "Already have an account? Login"}
              </Button>
            </div>

            <h5 className="text-center mt-3">{user}</h5>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Auth;
