import React, { useRef } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { homeCarouselData } from "./HomeCarouseldata";

const MainCarousel = () => {
  const carouselRef = useRef(null);

  const items = homeCarouselData.map((item, index) => (
    <div key={index} className="relative">
      <img
        className="w-full object-cover cursor-pointer"
        src={item.image}
        alt=""
        role="presentation"
      />
    </div>
  ));

  return (
    <div className="w-full max-w-screen relative">
      <AliceCarousel
        ref={carouselRef}
        mouseTracking
        items={items}
        disableDotsControls={true}       
        disableButtonsControls={true} 
        autoPlay
        autoPlayInterval={3000}   
        infinite
      />

      {/* Left Arrow */}
      <button
        onClick={() => carouselRef.current.slidePrev()}
        className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10"
      >
        &#8249;
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => carouselRef.current.slideNext()}
        className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10"
      >
        &#8250;
      </button>
    </div>
  );
};

export default MainCarousel;
