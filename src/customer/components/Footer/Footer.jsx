import { Grid, Link, Typography, Box } from "@mui/material";
import React from "react";

const Footer = () => {
  return (
    <Box sx={{ bgcolor: "black", color: "white", pt: 6, pb: 3, px: 3 }}>
      {/* Top Section: 4 columns */}
      <Grid container spacing={4} justifyContent="space-around">
        {/* Company */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Typography variant="h6" gutterBottom>
            Company
          </Typography>
          <Link href="#" color="inherit" underline="none" display="block">
            About
          </Link>
          <Link href="#" color="inherit" underline="none" display="block">
            Blog
          </Link>
          <Link href="#" color="inherit" underline="none" display="block">
            Press
          </Link>
          <Link href="#" color="inherit" underline="none" display="block">
            Jobs
          </Link>
          <Link href="#" color="inherit" underline="none" display="block">
            Partners
          </Link>
        </Grid>

        {/* Solutions */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Typography variant="h6" gutterBottom>
            Solutions
          </Typography>
          <Link href="#" color="inherit" underline="none" display="block">
            Marketing
          </Link>
          <Link href="#" color="inherit" underline="none" display="block">
            Analytics
          </Link>
          <Link href="#" color="inherit" underline="none" display="block">
            Commerce
          </Link>
          <Link href="#" color="inherit" underline="none" display="block">
            Insights
          </Link>
          <Link href="#" color="inherit" underline="none" display="block">
            Supports
          </Link>
        </Grid>

        {/* Documentation */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="h6" gutterBottom>
            Documentation
          </Typography>
          <Link href="#" color="inherit" underline="none" display="block">
            Guides
          </Link>
          <Link href="#" color="inherit" underline="none" display="block">
            API Status
          </Link>
        </Grid>

        {/* Legal */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="h6" gutterBottom>
            Legal
          </Typography>
          <Link href="#" color="inherit" underline="none" display="block">
            Claim
          </Link>
          <Link href="#" color="inherit" underline="none" display="block">
            Privacy
          </Link>
          <Link href="#" color="inherit" underline="none" display="block">
            Terms
          </Link>
        </Grid>
      </Grid>

      {/* Bottom Section: full width row */}
      <Box sx={{ mt: 6, textAlign: "center" }}>
        <Typography variant="body2">
          © 2023 My Company. All rights reserved.
        </Typography>
        <Typography variant="body2">Made with ❤️  by me.</Typography>
        
      </Box>
    </Box>
  );
};

export default Footer;
