import React, { useContext, useEffect, useState } from "react";
import {
  Col,
  Container,
  Row,
  Image,
  Card,
  Button,
  Badge,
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
  const navigate = useNavigate();

  const { id } = useParams();

  const { user: authUser, loading } = useContext(AuthContext);

  const trip = trips.find((t) => t.id === Number(id));

  const [user, setUser] = useState({
    adults: 1,
    children: 0,
    name: authUser?.displayName || "",
    email: authUser?.email || "",
    phone: "",
    request: "",
    travelDate: "",
    totalPersons: 1,
    subtotal: trip?.price || 0,
    tax: (trip?.price || 0) * 0.05,
    totalAmount: (trip?.price || 0) * 1.05,
  });

  useEffect(() => {
    if (!trip || loading) return;

    setUser((prev) => {
      const totalPersons = Number(prev.adults) + Number(prev.children);

      const subtotal = trip.price * totalPersons;
      const tax = subtotal * 0.05;
      const totalAmount = subtotal + tax;

      return {
        ...prev,
        name: authUser?.displayName || "",
        email: authUser?.email || "",
        totalPersons,
        subtotal,
        tax,
        totalAmount,
      };
    });
  }, [user.adults, user.children, authUser, loading, trip?.price]);

  console.log("Booking Auth User:", authUser);

  if (loading) {
    return <Loading />;
  }

  if (!trip) {
    return <h2 className="text-center mt-5">Trip Not Found</h2>;
  }

  const handleChange = (field, e) => {
    setUser((prev) => {
      return {
        ...prev,
        [field]: e.target.value,
      };
    });
  };
  const totalPersons = Number(user.adults) + Number(user.children);

  // const subtotal = trip.price * totalPersons;
  // const tax = subtotal * 0.05;
  // const totalAmount = subtotal + tax;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const bookingDetails = {
        userId: authUser.uid,
        userName: user.name,
        email: user.email,
        phone: user.phone,

        tripId: trip.id,
        tripName: trip.name,
        destination: trip.destination,
        image: trip.image,
        price: trip.price,

        adults: Number(user.adults),
        children: Number(user.children),
        totalPersons: user.totalPersons,

        travelDate: user.travelDate,
        subtotal: user.subtotal,
        tax: user.tax,
        totalAmount: user.totalAmount,
        request: user.request,

        status: "Pending",
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, "bookings"), bookingDetails);

      console.log("Booking Saved Successfully!");
      console.log("Booking ID:", docRef.id);
      console.log("Booking Details:", bookingDetails);

      navigate(`/payment/${trip.id}`);
    } catch (error) {
      console.log("Booking Error:", error.message);
      alert("Booking failed. Please try again.");
    }
  };

  return (
    <>
      {/* <Container className="my-5">
        <Row className="g-4">
          
          <Col lg={7}>
            <Image
              src={trip.image}
              alt={trip.name}
              className="w-100 rounded-4 shadow"
              style={{
                height: "380px",
                objectFit: "cover",
              }}
            />
              <div className='d-flex gap-2 mt-4'>
              <Badge className='badge1'>{trip.duration}</Badge>
              <Badge className='badge2' >{trip.rating}</Badge>
              <Badge className='badge3' >{trip.difficulty}</Badge>
            </div>

            <div className="mt-4">
              <Badge bg="success" className="mb-2">
                Booking Details
              </Badge>

              <h2 className="fw-bold">{trip.name}</h2>

              <p className="text-muted mb-2">
                <i className="bi bi-geo-alt"></i> {trip.destination}
              </p>

              <p>{trip.overview}</p>

              <div className="d-flex gap-4 mb-4">
                <span>
                  {" "}
                  <strong>Duration:</strong> {trip.duration}
                </span>
                <span>
                  {" "}
                  <strong>Price per person:</strong> ₹
                  {trip.price.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            
            <Card className="border-0 shadow-sm rounded-4 p-4">
              <h4 className="fw-bold mb-4">Add Persons</h4>

              
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h6 className="fw-bold mb-1">Adults</h6>
                  <small className="text-muted">Age 12+</small>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <Button
                    variant="outline-success"
                    size="sm"
                    disabled={adults <= 1}
                    onClick={() => setAdults(adults - 1)}
                  >
                    -
                  </Button>

                  <strong>{adults}</strong>

                  <Button
                    variant="outline-success"
                    size="sm"
                    onClick={() => setAdults(adults + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>

              
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="fw-bold mb-1">Children</h6>
                  <small className="text-muted">Age 2–11</small>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <Button
                    variant="outline-success"
                    size="sm"
                    disabled={children <= 0}
                    onClick={() => setChildren(children - 1)}
                  >
                    -
                  </Button>

                  <strong>{children}</strong>

                  <Button
                    variant="outline-success"
                    size="sm"
                    onClick={() => setChildren(children + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>
            </Card>
          </Col>

          
          <Col lg={5}>
            <Card
              className="border-0 shadow rounded-4 p-3 sticky-top"
              style={{ top: "90px" }}
            >
              <h4 className="fw-bold mb-1 text-center">Booking Summary</h4>

              <small
                className="  text-center"
                style={{ color: "var(--sunset-amber)" }}
              >
                Review your trip details
              </small>

              <hr className="my-3" />

              
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Travel Date</Form.Label>

                <Form.Control
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                />
              </Form.Group>

              <hr className="my-2" />

              
              <div className="d-flex justify-content-between mb-2">
                <span>Adults</span>
                <strong>{adults}</strong>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Children</span>
                <strong>{children}</strong>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Total Persons</span>
                <strong>{totalPersons}</strong>
              </div>

              <hr className="my-2" />

              
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Tax (5%)</span>
                <span>₹{tax.toLocaleString("en-IN")}</span>
              </div>

              <hr className="my-2" />

              <div className="d-flex justify-content-between align-items-center">
                <h5 className="fw-bold mb-0">Total Amount</h5>

                <h4 className="fw-bold  mb-0" style={{ color: "var(--sage)" }}>
                  ₹{totalAmount.toLocaleString("en-IN")}
                </h4>
              </div>

              <Button
                variant="success"
                className="w-100 mt-3 py-2 fw-semibold"
                disabled={!travelDate}
                onClick={() => {
                  saveBooking({
                    tripId: trip.id,
                    tripName: trip.name,
                    destination: trip.destination,
                    image: trip.image,
                    price: trip.price,
                    adults,
                    children,
                    totalPersons,
                    travelDate,
                    subtotal,
                    tax,
                    totalAmount,
                  });
                  navigate(`/payment/${trip.id}`);
                }}
              >
                Proceed to Payment
              </Button>

              <small className="text-center text-muted mt-2">
                Secure your trip with VEYOVA
              </small>
            </Card>
          </Col>
        </Row>
      </Container> */}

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
                  className="trip-booking-card"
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
                          disabled={user.adults <= 1}
                          onClick={() =>
                            setUser((prev) => ({
                              ...prev,
                              adults: prev.adults - 1,
                            }))
                          }
                        >
                          −
                        </Button>

                        <strong>{user.adults}</strong>

                        <Button
                          className="counter-btn plus-btn"
                          onClick={() =>
                            setUser((prev) => ({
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
                          disabled={user.children <= 0}
                          onClick={() =>
                            setUser((prev) => ({
                              ...prev,
                              children: prev.children - 1,
                            }))
                          }
                        >
                          −
                        </Button>

                        <strong>{user.children}</strong>

                        <Button
                          className="counter-btn plus-btn"
                          onClick={() =>
                            setUser((prev) => ({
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
                    value={user.travelDate}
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
                          value={user.name}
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
                          value={user.email}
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
                          value={user.phone}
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
                          value={user.request}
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
                        {user.adults} Adult {user.adults > 1 ? "s" : ""}
                      </span>

                      <strong style={{ color: "var(--deep-ocean)" }}>
                        ₹{trip.price * user.adults}
                      </strong>
                    </div>

                    {user.children > 0 && (
                      <div className="summary-row">
                        <span style={{ color: "var(--deep-ocean)" }}>
                          <i className="bi bi-people-fill"></i>
                          {user.children} Children
                        </span>

                        <strong style={{ color: "var(--deep-ocean)" }}>
                          ₹{trip.price * user.children}
                        </strong>
                      </div>
                    )}

                    <div className="summary-row">
                      <span style={{ color: "var(--deep-ocean)" }}>
                        Taxes & Fees (5%)
                        <i className="bi bi-info-circle ms-2"></i>
                      </span>

                      <strong style={{ color: "var(--deep-ocean)" }}>
                        ₹{user.tax}
                      </strong>
                    </div>

                    <hr />

                    {/* TOTAL */}
                    <div className="summary-total">
                      <h4 style={{ color: "var(--deep-ocean)" }}>
                        Total Amount
                      </h4>

                      <h3>₹{user.totalAmount}</h3>
                    </div>

                    {/* PAYMENT BUTTON */}
                    <Button
                      className="payment-btn w-100"
                      type="submit"
                      disabled={!user.travelDate}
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
