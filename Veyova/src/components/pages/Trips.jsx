
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Container, Row, Col, Card, Button, Badge, Form } from "react-bootstrap";
import { ArrowRight } from "react-bootstrap-icons";
import { trips } from "../../data/trip.js";
import "../../style/Trips.css"


const Trips = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const filteredTrips = trips.filter((trip) =>
    trip.destination.toLowerCase().includes(searchText.trim().toLowerCase()),
  );

  return (
    <>
      <Container className="trips-page">
        <Row className='mt-4 mb-4 trips-intro'>
                <Col>
                  <h1 className="display-5 fw-bolder">Find Your Next Journey</h1>
                  <h5 className="text-secondary mt-3">Search destinations and find the journey that feels like yours.</h5>
                </Col>
              </Row>
        <Row className="trip-search-row">
          <Col>
            <Form.Group controlId="trip-destination-search">
              <Form.Label className="trip-search-label">
                Search by destination
              </Form.Label>
              <div className="trip-search-control">
                <i className="bi bi-search" aria-hidden="true"></i>
                <Form.Control
                  type="search"
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                  placeholder="Try Paris, France"
                  aria-label="Search trips by destination"
                />
              </div>
            </Form.Group>
          </Col>
        </Row>
        <Row className="g-4 mt-3 trip-results-grid">
          {filteredTrips.length > 0 ? filteredTrips.map((t) => {
            return (
              <Col key={t.id} xs={12} sm={6} lg={4}>
                <Card
                  // style={{ width: "20rem", height: "30rem" }}
                  className="rounded-4 boreder-0 trip-card h-100 w-100"
                >
                  <div className="position-relative trip-image img-wrapper">
                    <Card.Img
                      variant="top"
                      src={t.image}
                      style={{
                        width: "100%",
                        height: "250px",
                        objectFit: "cover",
                        padding:"7px",
                        
                      }}
                      className="trip-img rounded-4"
                    />
                    <Badge
                      bg="warning"
                      text="dark"
                      className="position-absolute top-0 end-0 m-3 px-3 py-2 rounded-pill badge"
                    >
                      ⭐{t.rating}
                    </Badge>
                  </div>

                  <Card.Body className="text-center p-4">
                    <Card.Title className="fe-bold fs-4">{t.name}</Card.Title>
                    <Card.Text className="text-secondary">
                      {t.overview}
                    </Card.Text>
                    <Button variant="primary" className="rounded-pill px-4" onClick={()=>navigate(`/trips/${t.id}`)}>
                      View details <ArrowRight className="ms-2"/>
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            );
          }) : (
            <Col>
              <div className="trip-search-empty" role="status">
                <h2>No destinations found</h2>
                <p>Try a city or country name, such as Paris or France.</p>
              </div>
            </Col>
          )}
        </Row>
      </Container>
    </>
  );
};

export default Trips;
