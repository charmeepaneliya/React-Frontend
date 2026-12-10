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
          src="https://www.pexels.com/download/video/5735794/"
          style={{ objectFit: "cover", height: "100%", width: "100%" }}
        ></video>
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item interval={500} style={{height:"95vh"}}>
        <Image
          src="https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg"
          alt="slide-2"
          style={{ objectFit: "cover", height: "100%", width: "100%" }}
        ></Image>
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item style={{height:"95vh"}}>
        <Image
          src="https://images.pexels.com/photos/2649403/pexels-photo-2649403.jpeg"
          alt="third-slide"
          style={{ objectFit: "cover", height: "100%", width: "100%" }}
        />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CarouselComponent;
