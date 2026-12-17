import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {trips} from "../../data/trip.js";
import { Card, Col, Container, Row,Image, Badge, ListGroup,Accordion, Button, AccordionButton} from 'react-bootstrap';
import "../../style/tripDetails.css";
import { onAuthStateChanged } from 'firebase/auth';
import { firebaseAuth } from '../config/firebase.js';



const TripDetails = () => {
    const {id} = useParams();
    const navigate = useNavigate();

    const [user,setUser]=useState(null);

    const trip = trips.find((t)=>t.id === Number(id));

    useEffect(()=>{
      const unsubscribe = onAuthStateChanged(firebaseAuth,(currentUser)=>{
          setUser(currentUser);
      });

      return () =>unsubscribe(); 
    },[]);

    const handleBooking = () =>{
      if(!user){
        navigate("/auth");
        return;
      }
      // console.log("user can book trip");
      navigate(`/booking/${id}`);
    };

    const handleInquiry = ()=>{
      if(!user){
        navigate("/auth");
        return;
      }
      // console.log("user can send inquiry");
      navigate(`/inquiry/${id}`);
    }
  return (
    <>
    <Container>
      
      <Row className='mt-4'>
        <Col>
          <Card>
            <Image src={trip.image} alt='trip' style={{height:"535px", objectFit:"cover", objectPosition:"center"}} className='rounded-4'></Image>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col lg={8}>
            <h1 className='mt-3'>{trip.name}</h1>
            <h5 className=''>{trip.destination}</h5>

            <div className='d-flex gap-2'>
              <Badge className='badge1'>{trip.duration}</Badge>
              <Badge className='badge2' >{trip.rating}</Badge>
              <Badge className='badge3' >{trip.difficulty}</Badge>
            </div>

             <Card className="mt-3 p-3 shadow">
              <h5 style={{color:"var(--sunset-amber"}}>Overview</h5>
              <h6>{trip.overview}</h6>
            </Card>

            <Card className="mt-3 p-3 shadow" >
              <h5 style={{color:"var(--sunset-amber"}}>Highlights</h5>

              <ListGroup variant="flush" className="mt-3" >
                {trip.highlights.map((t) => {
                  return <ListGroup.Item className="" style={{backgroundColor:"var(--deep-ocean)",color:"var(--warm-ivory)"}}>{t}</ListGroup.Item>;
                })}
              </ListGroup>
            </Card>

              <Card className="mt-3 p-3 shadow">
              <h5 style={{color:"var(--sunset-amber"}}>Itinerary</h5>

              <Accordion>
                {trip.itinerary.map((t, index) => {
                  return (
                    <Accordion.Item className='rounded-4 p-2' eventKey={index} key={index} style={{backgroundColor:"var(--deep-ocean)",color:"var(--sunset-amber)",borderColor:"var(--deep-ocean)"}}>
                      <AccordionButton className='rounded-4 mt-1 mb-2' style={{backgroundColor:"var(--sage)",color:"var(--warm-ivory)"}}>
                        Day-{index + 1} - {t.title}{" "}
                      </AccordionButton>
                      <Accordion.Body className='rounded-4' style={{backgroundColor:"var(--deep-ocean)",color:"var(--warm-ivory)"}}>{t.description}</Accordion.Body>
                    </Accordion.Item>
                  );
                })}
              </Accordion>
            </Card>

             <Row>
              <Col lg={6}>
                <Card className="mt-3 p-3 shadow">
                  <h6 style={{color:"var(--sunset-amber"}}>Inclusion</h6>
                  <ListGroup variant="flush">
                    {trip.inclusions.map((t) => {
                      return <ListGroup.Item style={{backgroundColor:"var(--deep-ocean)",color:"var(--warm-ivory)"}}>✅ {t}</ListGroup.Item>;
                    })}
                  </ListGroup>
                </Card>
              </Col>
              <Col lg={6}>
                <Card className="mt-3 p-3 shadow">
                  <h6 style={{color:"var(--sunset-amber"}}>Exclusions</h6>
                  <ListGroup variant="flush">
                    {trip.exclusions.map((t) => {
                      return <ListGroup.Item style={{backgroundColor:"var(--deep-ocean)",color:"var(--warm-ivory)"}}> ❌ {t}</ListGroup.Item>;
                    })}
                  </ListGroup>
                </Card>
              </Col>
            </Row>

            <Card className="mt-3 p-3 shadow">
              <h5 style={{color:"var(--sunset-amber"}}>Best time to visit</h5>
              <h6>{trip.bestTimeToVisit}</h6>
            </Card>

              <Button
              className="mt-3 mb-5 back-button"
              variant="outline-secondary"
              onClick={() => navigate(-1)}
            >
              Back to trips
            </Button>


        </Col>

        <Col lg={4} className="mt-5">
            <Card className="mt-2 p-3 shadow sticky-top" style={{ top: "80px" }} >
              <p className='mt-3'style={{color:"var(--sunset-amber"}}>Price per person</p>
              <h3 className='' style={{color:"var(--warm-ivory)"}}>₹ {trip.price} </h3>

              <h5 className="mb-4 mt-3"> <span className='pe-2 fs-5' style={{color:"var(--sunset-amber"}}>Duration:</span>  {trip.duration}</h5>

              <div className="d-grid gap-2">
                <Button onClick={handleBooking} type='button' className='booknow' variant="outline-success">Book now</Button>
                <Button onClick={handleInquiry} type='button' className='inquirynow' variant="outline-secondary">Inquiry now </Button>
              </div>
            </Card>
          </Col>
      </Row>
    </Container>
     

    </>
  )
}

export default TripDetails
