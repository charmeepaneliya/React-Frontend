import Carousel from "react-bootstrap/Carousel";
import { Button, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "react-bootstrap-icons";
import "../../style/carousel.css";

function CarouselComponent() {
  const navigate = useNavigate();
  return (
    <Carousel className="carousel" indicators={true}>
      <Carousel.Item interval={4000}>
        <div className="carousel-wrapper">
          <video
            autoPlay
            muted
            loop
            src="https://www.pexels.com/download/video/39842571/"
            poster="https://images.pexels.com/photos/7743321/pexels-photo-7743321.jpeg"
            // src="https://www.pexels.com/download/video/5735794/"
            style={{ objectFit: "cover", height: "100%", width: "100%" }}
          ></video>

          <div className="carousel-overlay"></div>

          <Carousel.Caption className="custom-caption">
            <h3>Discover Nature's Paradise</h3>
            <p>Where nature speaks and every journey feels magical.</p>

            <Button
              className="explore-btn rounded-pill"
              onClick={() => navigate("/trips")}
            >
              Explore Trips
              <ArrowRight className="ms-2" />
            </Button>
          </Carousel.Caption>
        </div>
      </Carousel.Item>

      {/* Slide2 */}

      <Carousel.Item interval={4000}>
        <div className="carousel-wrapper">
          <Image
            src="https://images.pexels.com/photos/7743321/pexels-photo-7743321.jpeg"
            alt="India-2"
            style={{ objectFit: "cover", height: "100%", width: "100%" }}
          ></Image>

          <div className="carousel-overlay"></div>

          <Carousel.Caption className="custom-caption">
            <h3>India</h3>
            <p>Every destination has a story waiting to be explored.</p>

            <Button
              className="explore-btn rounded-pill"
              onClick={() => navigate("/trips")}
            >
              Explore Trips
              <ArrowRight className="ms-2" />
            </Button>
          </Carousel.Caption>
        </div>
      </Carousel.Item>

      {/* Slide-3 */}

      <Carousel.Item>
        <div className="carousel-wrapper">
          <Image
            src="https://images.pexels.com/photos/12544861/pexels-photo-12544861.jpeg"
            alt="third-slide"
            style={{ objectFit: "cover", height: "100%", width: "100%" }}
          />

          <div className="carousel-overlay"></div>

          <Carousel.Caption className="custom-caption">
            <h3>Japan</h3>
            <p>Where ancient traditions meet modern wonders.</p>

            <Button
              className="explore-btn rounded-pill"
              onClick={() => navigate("/trips")}
            >
              Explore Trips
              <ArrowRight className="ms-2" />
            </Button>
          </Carousel.Caption>
        </div>
      </Carousel.Item>
    </Carousel>
  );
}

export default CarouselComponent;
