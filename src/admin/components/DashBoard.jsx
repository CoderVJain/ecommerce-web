// // import { Grid } from '@mui/material'
// // import React from 'react'
// // import Acheivements from './Acheivements'
// // import MonthlyOverview from './MonthlyOverview'
// // import ProductsTable from './ProductsTable'
// // import OrdersTableView from '../view/OrderTableView'

// // const DashBoard = () => {
// //   return (
// //     <div className=''>
// //       <Grid container spacing={2}>
// //         <Grid item xs={12} md={4} className="mr-10">
// //           <Acheivements/>
// //         </Grid>
// //         <Grid item xs={12} md={8} >
// //           <MonthlyOverview/>
// //         </Grid>
// //         <Grid item xs={12} md={6} >
// //           <OrdersTableView/>
// //         </Grid>
// //       </Grid>
// //     </div>
// //   )
// // }

// // export default DashBoard

// import React from "react";
// import Acheivements from "./Acheivements";
// import MonthlyOverview from "./MonthlyOverview";
// import OrdersTableView from "../view/OrderTableView";
// import ProductTableView from "../view/ProductTableView";

// const DashBoard = () => {
//   return (
//     <div
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         gap: "1.5rem",
//         padding: "1rem",
//         backgroundColor: "#f9fafc",
//         minHeight: "100vh",
//       }}
//     >
      
//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "1.5rem",
//           alignItems: "stretch",
//         }}
//       >
//         <div
//           style={{ flex: "1 1 320px", maxWidth: "400px", minWidth: "280px" }}
//         >
//           <Acheivements />
//         </div>

//         <div style={{ flex: "2 1 600px", minWidth: "320px", display: "flex" }}>
//           {/* Make this div a flex container so MonthlyOverview can stretch */}
//           <MonthlyOverview style={{ width: "100%" }} />
//         </div>
//       </div>
//       {/* Orders section */}
//       <div
//       style={{
//           display: "flex",
//           flexDirection: "row",
//           flex: "1 1 100%",
//           marginTop: "1rem",
//         }}>
//         <div
//         style={{
//           display: "flex",
//           flexDirection: "column",
//           flex: "1 1 100%",
//           marginTop: "1rem",
//         }}
//       >
//         <OrdersTableView />
//       </div>
//       <div
//       style={{
//           display: "flex",
//           flexDirection: "column",
//           flex: "1 1 100%",
//           marginTop: "1rem",
//         }}>
//         <ProductTableView/>
//       </div>
//       </div>
      
//     </div>
//   );
// };

// export default DashBoard;

import React from "react";
import Acheivements from "./Acheivements";
import MonthlyOverview from "./MonthlyOverview";
import OrdersTableView from "../view/OrderTableView";
import ProductTableView from "../view/ProductTableView";

const DashBoard = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        padding: "1rem",
        backgroundColor: "#f9fafc",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      {/* ===== Top Section: Acheivements + Monthly Overview ===== */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1.5rem",
          alignItems: "stretch",
        }}
      >
        {/* Acheivements Card */}
        <div
          style={{
            flex: "1 1 320px",
            maxWidth: "400px",
            minWidth: "280px",
          }}
        >
          <Acheivements />
        </div>

        {/* Monthly Overview Card */}
        <div
          style={{
            flex: "2 1 600px",
            minWidth: "320px",
            display: "flex",
          }}
        >
          <MonthlyOverview style={{ width: "100%" }} />
        </div>
      </div>

      {/* ===== Bottom Section: Orders + Products ===== */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1.5rem",
          marginTop: "1rem",
          justifyContent: "center",
          alignItems: "stretch",
        }}
      >
        {/* Orders Table */}
        <div
          style={{
            flex: "1 1 600px",
            minWidth: "320px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <OrdersTableView />
        </div>

        {/* Products Table */}
        <div
          style={{
            flex: "1 1 600px",
            minWidth: "320px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <ProductTableView />
        </div>
      </div>
    </div>
  );
};

export default DashBoard;
