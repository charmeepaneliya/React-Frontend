import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { db } from "../../config/firebase";
import { trips } from "../../data/trip";
import "../../style/myBookings.css";

const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchBookings = async function () {
          if (!user) {
      setBookings([]);
      return;
    }
      try {
          console.log("Logged User UID:", user.uid);

        const q = query(
          collection(db, "bookings"),
          where("userId", "==", user.uid),
          orderBy("createdAt", "desc"),
        );

        const querySnapShot = await getDocs(q);
        console.log("Total Bookings:", querySnapShot.size);

        const bookingsData = querySnapShot.docs.map((doc)=>{
            return{
                id:doc.id,
                ...doc.data(),
            }
        })
        console.log("Bookings Data:", bookingsData);

        setBookings(bookingsData);
      } catch (error) {
        console.log(error);
      }
    };
    fetchBookings();
  },[user]);

  return (
    <>
      {bookings.length === 0 ? (
        <Container className="my-bookings-page mt-5">
          <Row>
            <Col className="empty-bookings-column justify-content-center align-items-center min-vh-100">
              <Card className="empty-bookings-card shadow rounded-5 p-4 justify-content-center align-items-center">
                <h3
                  className="text-center"
                  style={{ color: "var(--warm-ivory)" }}
                >
                  No journeys yet
                </h3>
                <h5>Your next adventure is waiting. Explore journeys and book your first trip.</h5>

                <Button onClick={() => navigate("/trips")}>Explore trips</Button>
              </Card>
            </Col>
          </Row>
        </Container>
      ) : (
        <Container className="my-bookings-page">
          <div className="bookings-heading">
            <span>YOUR TRAVEL JOURNAL</span>
            <h1>My Bookings</h1>
            <p>Every great journey begins with a plan. Here are yours.</p>
          </div>
          <Row className="booking-history-grid g-4">
            {bookings.map((b) => {
              const bookedTrip = trips.find((t) => t.id === b.tripId);
              const bookingStatus = b.status || "Pending";
              const travellerCount =
                Number(b.adults ?? 1) + Number(b.children ?? 0);

              return (
                <Col key={b.id} xs={12} sm={6} lg={4}>
                  <Card className="booking-history-card h-100">
                    <Card.Img
                      variant="top"
                      src={b.image || bookedTrip.image}
                      alt={`${bookedTrip.name} in ${b.destination || bookedTrip.destination}`}
                      className="booking-history-image"
                    />
                    <Card.Body className="booking-history-body">
                      <div className="booking-history-card-heading">
                        <div>
                          <span className="booking-card-kicker">YOUR JOURNEY</span>
                          <Card.Title>{b.tripName || bookedTrip.name}</Card.Title>
                        </div>
                        <span
                          className={`booking-status-badge booking-status-${bookingStatus.toLowerCase()}`}
                        >
                          <i className="bi bi-clock-history" aria-hidden="true"></i>
                          {bookingStatus}
                        </span>
                      </div>

                      <p className="booking-card-destination">
                        <i className="bi bi-geo-alt-fill" aria-hidden="true"></i>
                        {b.destination || bookedTrip.destination}
                      </p>

                      <div className="booking-details-list">
                        <div className="booking-detail-row">
                          <span>
                            <i className="bi bi-calendar3" aria-hidden="true"></i>
                            Travel date
                          </span>
                          <strong>{b.travelDate || "Date to be confirmed"}</strong>
                        </div>
                        <div className="booking-detail-row">
                          <span>
                            <i className="bi bi-people-fill" aria-hidden="true"></i>
                            Travellers
                          </span>
                          <strong>
                            {travellerCount}{" "}
                            {travellerCount === 1 ? "traveller" : "travellers"}
                          </strong>
                        </div>
                      </div>

                      <div className="booking-card-total">
                        <span>Total amount</span>
                        <strong>
                          {b.totalAmount != null
                            ? `₹${Number(b.totalAmount).toLocaleString("en-IN")}`
                            : "Amount unavailable"}
                        </strong>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              );
            })}
          </Row>
        </Container>
      )}
    </>
  );
};

export default MyBookings;
