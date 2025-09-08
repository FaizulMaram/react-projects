import { useState } from "react";
import image1 from "./assets/UserInteraction-(1).png";
import image2 from "./assets/UserInteraction-(2).png";
import image3 from "./assets/UserInteraction-(3).png";
import image4 from "./assets/UserInteraction-(4).png";
import image5 from "./assets/UserInteraction-(5).png";


const ImageSlider = () => {
  const images = [
    image1,
    image2,
    image3,
    image4,
    image5
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div style={{ width: "600px", margin: "auto", textAlign: "center" }}>
      <img
        src={images[currentIndex]}
        alt="slider"
        style={{ width: "100%", borderRadius: "10px" }}
      />
      <div style={{ marginTop: "10px" }}>
        <button onClick={prevSlide}>&#8592; Prev</button>
        <button onClick={nextSlide}>Next &#8594;</button>
      </div>
      <p>
        {currentIndex + 1} / {images.length}
      </p>
      <hr />
    </div>
  );
};

export default ImageSlider;
