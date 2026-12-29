import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext.jsx";
import { useNavigate, useParams } from "react-router-dom";
import {
  AirplaneFill,
  GeoAltFill,
  CompassFill,
  CircleFill,
} from "react-bootstrap-icons";
import { trips } from "../../data/trip.js";

import {
  Card,
  Col,
  Container,
  Row,
  Image,
  Badge,
  ListGroup,
  Accordion,
  Button,
  AccordionButton,
} from "react-bootstrap";
import "../../style/tripDetails.css";

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [shareMessage, setShareMessage] = useState("");

  const { user, loading } = useContext(AuthContext);

  const trip = trips.find((t) => t.id === Number(id));

  if (!trip) {
    return <h2 className="text-center mt-5">Trip Not Found</h2>;
  }

  const handleBooking = () => {
    if (loading) return;
    if (!user) {
      navigate("/auth");
      return;
    }
    // console.log("user can book trip");
    navigate(`/booking/${id}`);
  };

  const handleInquiry = () => {
    if (loading) return;
    if (!user) {
      navigate("/auth");
      return;
    }
    // console.log("user can send inquiry");
    navigate(`/inquiry/${id}`);
  };

  const handleShareTrip = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: trip.name,
          text: `Explore ${trip.destination} with Veyova.`,
          url: window.location.href,
        });
        setShareMessage("Trip shared.");
        return;
      }

      await navigator.clipboard.writeText(window.location.href);
      setShareMessage("Trip link copied.");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setShareMessage("Unable to share this trip. Please try again.");
    }
  };

  return (
    <>
      <Container className="trip-details-page">
        <Row className="mt-4 trip-hero-row">
          <Col>
            <Card className="trip-hero-frame">
              {/* <div className="trip-route-decoration">
                <CircleFill className="route-start" />

                <div className="route-path"></div>

                <AirplaneFill className="route-plane" />

                <GeoAltFill className="route-end" />

                <CompassFill className="route-compass" />
              </div> */}
              
              <Image
                src={trip.image}
                alt={`${trip.name} in ${trip.destination}`}
                className="rounded-4 trip-hero-image"
              ></Image>
            </Card>
          </Col>
        </Row>

        <Row className="g-4 trip-details-layout">
          <Col lg={8} className="trip-details-content">
            <div className="trip-details-heading">
              <div>
                <p className="trip-eyebrow">A Veyova journey</p>
                <h1>{trip.name}</h1>
                <h5 className="trip-destination">{trip.destination}</h5>
              </div>
              <div className="trip-heading-actions">
                <Button
                  type="button"
                  className="trip-share-button"
                  onClick={handleShareTrip}
                >
                  <i className="bi bi-share me-2" aria-hidden="true"></i>
                  Share trip
                </Button>
                <Button href="#trip-itinerary" className="trip-itinerary-link">
                  View itinerary
                  <i className="bi bi-arrow-down ms-2" aria-hidden="true"></i>
                </Button>
              </div>
            </div>
            <span
              className="trip-share-message"
              role="status"
              aria-live="polite"
            >
              {shareMessage}
            </span>

            <div className="d-flex flex-wrap gap-2 trip-badges">
              <Badge className="badge1">{trip.duration}</Badge>
              <Badge
                className="badge2"
                aria-label={`Rating ${trip.rating} out of 5`}
              >
                <i className="bi bi-star-fill me-2" aria-hidden="true"></i>
                {trip.rating}
              </Badge>
              <Badge className="badge3">{trip.difficulty}</Badge>
            </div>

            <Card className="trip-section-card trip-overview-card">
              <h5 className="trip-section-title">Overview</h5>
              <h6 className="trip-copy">{trip.overview}</h6>
            </Card>

            <Card className="trip-section-card">
              <h5 className="trip-section-title">Highlights</h5>

              <ListGroup
                variant="flush"
                className="trip-list trip-highlights-list"
              >
                {trip.highlights.map((t) => {
                  return (
                    <ListGroup.Item key={t} className="trip-list-item">
                      {t}
                    </ListGroup.Item>
                  );
                })}
              </ListGroup>
            </Card>

            <Card
              id="trip-itinerary"
              className="trip-section-card trip-itinerary-card"
            >
              <h5 className="trip-section-title">Your itinerary</h5>
              <p className="trip-section-intro">
                A day-by-day look at your journey.
              </p>

              <Accordion className="trip-itinerary-accordion">
                {trip.itinerary.map((t, index) => {
                  return (
                    <Accordion.Item
                      className="trip-itinerary-item"
                      eventKey={index}
                      key={index}
                    >
                      <AccordionButton className="trip-itinerary-button">
                        <span className="trip-day-label">Day {index + 1}</span>
                        <span>{t.title}</span>
                      </AccordionButton>
                      <Accordion.Body className="trip-itinerary-body">
                        {t.description}
                      </Accordion.Body>
                    </Accordion.Item>
                  );
                })}
              </Accordion>
            </Card>

            <Row className="g-3 trip-inclusions-row">
              <Col lg={6}>
                <Card className="trip-section-card trip-inclusions-card">
                  <h6 className="trip-section-title">Included</h6>
                  <ListGroup variant="flush" className="trip-list">
                    {trip.inclusions.map((t) => {
                      return (
                        <ListGroup.Item key={t} className="trip-list-item">
                          <i
                            className="bi bi-check-circle me-2"
                            aria-hidden="true"
                          ></i>
                          {t}
                        </ListGroup.Item>
                      );
                    })}
                  </ListGroup>
                </Card>
              </Col>
              <Col lg={6}>
                <Card className="trip-section-card trip-inclusions-card">
                  <h6 className="trip-section-title">Not included</h6>
                  <ListGroup variant="flush" className="trip-list">
                    {trip.exclusions.map((t) => {
                      return (
                        <ListGroup.Item key={t} className="trip-list-item">
                          <i
                            className="bi bi-dash-circle me-2"
                            aria-hidden="true"
                          ></i>
                          {t}
                        </ListGroup.Item>
                      );
                    })}
                  </ListGroup>
                </Card>
              </Col>
            </Row>

            <Card className="trip-section-card trip-best-time-card mt-5">
              <h5 className="trip-section-title">Best time to visit</h5>
              <h6 className="trip-copy">{trip.bestTimeToVisit}</h6>
            </Card>

            <Button
              className="mt-3 mb-5 back-button"
              variant="outline-secondary"
              onClick={() => navigate(-1)}
            >
              Back to trips
            </Button>
          </Col>

          <Col lg={4} className="trip-booking-column">
            <Card className="trip-booking-card">
              <p className="trip-price-label">Price per person</p>
              <h3 className="trip-price">
                ₹ {trip.price.toLocaleString("en-IN")}{" "}
              </h3>

              <h5 className="trip-booking-duration">
                <span>Duration</span>
                {trip.duration}
              </h5>

              <div className="d-grid gap-2 trip-booking-actions">
                <Button
                  onClick={handleBooking}
                  type="button"
                  className="booknow"
                  variant="outline-success"
                >
                  Book now
                </Button>
                <Button
                  onClick={handleInquiry}
                  type="button"
                  className="inquirynow"
                  variant="outline-secondary"
                >
                  Inquiry now{" "}
                </Button>
              </div>
              <p className="trip-booking-note">
                <i className="bi bi-shield-check me-2" aria-hidden="true"></i>
                Plan with confidence. Our team is here to help.
              </p>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default TripDetails;
