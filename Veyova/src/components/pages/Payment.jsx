import { useState } from "react";
import { Button, Card, Col, Container, Image, Row } from "react-bootstrap";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { trips } from "../../data/trip";
import "../../style/payment.css";

const paymentMethods = [
  {
    id: "upi",
    name: "UPI",
    description: "Google Pay, PhonePe, Paytm and more",
    icon: "bi-phone",
  },
  {
    id: "card",
    name: "Credit / Debit Card",
    description: "Visa, Mastercard and RuPay",
    icon: "bi-credit-card",
  },
  {
    id: "netbanking",
    name: "Net Banking",
    description: "Pay through your bank",
    icon: "bi-bank",
  },
];

const formatCurrency = (amount) => `₹${amount.toLocaleString("en-IN")}`;

const Payment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedMethod, setSelectedMethod] = useState("upi");

  const trip = trips.find((item) => item.id === Number(id));

  if (!trip) {
    return (
      <Container className="payment-page">
        <h2 className="payment-not-found">Trip not found</h2>
      </Container>
    );
  }

  const bookingSummary = location.state?.bookingSummary;
  const adults = Number(bookingSummary?.adults ?? 1);
  const children = Number(bookingSummary?.children ?? 0);
  const travellerCount = adults + children;
  const subtotal = Number(
    bookingSummary?.subtotal ?? trip.price * travellerCount,
  );
  const tax = Number(bookingSummary?.tax ?? subtotal * 0.05);
  const totalAmount = Number(bookingSummary?.totalAmount ?? subtotal + tax);

  return (
    <main className="payment-page">
      <Container className="payment-container">
        <div className="payment-heading">
          <span className="payment-kicker">SECURE CHECKOUT</span>
          <h1>Review your trip</h1>
          <p>Choose a payment method and review your booking summary.</p>
        </div>

        <div className="payment-progress" aria-label="Booking progress">
          <span className="complete">1. Trip details</span>
          <span className="progress-line"></span>
          <span className="complete">2. Traveller details</span>
          <span className="progress-line"></span>
          <span className="current">3. Payment</span>
        </div>

        <Row className="g-4 payment-layout">
          <Col lg={7}>
            <Card className="payment-methods-card">
              <Card.Body>
                <div className="payment-section-heading">
                  <span className="payment-heading-icon">
                    <i className="bi bi-shield-lock" aria-hidden="true"></i>
                  </span>
                  <div>
                    <h2>Payment method</h2>
                    <p>Select how you would like to pay.</p>
                  </div>
                </div>

                <div className="payment-method-list" role="radiogroup" aria-label="Payment method">
                  {paymentMethods.map((method) => (
                    <label
                      className={`payment-method-option ${
                        selectedMethod === method.id ? "selected" : ""
                      }`}
                      htmlFor={`payment-method-${method.id}`}
                      key={method.id}
                    >
                      <input
                        id={`payment-method-${method.id}`}
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={selectedMethod === method.id}
                        onChange={() => setSelectedMethod(method.id)}
                      />
                      <span className="payment-method-icon">
                        <i className={`bi ${method.icon}`} aria-hidden="true"></i>
                      </span>
                      <span className="payment-method-copy">
                        <strong>{method.name}</strong>
                        <small>{method.description}</small>
                      </span>
                      <i
                        className="bi bi-check-circle-fill payment-method-check"
                        aria-hidden="true"
                      ></i>
                    </label>
                  ))}
                </div>

                <div className="payment-demo-note" role="status">
                  <i className="bi bi-info-circle" aria-hidden="true"></i>
                  This is a preview. No payment will be processed.
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={5}>
            <Card className="payment-trip-card">
              <Image
                src={trip.image}
                alt={`${trip.name} in ${trip.destination}`}
                className="payment-trip-image"
              />
              <Card.Body className="payment-trip-body">
                <span className="payment-trip-label">YOUR JOURNEY</span>
                <h2>{trip.name}</h2>
                <p className="payment-trip-destination">
                  <i className="bi bi-geo-alt-fill" aria-hidden="true"></i>
                  {trip.destination}
                </p>

                <div className="payment-trip-meta">
                  <span>
                    <i className="bi bi-calendar3" aria-hidden="true"></i>
                    {trip.duration}
                  </span>
                  <span>
                    <i className="bi bi-people-fill" aria-hidden="true"></i>
                    {travellerCount} {travellerCount === 1 ? "traveller" : "travellers"}
                  </span>
                  <span>
                    <i className="bi bi-calendar-event" aria-hidden="true"></i>
                    {bookingSummary?.travelDate || "Date to be confirmed"}
                  </span>
                </div>
              </Card.Body>
            </Card>

            <Card className="payment-summary-card">
              <Card.Body>
                <h2>Booking summary</h2>
                <div className="payment-summary-row">
                  <span>
                    Package ({travellerCount}{" "}
                    {travellerCount === 1 ? "traveller" : "travellers"})
                  </span>
                  <strong>{formatCurrency(subtotal)}</strong>
                </div>
                {adults > 0 && children > 0 && (
                  <div className="payment-summary-detail">
                    {adults} adults · {children} children
                  </div>
                )}
                <div className="payment-summary-row">
                  <span>Taxes &amp; fees (5%)</span>
                  <strong>{formatCurrency(tax)}</strong>
                </div>

                <div className="payment-total">
                  <span>Total amount</span>
                  <strong>{formatCurrency(totalAmount)}</strong>
                </div>

                <Button className="payment-confirm-button w-100" disabled>
                  Payment coming soon
                </Button>
                <Button
                  className="payment-bookings-button w-100"
                  onClick={() => navigate("/myBookings")}
                >
                  <i className="bi bi-journal-check me-2" aria-hidden="true"></i>
                  My Bookings
                </Button>
                <p className="payment-secure-note">
                  <i className="bi bi-lock-fill" aria-hidden="true"></i>
                  Your booking is saved securely.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
};

export default Payment;
