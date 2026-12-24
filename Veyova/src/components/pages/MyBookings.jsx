import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { db } from "../../config/firebase";
import { trips } from "../../data/trip";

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
        <Container className="mt-5">
          <Row>
            <Col className="justify-content-center align-items-center min-vh-100">
              <Card className="shadow rounded-5 p-4 justify-content-center align-items-center">
                <h3
                  className="text-center"
                  style={{ color: "var(--warm-ivory)" }}
                >
                  No trips data
                </h3>
                <h5>do you want to book trip?</h5>

                <Button onClick={() => navigate("/trips")}>Explor Trips</Button>
              </Card>
            </Col>
          </Row>
        </Container>
      ) : (
        <Container>
          <Row>
            {bookings.map((b) => {
              const bookedTrip = trips.find((t) => t.id === b.tripId);

              return (
                <Col key={b.id}>
                  <Card>
                    <Card.Img
                      variant="top"
                      src={bookedTrip.image}
                      className="rounded-5"
                      style={{ height: "250px" }}
                    />
                    <Card.Body className="text-center">
                      <Card.Title>{bookedTrip.name}</Card.Title>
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
