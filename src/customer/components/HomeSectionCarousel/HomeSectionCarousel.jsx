// import React, { useState, useRef } from "react";
// import AliceCarousel from "react-alice-carousel";
// import "react-alice-carousel/lib/alice-carousel.css";
// import HomeSectionCard from "../HomeSectionCard/HomeSectionCard.jsx";
// import { Button } from "@mui/material";
// import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
// import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
// import mensKurta from "../../data/mens_kurta.jsx";

// const HomeSectionCarousel = ({ sectionName }) => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const carouselRef = useRef(null);

//   const responsive = {
//     0: { items: 1.5, itemsFit: "contain" },
//     720: { items: 3, itemsFit: "contain" },
//     1024: { items: 5.5, itemsFit: "contain" },
//   };

//   const slidePrev = () => {
//     carouselRef.current.slidePrev();
//   };
//   const slideNext = () => {
//     carouselRef.current.slideNext();
//   };
//   const syncActiveIndex = ({ item }) => {
//     setActiveIndex(item);
//   };

//   const items = mensKurta.map((item, index) => (
//     <HomeSectionCard key={index} product={item} />
//   ));

//   return (
//     <div className="relative p-8">
//       <h2 className="text-2xl font-bold text-gray-800 mb-6">{sectionName}</h2>
//       <div className="relative">
//         <AliceCarousel
//           ref={carouselRef}
//           items={items}
//           responsive={responsive}
//           disableButtonsControls
//           disableDotsControls
//           onSlideChanged={syncActiveIndex}
//           activeIndex={activeIndex}
//         />

//         {/* Right Arrow Button for Next Slide */}
//         {activeIndex < items.length - responsive["1024"].items && (
//           <Button
//             onClick={slideNext}
            
//             className="z-50 bg-white shadow-lg rounded-full"
//             sx={{
//               backgroundColor: "#d1c9b8",
//               position: "absolute",
//               top: "50%",
//               right: "-2rem",
//               transform: "translateY(-50%)",
//               color: "black",
//               "&:hover": {
//                 bgcolor: "lightgray",
//               },
//             }}
//             aria-label="next"
//           >
//             <KeyboardArrowRightIcon />
//           </Button>
//         )}

//         {/* Left Arrow Button for Previous Slide */}
//         {activeIndex > 0 && (
//           <Button
//             onClick={slidePrev}
            
//             className="z-50  shadow-lg rounded-full"
//             sx={{
//               backgroundColor: "#d1c9b8",
//               position: "absolute",
//               top: "50%",
//               left: "-2rem",
//               transform: "translateY(-50%)",
//               color: "black",
//               "&:hover": {
//                 bgcolor: "lightgray",
//               },
//             }}
//             aria-label="prev"
//           >
//             <KeyboardArrowLeftIcon />
//           </Button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default HomeSectionCarousel;
import React, { useState, useRef } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import HomeSectionCard from "../HomeSectionCard/HomeSectionCard.jsx";
import { Button } from "@mui/material";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import mensKurta from "../../data/mens_kurta.jsx";

const HomeSectionCarousel = ({ sectionName }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef(null);

  const responsive = {
    0: { items: 1.5 },     // mobile (slightly peeks next card)
    480: { items: 2 },
    768: { items: 3 },
    1024: { items: 4 },
    1280: { items: 5 },
    1536: { items: 6 },
  };

  const slidePrev = () => carouselRef.current?.slidePrev();
  const slideNext = () => carouselRef.current?.slideNext();

  const syncActiveIndex = ({ item }) => setActiveIndex(item);

  const items = mensKurta.map((item, index) => (
    <HomeSectionCard key={index} product={item} />
  ));

  return (
    <div className="relative px-6 py-8">
      {/* Section Title */}
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{sectionName}</h2>

      <div className="relative">
        <AliceCarousel
          ref={carouselRef}
          items={items}
          responsive={responsive}
          disableButtonsControls
          disableDotsControls
          onSlideChanged={syncActiveIndex}
          activeIndex={activeIndex}
          mouseTracking
          animationDuration={600}
        />

        {/* Right Arrow Button */}
        {activeIndex < items.length - responsive["1024"].items && (
          <Button
            onClick={slideNext}
            className="z-50 shadow-lg rounded-full"
            sx={{
              backgroundColor: "#d1c9b8",
              position: "absolute",
              top: "50%",
              right: "-1.5rem",
              transform: "translateY(-50%)",
              color: "black",
              minWidth: "40px",
              width: "40px",
              height: "40px",
              "&:hover": { bgcolor: "lightgray" },
            }}
            aria-label="next"
          >
            <KeyboardArrowRightIcon />
          </Button>
        )}

        {/* Left Arrow Button */}
        {activeIndex > 0 && (
          <Button
            onClick={slidePrev}
            className="z-50 shadow-lg rounded-full"
            sx={{
              backgroundColor: "#d1c9b8",
              position: "absolute",
              top: "50%",
              left: "-1.5rem",
              transform: "translateY(-50%)",
              color: "black",
              minWidth: "40px",
              width: "40px",
              height: "40px",
              "&:hover": { bgcolor: "lightgray" },
            }}
            aria-label="prev"
          >
            <KeyboardArrowLeftIcon />
          </Button>
        )}
      </div>
    </div>
  );
};

export default HomeSectionCarousel;
