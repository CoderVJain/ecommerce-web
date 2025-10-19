
// import React, { useState, useRef, useEffect } from "react";
// import AliceCarousel from "react-alice-carousel";
// import "react-alice-carousel/lib/alice-carousel.css";
// import HomeSectionCard from "../HomeSectionCard/HomeSectionCard.jsx";
// import { Button } from "@mui/material";
// import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
// import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
// import { useDispatch, useSelector } from "react-redux";
// import { findProducts } from "../../../State/Product/productSlice.jsx";

// const HomeSectionCarousel = () => {
//   const [activeIndex, setActiveIndex] = useState({});
//   const carouselRefs = useRef({});
//   const dispatch = useDispatch();
//   const { products } = useSelector((store) => store.product);

//   // Fetch product data
//   useEffect(() => {
//     const data = {
//       category: "",
//       colors: [],
//       sizes: [],
//       minPrice: null,
//       maxPrice: null,
//       minDisocunt: 0,
//       sort: "price_low",
//       pageNumber: 1,
//       pageSize: 30, // Fetch more items so multiple categories show
//       stock: "",
//     };
//     dispatch(findProducts(data));
//   }, [dispatch]);

//   // Responsive settings
//   const responsive = {
//     0: { items: 1.5 },
//     480: { items: 2 },
//     768: { items: 3 },
//     1024: { items: 4 },
//     1280: { items: 5 },
//   };

//   // Group products by category
//   const groupedProducts = products?.content?.reduce((groups, product) => {
//     const catName = product?.category?.name || "Uncategorized";
//     if (!groups[catName]) groups[catName] = [];
//     groups[catName].push(product);
//     return groups;
//   }, {}) || {};

//   const handleSlidePrev = (cat) => carouselRefs.current[cat]?.slidePrev();
//   const handleSlideNext = (cat) => carouselRefs.current[cat]?.slideNext();
//   const syncActiveIndex = (cat, { item }) =>
//     setActiveIndex((prev) => ({ ...prev, [cat]: item }));

//   return (
//     <div className="space-y-16 px-6 py-8">
//       {Object.entries(groupedProducts).map(([category, items]) => (
//         <div key={category} className="relative">
//           {/* Category Title */}
//           <h2 className="text-2xl font-bold text-gray-800 mb-6">
//             {category.charAt(0).toUpperCase() + category.slice(1)}
//           </h2>

//           <div className="relative">
//             <AliceCarousel
//               ref={(el) => (carouselRefs.current[category] = el)}
//               items={items.map((item, i) => (
//                 <HomeSectionCard key={i} product={item} />
//               ))}
//               responsive={responsive}
//               disableButtonsControls
//               disableDotsControls
//               onSlideChanged={(e) => syncActiveIndex(category, e)}
//               activeIndex={activeIndex[category] || 0}
//               mouseTracking
//               animationDuration={600}
//             />

//             {/* Right Arrow */}
//             {activeIndex[category] < items.length - (responsive["1024"].items || 4) && (
//               <Button
//                 onClick={() => handleSlideNext(category)}
//                 className="z-50 shadow-lg rounded-full"
//                 sx={{
//                   backgroundColor: "#d1c9b8",
//                   position: "absolute",
//                   top: "50%",
//                   right: "-1.5rem",
//                   transform: "translateY(-50%)",
//                   color: "black",
//                   minWidth: "40px",
//                   width: "40px",
//                   height: "40px",
//                   "&:hover": { bgcolor: "lightgray" },
//                 }}
//               >
//                 <KeyboardArrowRightIcon />
//               </Button>
//             )}

//             {/* Left Arrow */}
//             {activeIndex[category] > 0 && (
//               <Button
//                 onClick={() => handleSlidePrev(category)}
//                 className="z-50 shadow-lg rounded-full"
//                 sx={{
//                   backgroundColor: "#d1c9b8",
//                   position: "absolute",
//                   top: "50%",
//                   left: "-1.5rem",
//                   transform: "translateY(-50%)",
//                   color: "black",
//                   minWidth: "40px",
//                   width: "40px",
//                   height: "40px",
//                   "&:hover": { bgcolor: "lightgray" },
//                 }}
//               >
//                 <KeyboardArrowLeftIcon />
//               </Button>
//             )}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default HomeSectionCarousel;

import React, { useState, useRef, useEffect } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import HomeSectionCard from "../HomeSectionCard/HomeSectionCard.jsx";
import { Button } from "@mui/material";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { useDispatch, useSelector } from "react-redux";
import { findProducts } from "../../../State/Product/productSlice.jsx";

const HomeSectionCarousel = () => {
  const [activeIndex, setActiveIndex] = useState({});
  const carouselRefs = useRef({});
  const dispatch = useDispatch();
  const { products } = useSelector((store) => store.product);

  // Fetch product data
  useEffect(() => {
    const data = {
      category: "",
      colors: [],
      sizes: [],
      minPrice: null,
      maxPrice: null,
      minDisocunt: 0,
      sort: "price_low",
      pageNumber: 1,
      pageSize: 30,
      stock: "",
    };
    dispatch(findProducts(data));
  }, [dispatch]);

  // Responsive settings
  const responsive = {
    0: { items: 1.5 },
    480: { items: 2 },
    768: { items: 3 },
    1024: { items: 4 },
    1280: { items: 5 },
  };

  // Group products by category name
  const groupedProducts =
    products?.content?.reduce((groups, product) => {
      const catName = product?.category?.name || "Uncategorized";
      if (!groups[catName]) groups[catName] = [];
      groups[catName].push(product);
      return groups;
    }, {}) || {};

  const handleSlidePrev = (cat) => carouselRefs.current[cat]?.slidePrev();
  const handleSlideNext = (cat) => carouselRefs.current[cat]?.slideNext();
  const syncActiveIndex = (cat, { item }) =>
    setActiveIndex((prev) => ({ ...prev, [cat]: item }));

  return (
    <div className="space-y-16 px-6 py-8">
      {Object.entries(groupedProducts).map(([category, items]) => {
        const currentIndex = activeIndex[category] || 0;
        const visibleItems = responsive["1024"].items || 4;

        return (
          <div key={category} className="relative">
            {/* Category Title */}
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </h2>

            <div className="relative">
              <AliceCarousel
                ref={(el) => (carouselRefs.current[category] = el)}
                items={items.map((item, i) => (
                  <HomeSectionCard key={i} product={item} />
                ))}
                responsive={responsive}
                disableButtonsControls
                disableDotsControls
                onSlideChanged={(e) => syncActiveIndex(category, e)}
                activeIndex={currentIndex}
                mouseTracking
                animationDuration={600}
              />

              {/* Left Arrow */}
              {currentIndex > 0 && (
                <Button
                  onClick={() => handleSlidePrev(category)}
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
                >
                  <KeyboardArrowLeftIcon />
                </Button>
              )}

              {/* Right Arrow */}
              {currentIndex < items.length - visibleItems && (
                <Button
                  onClick={() => handleSlideNext(category)}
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
                >
                  <KeyboardArrowRightIcon />
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HomeSectionCarousel;
