import { useContext, useEffect, useState } from "react";
import {
  Col,
  Container,
  Row,
  Image,
  Card,
  Button,
  Form,
  FloatingLabel,
} from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { trips } from "../../data/trip";

import { AuthContext } from "../../context/AuthContext";
import "../../style/booking.css";
import Loading from "../ui/Loading";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../config/firebase";

const Booking = () => {
  const { user, loading } = useContext(AuthContext);

  console.log("user id", user?.uid);

  const { id } = useParams();

  const trip = trips.find((t) => t.id === Number(id));

  const [booking, setBooking] = useState({
    userId: user?.uid || "",
    tripId: trip?.id || "",
    adults: 1,
    children: 0,
    name: user?.displayName || "",
    email: user?.email || "",
    phone: "",
    request: "",
    travelDate: "",
    totalPersons: 1,
    subtotal: trip?.price || 0,
    tax: (trip?.price || 0) * 0.05,
    totalAmount: (trip?.price || 0) * 1.05,
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (!trip) {
      return;
    }

    setBooking((prev) => {
      const totalPersons = Number(prev.adults) + Number(prev.children);

      const subtotal = trip.price * totalPersons;
      const tax = subtotal * 0.05;
      const totalAmount = subtotal + tax;

      return {
        ...prev,
        name: user?.displayName || "",
        email: user?.email || "",
        totalPersons,
        subtotal,
        tax,
        totalAmount,
      };
    });
  }, [booking.adults, booking.children, user, trip]);

  console.log("Booking Auth User:", user);

  const handleChange = (field, e) => {
    setBooking((prev) => {
      return {
        ...prev,
        [field]: e.target.value,
      };
    });
  };
 

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first");
      navigate("/auth");
      return;
    }

    try {
      const bookingDetails = {
        ...booking,
        tripId: trip.id,
        tripName: trip.name,
        destination: trip.destination,
        image: trip.image,
        price: trip.price,
        adults: Number(booking.adults),
        children: Number(booking.children),
        status: "pending",
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, "bookings"), bookingDetails);

      console.log("Booking Saved Successfully!");
      console.log("Booking ID:", docRef.id);
      console.log("Booking Details:", bookingDetails);

      navigate(`/payment/${trip.id}`, {
        state: {
          bookingSummary: {
            adults: Number(booking.adults),
            children: Number(booking.children),
            travelDate: booking.travelDate,
            subtotal: booking.subtotal,
            tax: booking.tax,
            totalAmount: booking.totalAmount,
          },
        },
      });
    } catch (error) {
      console.log("Booking Error:", error.message);
      alert("Booking failed. Please try again.");
    }

   
  };

   if (loading) {
      return <Loading />;
    }

    if (!trip) {
      return <h2 className="text-center mt-5">Trip Not Found</h2>;
    }

  return (
    <>
      <div className="booking-page">
        <Container className="booking-container">
          {/* BREADCRUMB */}
          <div className="booking-breadcrumb">
            <span className="active">{trip.name}</span>
          </div>

          {/* PAGE TITLE */}
          <h1 className="booking-page-title">Complete your booking</h1>

          {/* BOOKING STEPS */}
          <div className="booking-steps">
            <div className="booking-step active">
              <span>1</span>
              <strong>Trip details</strong>
            </div>

            <div className="step-line"></div>

            <div className="booking-step">
              <span>2</span>
              <strong>Traveller details</strong>
            </div>

            <div className="step-line"></div>

            <div className="booking-step">
              <span>3</span>
              <strong>Payment</strong>
            </div>
          </div>
          <Form onSubmit={handleSubmit}>
            <Row className="g-4">
              {/* LEFT SIDE */}
              <Col lg={8}>
                {/* TRIP DETAILS CARD */}
                <Card
                  className="booking-trip-card"
                  style={{ backgroundColor: "#fdfbf9" }}
                >
                  <div className="trip-image-wrapper">
                    <Image
                      src={trip.image}
                      alt={trip.name}
                      className="trip-booking-image"
                    />

                    <div className="trip-rating">
                      <i className="bi bi-star-fill"></i>
                      {trip.rating}
                      <span>(120+ reviews)</span>
                    </div>
                  </div>

                  <Card.Body className="trip-info-body">
                    <h2>{trip.name}</h2>

                    <div className="trip-meta">
                      <span style={{ color: "var(--deep-ocean)" }}>
                        <i className="bi bi-geo-alt-fill"></i>
                        {trip.destination}
                      </span>

                      <span style={{ color: "var(--deep-ocean)" }}>
                        <i className="bi bi-calendar3"></i>
                        {trip.duration}
                      </span>
                    </div>

                    <p
                      className="trip-overview"
                      style={{ color: "var(--deep-ocean)" }}
                    >
                      {trip.overview}
                    </p>
                  </Card.Body>
                </Card>

                {/* TRAVELLERS CARD */}
                <Card
                  className="travellers-card"
                  style={{ backgroundColor: "#fdfbf9" }}
                >
                  <div className="section-card-header">
                    <i className="bi bi-people-fill"></i>
                    <h4>Travellers</h4>
                  </div>

                  <Card.Body>
                    {/* ADULTS */}
                    <div className="traveller-row">
                      <div className="traveller-info">
                        <i className="bi bi-person-fill"></i>

                        <div>
                          <h6 style={{ color: "var(--deep-ocean)" }}>Adults</h6>
                          <small>Age 13+</small>
                        </div>
                      </div>

                      <div
                        className="counter-box"
                        style={{ color: "var(--deep-ocean)" }}
                      >
                        <Button
                          className="counter-btn"
                          disabled={booking.adults <= 1}
                          onClick={() =>
                            setBooking((prev) => ({
                              ...prev,
                              adults: prev.adults - 1,
                            }))
                          }
                        >
                          −
                        </Button>

                        <strong>{booking.adults}</strong>

                        <Button
                          className="counter-btn plus-btn"
                          onClick={() =>
                            setBooking((prev) => ({
                              ...prev,
                              adults: prev.adults + 1,
                            }))
                          }
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    {/* CHILDREN */}
                    <div className="traveller-row">
                      <div className="traveller-info">
                        <i className="bi bi-person-arms-up"></i>

                        <div>
                          <h6 style={{ color: "var(--deep-ocean)" }}>
                            Children
                          </h6>
                          <small>Age 2–12</small>
                        </div>
                      </div>

                      <div
                        className="counter-box"
                        style={{ color: "var(--deep-ocean)" }}
                      >
                        <Button
                          className="counter-btn"
                          disabled={booking.children <= 0}
                          onClick={() =>
                            setBooking((prev) => ({
                              ...prev,
                              children: prev.children - 1,
                            }))
                          }
                        >
                          −
                        </Button>

                        <strong>{booking.children}</strong>

                        <Button
                          className="counter-btn plus-btn"
                          onClick={() =>
                            setBooking((prev) => ({
                              ...prev,
                              children: prev.children + 1,
                            }))
                          }
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    <div
                      className="traveller-note"
                      style={{ color: "var(--deep-ocean)" }}
                    >
                      <i className="bi bi-info-circle-fill"></i>
                      Children's ages may be requested on the next step.
                    </div>
                  </Card.Body>
                </Card>

                {/* TRAVEL DATE */}
                <Card
                  className="travel-date-card"
                  style={{ backgroundColor: "#fdfbf9" }}
                >
                  <div className="date-heading">
                    <i
                      className="bi bi-calendar-event"
                      style={{ color: "var(--deep-ocean)" }}
                    ></i>

                    <h5 style={{ color: "var(--deep-ocean)" }}>Travel Date</h5>
                  </div>

                  <Form.Control
                    type="date"
                    className="travel-date-input"
                    min={new Date().toISOString().split("T")[0]}
                    value={booking.travelDate}
                    onChange={(e) => handleChange("travelDate", e)}
                  />
                </Card>

                {/* CONTACT DETAILS */}
                <div className="contact-section">
                  <h4>
                    <i className="bi bi-person-fill"></i>
                    Traveller Contact Details
                  </h4>

                  <Row className="g-2">
                    <Col md={4}>
                      <Form.Group className="contact-field">
                        <Form.Label>Full Name *</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter your full name"
                          value={booking.name}
                          onChange={(e) => handleChange("name", e)}
                        />
                      </Form.Group>
                    </Col>

                    <Col md={4}>
                      <Form.Group className="contact-field">
                        <Form.Label>Email Address *</Form.Label>
                        <Form.Control
                          type="email"
                          placeholder="you@example.com"
                          value={booking.email}
                          onChange={(e) => handleChange("email", e)}
                        />
                      </Form.Group>
                    </Col>

                    <Col md={4}>
                      <Form.Group className="contact-field">
                        <Form.Label>Phone Number *</Form.Label>
                        <Form.Control
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={booking.phone}
                          onChange={(e) => handleChange("phone", e)}
                        />
                      </Form.Group>
                    </Col>

                    <Col className="mt-2">
                      <FloatingLabel
                        controlId="floatingTextarea2"
                        label="Any Request"
                      >
                        <Form.Control
                          as="textarea"
                          placeholder="Leave a comment here"
                          style={{ height: "100px" }}
                          value={booking.request}
                          onChange={(e) => handleChange("request", e)}
                        />
                      </FloatingLabel>
                    </Col>
                  </Row>
                </div>
              </Col>

              {/* RIGHT SIDE - BOOKING SUMMARY */}
              <Col lg={4} className="booking-summary-column">
                <Card
                  className="booking-summary-card"
                  style={{ backgroundColor: "#fdfbf9" }}
                >
                  <div className="summary-header">
                    <h3 style={{ color: "#fdfbf9" }} className="text-center">
                      Booking Summary
                    </h3>
                  </div>

                  <Card.Body>
                    {/* TRIP MINI DETAILS */}
                    <div className="summary-trip">
                      <Image src={trip.image} alt={trip.name} />

                      <div>
                        <h5 style={{ color: "var(--deep-ocean)" }}>
                          {trip.name}
                        </h5>

                        <p style={{ color: "var(--deep-ocean)" }}>
                          <i className="bi bi-geo-alt-fill"></i>
                          {trip.destination}
                        </p>

                        <p style={{ color: "var(--deep-ocean)" }}>
                          <i className="bi bi-calendar3"></i>
                          {trip.duration}
                        </p>
                      </div>
                    </div>

                    <hr />

                    {/* PERSONS */}
                    <div className="summary-row">
                      <span style={{ color: "var(--deep-ocean)" }}>
                        <i className="bi bi-person-fill"></i>
                        {booking.adults} Adult {booking.adults > 1 ? "s" : ""}
                      </span>

                      <strong style={{ color: "var(--deep-ocean)" }}>
                        ₹{trip.price * booking.adults}
                      </strong>
                    </div>

                    {booking.children > 0 && (
                      <div className="summary-row">
                        <span style={{ color: "var(--deep-ocean)" }}>
                          <i className="bi bi-people-fill"></i>
                          {booking.children} Children
                        </span>

                        <strong style={{ color: "var(--deep-ocean)" }}>
                          ₹{trip.price * booking.children}
                        </strong>
                      </div>
                    )}

                    <div className="summary-row">
                      <span style={{ color: "var(--deep-ocean)" }}>
                        Taxes & Fees (5%)
                        <i className="bi bi-info-circle ms-2"></i>
                      </span>

                      <strong style={{ color: "var(--deep-ocean)" }}>
                        ₹{booking.tax}
                      </strong>
                    </div>

                    <hr />

                    {/* TOTAL */}
                    <div className="summary-total">
                      <h4 style={{ color: "var(--deep-ocean)" }}>
                        Total Amount
                      </h4>

                      <h3>₹{booking.totalAmount}</h3>
                    </div>

                    {/* PAYMENT BUTTON */}
                    <Button
                      className="payment-btn w-100"
                      type="submit"
                      disabled={!booking.travelDate}
                    >
                      Continue to Payment
                      <i className="bi bi-arrow-right"></i>
                    </Button>

                    <div className="secure-checkout">
                      <i className="bi bi-lock-fill"></i>
                      Secure & Encrypted Checkout
                    </div>
                  </Card.Body>
                </Card>

                {/* HELP */}
                <div className="booking-help">
                  <i className="bi bi-headset"></i>
                  Need Help? <a href="mailto:support@veyova.com">Contact Us</a>
                </div>
              </Col>
            </Row>
          </Form>
          <Row className="mt-5">
            <Col>
              <Button
                className="mt-3 mb-5 back-button"
                variant="outline-secondary"
                onClick={() => navigate(-1)}
              >
                Back to trip details
              </Button>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Booking;
