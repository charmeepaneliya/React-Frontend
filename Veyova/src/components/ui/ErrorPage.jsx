
import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Compass, House } from "react-bootstrap-icons";
import "../../style/ErrorPage.css";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <Container
      fluid
      className="error-page min-vh-100 d-flex align-items-center justify-content-center"
    >
      <Row className="justify-content-center w-100">
        <Col xs={11} sm={9} md={7} lg={6}>

          <Card className="error-card text-center border-0 rounded-4">
            <Card.Body className="p-4 p-md-5">

              <Compass size={65} className="error-icon mb-3" />

              <h1 className="error-code fw-bold">
                404
              </h1>

              <Card.Title className="error-title fw-bold mb-3">
                Lost Your Way?
              </Card.Title>

              <Card.Text className="error-description mb-4">
                Looks like this destination doesn't exist.
                Don't worry, every great journey starts
                with finding the right path.
              </Card.Text>

              <Button
                className="error-home-btn rounded-pill px-4 py-2 fw-semibold"
                onClick={() => navigate("/")}
              >
                <House className="me-2" />
                Back to Home
              </Button>

              <p className="error-footer mt-5 mb-0">
                VEYOVA — Explore Beyond Boundaries
              </p>

            </Card.Body>
          </Card>

        </Col>
      </Row>
    </Container>
  );
};

export default ErrorPage;
