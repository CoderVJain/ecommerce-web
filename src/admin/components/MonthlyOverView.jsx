import { TrendingUp } from "@mui/icons-material";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import InventoryIcon from "@mui/icons-material/Inventory";
import PaidIcon from "@mui/icons-material/Paid";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
const salesData = [
  {
    stats: "245k",
    title: "Sales",
    color: "primary",
    icon: <TrendingUp sx={{ fontSize: "1.75rem" }} />,
  },
  {
    stats: "12.5k",
    title: "Customers",
    color: "success",
    icon: <AccountBoxIcon sx={{ fontSize: "1.75rem" }} />,
  },
  {
    stats: "1.45k",
    title: "Products",
    color: "warning",
    icon: <InventoryIcon sx={{ fontSize: "1.75rem" }} />,
  },
  {
    stats: "88k",
    title: "Revenue",
    color: "info",
    icon: <PaidIcon sx={{ fontSize: "1.75rem" }} />,
  },
];

const renderStats = () => {
  return salesData.map((item, index) => (
    <Grid item xs={12} sm={6} key={index} className="mr-6">
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Avatar
          variant="rounded"
          sx={{
            mr: 3,
            width: 44,
            height: 44,
            boxShadow: 3,
            color: "white",
            backgroundColor: `${item.color}.main`,
          }}
        >
          {item.icon}
        </Avatar>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Typography variant="caption">{item.title}</Typography>
          <Typography variant="h6">{item.stats}</Typography>
        </Box>
      </Box>
    </Grid>
  ));
};

const MonthlyOverview = () => {
  return (
    <div >
      <Card sx={{
        backgroundColor: "#242B2E", 
        color: "#FFFFFF",
        height: 210
      }}>
        <CardHeader
          title="Monthly OverView"
          action={
            <IconButton size="small">
              <MoreVertIcon sx={{ color:"white" }}/>
            </IconButton>
          }
          subheader={
            <Typography variant="body2">
              <Box
                component="span"
                sx={{ fontWeight: 600, mx:1 }}
              >
                Total 89.5k growth 
              </Box>
              this month
            </Typography>
          }
          slotProps={{
            title: {
              sx: {
                mb: 2.5,
                lineHeight: "2rem !important",
                letterSpacing: ".15px !important",
              },
            },
          }}
        />
        <CardContent sx={{ pt: theme => `${theme.spacing(3)} !important` }}>
            <Grid container spacing={[5,0]}>
                {renderStats()}
                </Grid>
        </CardContent>
      </Card>
    </div>
  );
};

export default MonthlyOverview;

