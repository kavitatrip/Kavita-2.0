import React, { useState } from "react";

const ImagesCarousel = () => {
  const [imageIndex, setImageIndex] = useState(0);

  const images = [
    {
      src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel1.jpg",
      alt: "nature",
    },
    {
      src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel2.jpg",
      alt: "Beach",
    },
    {
      src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel3.jpg",
      alt: "Yak",
    },
    {
      src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel4.jpg",
      alt: "Hay",
    },
    {
      src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel5.jpg",
      alt: "Plants",
    },
    {
      src: "https://do6gp1uxl3luu.cloudfront.net/question-webp/image-carousel6.jpg",
      alt: "Building",
    },
  ];

  const handleNextImage = () => {
    setImageIndex(imageIndex === images.length - 1 ? 0 : imageIndex + 1);
  };

  const handlePreviousImage = () => {
    setImageIndex(imageIndex === 0 ? images.length - 1 : imageIndex - 1);
  };

  return (
    <>
      <div className="flex justify-center">
        <img src={images[imageIndex].src} alt={images[imageIndex].alt} />
      </div>
      <div className="flex justify-center">
        <button className="border m-2 p-2" onClick={handlePreviousImage}>Prev</button>
        <button className="border m-2 p-2" onClick={handleNextImage}>Next</button>
      </div>
    </>
  );
};

export default ImagesCarousel;
