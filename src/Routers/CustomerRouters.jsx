import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../customer/pages/HomePage/HomePage'
import Cart from '../customer/components/Cart/Cart'
import Navigation from '../customer/components/Navigation/Navigation'
import Footer from '../customer/components/Footer/Footer'
import Product from '../customer/Product/Product'
import OrderDetail from '../customer/components/Order/OrderDetail'
import ProductDetails from '../customer/components/ProductDetails/ProductDetails'
import Checkout from '../customer/components/Checkout/Checkout'
import Order from '../customer/components/Order/Order'
import PaymentSuccess from '../customer/components/Payment/PaymentSuccess'
import Profile from '../customer/components/Profile/profile'


const CustomerRouters = () => {
  return (
    <div>
      <div>
        <Navigation />
      </div>
      <Routes>
        <Route path='/' element={<HomePage/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>        
        <Route path='/:levelOne/:levelTwo/:levelThree' element={<Product/>}></Route>        
        <Route path='/product/:productId' element={<ProductDetails/>}></Route>    
        <Route path='/checkout' element={<Checkout/>}></Route>    
        <Route path='/account/order' element={<Order/>}></Route>    
        <Route path='/account/order/:orderId' element={<OrderDetail/>}></Route>    
        <Route path='/payment-success' element={<PaymentSuccess/>}></Route>    
        <Route path='/profile' element={<Profile/>}></Route>    
         
          
          
         
          
          
      </Routes>
      <div>
       <Footer />
      </div>
    </div>
  )
}

export default CustomerRouters
