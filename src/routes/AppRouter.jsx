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

        <Route
          path="/admin/categories"
          element={<Categories />}
        />


      </Routes>

    </BrowserRouter>

  );

}


export default AppRouter;