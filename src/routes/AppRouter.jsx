import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/home/Home";
import Register from "../pages/auth/Register";
import VerifyOtp from "../pages/auth/VerifyOtp";
import Login from "../pages/auth/Login";
import DashboardLayout from "../layouts/DashboardLayout";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ConfirmModal from "../components/common/ConfirmModal";

import Categories from "../pages/admin/Categories";
import Dashboard from "../pages/admin/Dashboard";
import AddCategory from "../pages/admin/category/AddCategory";
import CategoryList from "../pages/admin/category/CategoryList";
import AddProduct from "../pages/admin/product/AddProduct";
import ProductList from "../pages/admin/product/ProductList";


function AppRouter() {

  return (

    <BrowserRouter>

      <Routes>


        {/* User Layout */}

        <Route element={<MainLayout />}>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/home"
            element={<Home />}
          />

        </Route>



        {/* Auth */}

        <Route
          path="/register"
          element={<Register />}
        />


        <Route
          path="/login"
          element={<Login />}
        />

<Route
  path="/verify-otp"
  element={<VerifyOtp />}
/>

        {/* Admin */}

       {/* Admin */}

<Route element={<DashboardLayout />}>

  <Route
    path="/admin/dashboard"
    element={<Dashboard />}
  />

  <Route
    path="/admin/categories"
    element={<Categories />}
  />
  <Route
  path="/admin/products"
  element={<ProductList />}
/>

<Route
  path="/admin/products/create"
  element={<AddProduct />}
/>

</Route>

      </Routes>

    </BrowserRouter>

  );

}


export default AppRouter;