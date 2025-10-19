import React from "react";
import Navigation from "./customer/components/Navigation/Navigation.jsx";
import HomePage from "./customer/pages/HomePage/HomePage.jsx";
import Footer from "./customer/components/Footer/Footer.jsx";
import ProductDetails from "./customer/components/ProductDetails/ProductDetails.jsx";
import Cart from "./customer/components/Cart/Cart.jsx";
import Checkout from "./customer/components/Checkout/Checkout.jsx";
import Order from "./customer/components/Order/Order.jsx";
import OrderDetail from "./customer/components/Order/OrderDetail.jsx";
import { Route, Routes } from "react-router-dom";
import CustomerRouters from "./Routers/CustomerRouters.jsx";
import AuthPage from "./customer/components/Auth/AuthPage.jsx";
import AdminRouters from "./Routers/AdminRouters.jsx";

const App = () => {
  return (
    <div className="">
      <Routes>
        <Route path="/*" element={<CustomerRouters />}></Route>
        <Route path='/signin' element={<AuthPage/>}></Route>
        <Route path='/admin/*' element={<AdminRouters/>}></Route>   
      </Routes>
    </div>
  );
};

export default App;
