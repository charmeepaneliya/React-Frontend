
import { useNavigate } from "react-router-dom";

import { Container, Row, Col, Card, Button, Badge,} from "react-bootstrap";
import { ArrowRight } from "react-bootstrap-icons";
import { trips } from "../../data/trip.js";
import "../../style/Trips.css"


const Trips = () => {
  const navigate = useNavigate();
  return (
    <>
      <Container className="mt-5 mb-5">
        <Row className='mt-4 mb-4'>
                <Col>
                  <h1 className="display-5 fw-bolder">Find Your Next Journey</h1>
                  <h5 className="text-secondary mt-3">Filter by destination, impact type, or duration to find the perfect sustainable adventure.</h5>
                </Col>
              </Row>
        <Row className=" g-4 mt-3">
          {trips.map((t) => {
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
          })}
        </Row>
      </Container>
    </>
  );
};

export default Trips;
