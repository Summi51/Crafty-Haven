import React from "react";
import { Route, Routes } from "react-router-dom";
import About from "../../pages/About";
import Contact from "../../pages/Contact";
import FAQ from "../../pages/FAQ";
import CraftBlog from "../../pages/CraftBlog";
import SingleCartMainContent from "../../pages/CraftBlogHome/SingleCartMainContent";
import DrawingBlog from "../../pages/DrawingBlog";
import SingleDrawMainContent from "../../pages/DrawingBlogHome/SingleDrawMainContent";
import Home from "../../pages/Home";
import Cart from "../../pages/Cart/Cart";
import Checkout from "../../pages/Checkout/Checkout";
import Login from "../../pages/Login/Login";
import OrderDetail from "../../pages/Orders/OrderDetail";
import Orders from "../../pages/Orders/Orders";
import Getdatahome from "../../pages/OtherPages/Getdatahome";
import SingleGetdatahome from "../../pages/OtherPages/SingleGetdatahome";
import SingleProduct from "../../pages/BuyProductOnline/SingleProduct";
import Product from "../../pages/Product";
import Signup from "../../pages/Register/Signup";
import AdminLayout from "../../pages/Admin/AdminLayout";
import AdminDashboard from "../../pages/Admin/AdminDashboard";
import AdminProducts from "../../pages/Admin/AdminProducts";
import AdminOrders from "../../pages/Admin/AdminOrders";
const AllRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>
        <Route path="/product" element={<Product />} />
        <Route path="/product/:id" element={<SingleProduct />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/drawblog" element={<DrawingBlog />} />
        <Route path="/drawblog/:singleid" element={<SingleDrawMainContent />} />
        <Route path="/craftblog" element={<CraftBlog />} />
        <Route path="/craftblog/:singleid" element={<SingleCartMainContent />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/login" element={<Login />} />
        <Route path="/gethome/:getid" element={<SingleGetdatahome />} />
        <Route path="/gethome" element={<Getdatahome />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:orderId" element={<OrderDetail />} />
      </Routes>
    </div>
  );
};

export default AllRoutes;
