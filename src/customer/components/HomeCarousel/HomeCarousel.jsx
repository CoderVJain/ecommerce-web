import Carousel from "react-bootstrap/Carousel";
import { homeCarouselData } from "./HomeCarouseldata";

function HomeCarousel() {
  return (
    <Carousel>
      {homeCarouselData.map((item, index) => (
        <Carousel.Item key={index}>
          <img
            className="d-block w-100"
            src={item.image}
            alt={`Slide ${index + 1}`}
          />
          <Carousel.Caption>
            <h3>Slide {index + 1} label</h3>
            <p>Check out our latest collection!</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default HomeCarousel;
