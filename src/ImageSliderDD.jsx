import { useEffect, useState } from "react";

const ImageSliderDD = ({ url, limit = 5, page = 1 }) => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch images
  async function fetchImages(getUrl) {
    try {
      setLoading(true);
      const response = await fetch(`${getUrl}?page=${page}&limit=${limit}`);
      const data = await response.json();

      if (data) {
        setImages(data);
        setLoading(false);
      }
    } catch (error) {
      setErrorMessage("Failed to fetch images: " + error.message);
      setLoading(false);
    }
  }

  // Run on mount
  useEffect(() => {
    if (url !== "") fetchImages(url);
  }, []);

  // Prev button
  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  // Next button
  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (errorMessage) {
    return <div>Error: {errorMessage}</div>;
  }

  return (
    <div className="image-slider-dd" style={{ textAlign: "center" }}>
      {images.length > 0 ? (
        <>
          <div>
            <img
              src={images[currentIndex].download_url}
              alt={images[currentIndex].author}
              style={{ width: "400px", height: "250px", objectFit: "cover" }}
            />
          </div>

          <div style={{ marginTop: "10px" }}>
            <button onClick={handlePrev}>&#8592; Prev</button>
            <button onClick={handleNext} style={{ marginLeft: "10px" }}>
              Next &#8594;
            </button>
          </div>

          <p>
            {currentIndex + 1} / {images.length}
          </p>
        </>
      ) : (
        <p>No images found</p>
      )}
    </div>
  );
};

export default ImageSliderDD;
