// import { Button, Card, CardContent, styled, Typography } from "@mui/material";
// import React from "react";

// // Styled components for images
// const TriangleImage = styled("img")({
//   position: "absolute",
//   right: 0,
//   bottom: 0,
//   height: 170,
// });

// const TrophyImage = styled("img")({
//   position: "absolute",
//   right: 32,
//   bottom: 20,
//   height: 98,
// });

// const Achievements = () => {
//   return (
//     <Card
//       sx={{
//         position: "relative",
//       }}
      
//     >
//       <CardContent>
//         <Typography variant="h6" sx={{ letterSpacing: ".25px" }}>
//           Shop with Varun
//         </Typography>

//         <Typography>Congratulations 🤩</Typography>

//         <Typography>428k</Typography>

//         <Button size="small" variant="contained">
//           View Sales
//         </Button>
       
//       </CardContent>

//       {/* Decorative images */}
//        <TriangleImage src="" />
//         <TrophyImage src="/assets/tropy.png" alt="Trophy" />
//     </Card>
//   );
// };

// export default Achievements;

import { Button, Card, CardContent, styled, Typography } from "@mui/material";
import React from "react";

// Styled components for images
const TriangleImage = styled("img")({
  position: "absolute",
  right: 0,
  bottom: 0,
  height: 170,
  opacity: 0.2, // Added slight opacity for a background effect
});

const TrophyImage = styled("img")({
  position: "absolute",
  // Align to the right edge
  right: 0, 
  // Center vertically by moving to 50% from the top
  top: '30%',  
  height: 180, // INCREASED SIZE: Changed from 98 to 120
});

const Achievements = () => {
  return (
    <Card
     sx={{
        position: "relative",
        // Enforce a white background as requested
        backgroundColor: "#242B2E", 
        color: "#FFFFFF", // Ensure text is white for contrast
        // Ensure content doesn't overflow
        overflow: "hidden", 
        // Set a reasonable fixed height to see the centering effect
        
        // ADDED: Margin-bottom of 3 (24px)
        
      }}
      
    >
      <CardContent 
        sx={{
          // Set relative position for text to layer correctly
          position: 'relative', 
          zIndex: 2,
          // --- START OF FIX ---
          // Increase right padding to reserve space for the larger TrophyImage.
          // Increased from 140px to 160px for the taller image (approx 120px tall).
          padding: 2, 
          paddingRight: '160px', 
          // --- END OF FIX ---
          // Important: remove default bottom padding so content doesn't stretch awkwardly
          "&:last-child": {
            paddingBottom: 3,
          },
        }}
      >
        {/* Adjusted Typography styles for better visual hierarchy */}
        <Typography variant="h6" sx={{ letterSpacing: ".25px", fontWeight: 600, mb: 0.5 }}>
          Shop with Varun
        </Typography>

        <Typography variant="body2" sx={{  mb: 0.5 }}>
          Congratulations 🤩
        </Typography>

        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1.5 , my:3.1}}>
          428k
        </Typography>

        <Button size="small" variant="contained">
          View Sales
        </Button>
      </CardContent>

      {/* Decorative images (Trophy is now outside CardContent) */}
      <TriangleImage src="" />
      <TrophyImage src="/assets/tropy.png" alt="Trophy" />
    </Card>
  );
};

export default Achievements;
