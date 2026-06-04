import Commercial from "../assets/commercialBuilding.jpg";
import Neighborhood from "../assets/neighborhood.jpg";
import LoadingBay from "../assets/loadingBay.webp";
import Carousel from "react-bootstrap/Carousel";
import CarouselSlide from "./CarouselSlide";
import "./Carousel.css";

const MultiproCarousel = () => {
  return (
    <Carousel
      indicators={false}
      controls={false}
      fade
      interval={4500}
      pause={false}
      className="mainCarousel"
    >
      {CarouselSlide({
        img: Commercial,
        alt: "Commerical"
      })}
      {CarouselSlide({
        img: Neighborhood,
        alt: "Neighborhood"
      })}
      {CarouselSlide({
        img: LoadingBay,
        alt: "Loading Bay"
      })}
    </Carousel>
  );
};

export default MultiproCarousel;
