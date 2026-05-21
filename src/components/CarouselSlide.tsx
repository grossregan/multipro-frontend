import { Carousel } from "react-bootstrap";
import Multipro from "../assets/MMS_Horizontal.png";

interface SlidePhoto {
  img: string;
  alt: string
}

const CarouselSlide = (data: SlidePhoto) => {
  return (
    <Carousel.Item className="c-item">
      <img src={data.img} className="d-block w-100 c-img" alt={data.alt} />
      <Carousel.Caption className="top-0 mt-4 caption">
        <h1 className="display-1 mt-5 fs-16 fw-bolder">
          <img alt="multipro logo" src={Multipro} style={{ width: "50%" }} />
        </h1>
        <p className="text-capitalize">
          Proudly serving the greater Twin Cities area
        </p>
      </Carousel.Caption>
    </Carousel.Item>
  );
};

export default CarouselSlide;
