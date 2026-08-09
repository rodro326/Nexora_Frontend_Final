import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Home from "../pages/home/Home";

import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import VerifyOtp from "../pages/auth/VerifyOtp";

import Dashboard from "../pages/admin/Dashboard";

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
// brand 
import BrandList from "../pages/admin/brand/BrandList";
import AddBrand from "../pages/admin/brand/AddBrand";
import ViewBrand from "../pages/admin/brand/ViewBrand";
import EditBrand from "../pages/admin/brand/EditBrand";
//inverntory 
import InventoryList from "../pages/admin/inventory/InventoryList";
import AddInventory from "../pages/admin/inventory/AddInventory";
import EditInventory from "../pages/admin/inventory/EditInventory";
import ViewInventory from "../pages/admin/inventory/ViewInventory";
//customer
import CustomerList from "../pages/admin/customer/CustomerList";
import AddCustomer from "../pages/admin/customer/AddCustomer";
import ViewCustomer from "../pages/admin/customer/ViewCustomer";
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

        {/* Authentication */}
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
        <Route element={<DashboardLayout />}>

          {/* Dashboard */}
          <Route
            path="/admin/dashboard"
            element={<Dashboard />}
          />

          {/* Category */}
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

          {/* Product */}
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
          {/* Brand */}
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
<Route path="/admin/inventories" element={<InventoryList />} />

<Route
  path="/admin/inventories/create"
  element={<AddInventory />}
/>

<Route path="/admin/inventories/view/:id" element={<ViewInventory />} />

<Route path="/admin/inventories/edit/:id" element={<EditInventory />} />
{/* Customer */}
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


        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;