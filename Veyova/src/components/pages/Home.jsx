import Carousel from "react-bootstrap/Carousel";
import {Image} from "react-bootstrap";

function CarouselComponent() {
  return (
    <Carousel>
      <Carousel.Item interval={1000} style={{height:"95vh"}}>
        <video
          autoPlay
          muted
          loop
          src="https://www.pexels.com/download/video/39842571/"
          // src="https://www.pexels.com/download/video/5735794/"
          style={{ objectFit: "cover", height: "100%", width: "100%" }}
        ></video>
        <Carousel.Caption className="custom-caption">
          <h3>Discover Nature's Paradise</h3>
          <p>Where nature speaks and every journey feels magical.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item interval={500} style={{height:"95vh"}}>
        <Image
          src="https://images.pexels.com/photos/7743321/pexels-photo-7743321.jpeg"
          alt="slide-2"
          style={{ objectFit: "cover", height: "100%", width: "100%" }}
        ></Image>
        <Carousel.Caption className="custom-caption">
          <h3>India</h3>
          <p>Every destination has a story waiting to be explored.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item style={{height:"95vh"}}>
        <Image
          src="https://images.pexels.com/photos/12544861/pexels-photo-12544861.jpeg"
          alt="third-slide"
          style={{ objectFit: "cover", height: "100%", width: "100%" }}
        />
        <Carousel.Caption className="custom-caption">
          <h3>Japan</h3>
          <p>
            Where ancient traditions meet modern wonders.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CarouselComponent;
