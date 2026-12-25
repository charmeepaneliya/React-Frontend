import {
  Col,
  Container,
  Row,
  Card,
  Form,
  Button,
  FloatingLabel,
} from "react-bootstrap";
import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

import { firebaseAuth, googleAuthProvider } from "../../config/firebase";
import { useNavigate } from "react-router-dom";
import "../../style/login.css";

const Login = () => {
  const navigate = useNavigate();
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
    try {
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

        await updateProfile(userCredential.user, {
          displayName: name,
        });

        console.log(" sign up result", result);

        setUser(result.user.email);
      }

      navigate("/trips");
    } catch (error) {
      console.log("Authentication error", error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(firebaseAuth, googleAuthProvider);

      console.log(" login result", result);

      setUser(result.user.email);

      navigate("/trips");
    } catch (error) {
      console.log("Google login error", error.message);
    }
  };
  return (
    <>
      <Container className="login-page d-flex justify-content-center align-items-center">
        <Row>
          <Col>
            <Card
              className="login-card shadow p-4 w-100 rounded-5"
              style={{ maxWidth: "420px" }}
            >
              <Card.Body>
                <span className="login-eyebrow">Your next chapter starts here</span>
                <h2
                  className="text-center mb-4"
                  style={{ color: "var(--sunset-amber)" }}
                >
                  {isLogin ? "Login" : "Sign Up"}
                </h2>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <FloatingLabel
                      controlId="floatingInput"
                      label="Email address"
                      className="mb-3"
                    >
                      <Form.Control
                        type="email"
                        placeholder="name@example.com"
                        value={auth.email}
                        onChange={(e) => handleChange("email", e)}
                        required
                      />
                    </FloatingLabel>
                    <FloatingLabel
                      controlId="floatingPassword"
                      label="Password"
                    >
                      <Form.Control
                        type="password"
                        placeholder="Password"
                        value={auth.password}
                        onChange={(e) => handleChange("password", e)}
                        required
                      />
                    </FloatingLabel>
                  </Form.Group>

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-100 mb-3"
                  >
                    {isLogin ? "Login" : "Sign Up"}
                  </Button>

                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setLogin(!isLogin)}
                  >
                    {isLogin
                      ? "New user? Sign Up"
                      : "Already have an account? Login"}
                  </Button>

                  <Button
                    onClick={handleGoogleLogin}
                    type="button"
                    variant="outline-dark"
                    className="google-login-btn w-100 mb-3"
                    style={{
                      borderColor: "var(--warm-ivory)",
                      color: "var(--warm-ivory)",
                    }}
                  >
                    Continue with Google
                  </Button>

                  <h5 className="text-center mt-3">{user}</h5>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Login;
