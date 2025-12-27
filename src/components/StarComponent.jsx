import React, { useState } from "react";

const StarComponent = ({ starCount }) => {
  const [rateValue, setRateValue] = useState(0);
  const [hoverValue, setHoverValue] = useState(0);

  return (
    <div>
      <h3>StarComponent</h3>
      {[...Array(5)].map((star, index) => (
        <span
          key={index}
          onClick={() => setRateValue(index + 1)}
          style={{
            color: (index < (hoverValue || rateValue)) ? "gold" : "",
          }}
          onMouseEnter={() => setHoverValue(index + 1)}
          onMouseLeave={() => setHoverValue(0)}
        >
          &#9733;
        </span>
      ))}
    </div>
  );
};

export default StarComponent;
