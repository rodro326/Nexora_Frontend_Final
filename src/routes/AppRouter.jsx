import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// User Pages
import Home from "../pages/home/Home";
import Categories from "../pages/home/Categories";
import CategoryProducts from "../pages/home/CategoryProducts";
import ProductDetailsPage from "../components/home/ProductDetailsPage";

// Authentication
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import VerifyOtp from "../pages/auth/VerifyOtp";

// Admin
import Dashboard from "../pages/admin/Dashboard";

// Technician Panel
import TechnicianDashboard from "../pages/technician/TechnicianDashboard";
import MyAssignments from "../pages/technician/assignments/MyAssignments";

// Category
import CategoryList from "../pages/admin/category/CategoryList";
import AddCategory from "../pages/admin/category/AddCategory";
import ViewCategory from "../pages/admin/category/ViewCategory";
import EditCategory from "../pages/admin/category/EditCategory";

// Product
import ProductList from "../pages/admin/product/ProductList";
import AddProduct from "../pages/admin/product/AddProduct";
import ViewProduct from "../pages/admin/ViewProduct";
import EditProduct from "../pages/admin/EditProduct";

// Brand
import BrandList from "../pages/admin/brand/BrandList";
import AddBrand from "../pages/admin/brand/AddBrand";
import ViewBrand from "../pages/admin/brand/ViewBrand";
import EditBrand from "../pages/admin/brand/EditBrand";

// Inventory
import InventoryList from "../pages/admin/inventory/InventoryList";
import AddInventory from "../pages/admin/inventory/AddInventory";
import EditInventory from "../pages/admin/inventory/EditInventory";
import ViewInventory from "../pages/admin/inventory/ViewInventory";

// Customer
import CustomerList from "../pages/admin/customer/CustomerList";
import AddCustomer from "../pages/admin/customer/AddCustomer";
import ViewCustomer from "../pages/admin/customer/ViewCustomer";

// Technician Admin
import TechnicianList from "../pages/admin/technician/TechnicianList";
import AddTechnician from "../pages/admin/technician/AddTechnician";
import ViewTechnician from "../pages/admin/technician/ViewTechnician";
import EditTechnician from "../pages/admin/technician/EditTechnician";

function AppRouter() {
  return (
    <BrowserRouter>

      <Routes>

        {/* =====================================================
            USER WEBSITE
        ====================================================== */}

        <Route element={<MainLayout />}>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/home"
            element={<Home />}
          />

          <Route
            path="/categories"
            element={<Categories />}
          />

          <Route
            path="/category/:id"
            element={<CategoryProducts />}
          />

          <Route
            path="/products/:id"
            element={<ProductDetailsPage />}
          />

        </Route>


        {/* =====================================================
            AUTHENTICATION
        ====================================================== */}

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


        {/* =====================================================
            ADMIN PANEL
        ====================================================== */}

        {/* 
          ALL ADMIN ROUTES ARE INSIDE DashboardLayout.

          Therefore every Admin page gets:

          - Admin Sidebar
          - Admin Topbar
          - Admin structure
        */}

        <Route element={<DashboardLayout />}>

          {/* ================= DASHBOARD ================= */}

          <Route
            path="/admin/dashboard"
            element={<Dashboard />}
          />


          {/* ================= CATEGORY ================= */}

          <Route
            path="/admin/categories"
            element={<CategoryList />}
          />

          <Route
            path="/admin/categories/create"
            element={<AddCategory />}
          />

          <Route
            path="/admin/categories/view/:id"
            element={<ViewCategory />}
          />

          <Route
            path="/admin/categories/edit/:id"
            element={<EditCategory />}
          />


          {/* ================= PRODUCT ================= */}

          <Route
            path="/admin/products"
            element={<ProductList />}
          />

          <Route
            path="/admin/products/create"
            element={<AddProduct />}
          />

          <Route
            path="/admin/products/view/:id"
            element={<ViewProduct />}
          />

          <Route
            path="/admin/products/edit/:id"
            element={<EditProduct />}
          />


          {/* ================= BRAND ================= */}

          <Route
            path="/admin/brands"
            element={<BrandList />}
          />

          <Route
            path="/admin/brands/create"
            element={<AddBrand />}
          />

          <Route
            path="/admin/brands/view/:id"
            element={<ViewBrand />}
          />

          <Route
            path="/admin/brands/edit/:id"
            element={<EditBrand />}
          />


          {/* ================= INVENTORY ================= */}

          <Route
            path="/admin/inventories"
            element={<InventoryList />}
          />

          <Route
            path="/admin/inventories/create"
            element={<AddInventory />}
          />

          <Route
            path="/admin/inventories/view/:id"
            element={<ViewInventory />}
          />

          <Route
            path="/admin/inventories/edit/:id"
            element={<EditInventory />}
          />


          {/* ================= CUSTOMER ================= */}

          <Route
            path="/admin/customers"
            element={<CustomerList />}
          />

          <Route
            path="/admin/customers/create"
            element={<AddCustomer />}
          />

          <Route
            path="/admin/customers/view/:id"
            element={<ViewCustomer />}
          />


          {/* =================================================
              TECHNICIAN MANAGEMENT
              ADMIN SIDE
          ================================================= */}

          {/* Technician List */}

          <Route
            path="/admin/technicians"
            element={<TechnicianList />}
          />

          {/* Add Technician */}

          <Route
            path="/admin/technicians/create"
            element={<AddTechnician />}
          />

          {/* View Technician */}

          <Route
            path="/admin/technicians/view/:id"
            element={<ViewTechnician />}
          />

          {/* Edit Technician */}

          <Route
            path="/admin/technicians/edit/:id"
            element={<EditTechnician />}
          />

        </Route>


        {/* =====================================================
            TECHNICIAN PANEL
        ====================================================== */}

        {/*
          These are NOT Admin routes.

          Therefore they stay OUTSIDE DashboardLayout.

          Technician will have its own panel.
        */}

        {/* Technician Dashboard */}

        <Route
          path="/technician/dashboard"
          element={<TechnicianDashboard />}
        />

        {/* My Assignments */}

        <Route
          path="/technician/assignments"
          element={<MyAssignments />}
        />

        {/* Schedule */}

        <Route
          path="/technician/schedule"
          element={<TechnicianDashboard />}
        />

        {/* Service History */}

        <Route
          path="/technician/service-history"
          element={<TechnicianDashboard />}
        />

        {/* Notifications */}

        <Route
          path="/technician/notifications"
          element={<TechnicianDashboard />}
        />

        {/* Profile */}

        <Route
          path="/technician/profile"
          element={<TechnicianDashboard />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRouter;