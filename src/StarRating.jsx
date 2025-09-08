import { useState } from "react";

const StarRating = ({ totalStars = 5 }) => {
  const [rating, setRating] = useState(0);        // selected stars
  const [hover, setHover] = useState(0);          // hover stars

  return (
    <div style={{ fontSize: "2rem", cursor: "pointer" }}>
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;

        return (
          <span
            key={starValue}
            onClick={() => setRating(starValue)}       // select rating
            onMouseEnter={() => setHover(starValue)}  // hover effect
            onMouseLeave={() => setHover(0)}          // hover remove
            style={{
              color: starValue <= (hover || rating) ? "gold" : "black",
            }}
          >
            ★
          </span>
        );
      })}
      <p>Your Rating: {rating} / {totalStars}</p>
    </div>
  );
};

export default StarRating;
