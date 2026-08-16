import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// =====================================================
// USER PAGES
// =====================================================

import Home from "../pages/home/Home";
import Categories from "../pages/home/Categories";
import Shop from "../pages/shop/Shop";
import CategoryProducts from "../pages/home/CategoryProducts";
import ProductDetailsPage from "../components/home/ProductDetailsPage";

import Services from "../pages/services/Services";
import ServiceRequest from "../pages/services/ServiceRequest";
import MyBookings from "../pages/services/MyBookings";

import WhyChooseDetail from "../pages/home/WhyChooseDetail";

import AiView from "../components/home/ai_view";
import AIRecommendationResult from "../components/home/AIRecommendationResult";

import Cart from "../pages/cart/Cart";
import Checkout from "../pages/checkout/Checkout";
import Payment from "../pages/payment/Payment";

import CardPayment from "../pages/payment/CardPayment";
import CODPayment from "../pages/payment/CODPayment";
import RefundPolicy from "../pages/refund/RefundPolicy";

import OrderSuccess from "../pages/order/OrderSuccess";
import MyOrders from "../pages/order/MyOrders";
import OrderDetails from "../pages/order/OrderDetails";
import OnlineRefund from "../pages/order/OnlineRefund";
import CancelOrder from "../pages/order/CancelOrder";

import Invoice from "../pages/invoice/Invoice";

// =====================================================
// AUTH
// =====================================================

import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import VerifyOtp from "../pages/auth/VerifyOtp";

// =====================================================
// ADMIN
// =====================================================

import Dashboard from "../pages/admin/Dashboard";
import Orders from "../pages/admin/Orders";
import AdminOrderDetails from "../pages/admin/OrderDetails";

// =====================================================
// CATEGORY
// =====================================================

import CategoryList from "../pages/admin/category/CategoryList";
import AddCategory from "../pages/admin/category/AddCategory";
import ViewCategory from "../pages/admin/category/ViewCategory";
import EditCategory from "../pages/admin/category/EditCategory";

// =====================================================
// PRODUCT
// =====================================================

import ProductList from "../pages/admin/product/ProductList";
import AddProduct from "../pages/admin/product/AddProduct";
import ViewProduct from "../pages/admin/ViewProduct";
import EditProduct from "../pages/admin/EditProduct";

// =====================================================
// BRAND
// =====================================================

import BrandList from "../pages/admin/brand/BrandList";
import AddBrand from "../pages/admin/brand/AddBrand";
import ViewBrand from "../pages/admin/brand/ViewBrand";
import EditBrand from "../pages/admin/brand/EditBrand";

// =====================================================
// INVENTORY
// =====================================================

import InventoryList from "../pages/admin/inventory/InventoryList";
import AddInventory from "../pages/admin/inventory/AddInventory";
import EditInventory from "../pages/admin/inventory/EditInventory";
import ViewInventory from "../pages/admin/inventory/ViewInventory";

// =====================================================
// CUSTOMER
// =====================================================

import CustomerList from "../pages/admin/customer/CustomerList";
import AddCustomer from "../pages/admin/customer/AddCustomer";
import ViewCustomer from "../pages/admin/customer/ViewCustomer";

// =====================================================
// TECHNICIAN
// =====================================================

import TechnicianList from "../pages/admin/technician/TechnicianList";
import AddTechnician from "../pages/admin/technician/AddTechnician";
import ViewTechnician from "../pages/admin/technician/ViewTechnician";
import EditTechnician from "../pages/admin/technician/EditTechnician";

// =====================================================
// SERVICE REQUESTS
// =====================================================

import ServiceRequestList from "../pages/admin/service/ServiceRequestList";

// =====================================================
// TECHNICIAN PANEL
// =====================================================

import TechnicianDashboard from "../pages/technician/TechnicianDashboard";
import MyAssignments from "../pages/technician/assignments/MyAssignments";

// =====================================================
// STORAGE HELPERS
// =====================================================

function getStoredJson(key) {
  try {
    const value = localStorage.getItem(key);

    if (!value) {
      return null;
    }

    return JSON.parse(value);
  } catch (error) {
    console.error(`Unable to read ${key}:`, error);

    localStorage.removeItem(key);

    return null;
  }
}

// =====================================================
// PROTECTED ROUTE
// =====================================================

function ProtectedRoute({ role }) {
  const location = useLocation();

  // ===================================================
  // ADMIN
  // ===================================================

  if (role === "admin") {
    const adminToken =
      localStorage.getItem("admin_token");

    const adminUser =
      getStoredJson("admin_user");

    if (!adminToken || !adminUser) {
      return (
        <Navigate
          to="/login"
          replace
          state={{
            from: location.pathname,
          }}
        />
      );
    }

    if (adminUser.role !== "admin") {
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");

      return (
        <Navigate
          to="/login"
          replace
          state={{
            from: location.pathname,
          }}
        />
      );
    }

    return <Outlet />;
  }

  // ===================================================
  // TECHNICIAN
  // ===================================================

  if (role === "technician") {
    const technicianToken =
      localStorage.getItem("technician_token");

    const technicianUser =
      getStoredJson("technician_user");

    if (
      !technicianToken ||
      !technicianUser
    ) {
      return (
        <Navigate
          to="/login"
          replace
          state={{
            from: location.pathname,
          }}
        />
      );
    }

    if (
      technicianUser.role !== "technician"
    ) {
      localStorage.removeItem(
        "technician_token"
      );

      localStorage.removeItem(
        "technician_user"
      );

      return (
        <Navigate
          to="/login"
          replace
          state={{
            from: location.pathname,
          }}
        />
      );
    }

    return <Outlet />;
  }

  // ===================================================
  // CUSTOMER
  // ===================================================

  if (role === "customer") {
    const customerToken =
      localStorage.getItem("token");

    const customerUser =
      getStoredJson("user");

    // -------------------------------------------------
    // NOT LOGGED IN
    // -------------------------------------------------

    if (
      !customerToken ||
      !customerUser
    ) {
      return (
        <Navigate
          to="/login"
          replace
          state={{
            from: location.pathname,
          }}
        />
      );
    }

    // -------------------------------------------------
    // ADMIN / TECHNICIAN CANNOT USE CUSTOMER ROUTES
    // -------------------------------------------------

    if (
      customerUser.role === "admin" ||
      customerUser.role === "technician"
    ) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      return (
        <Navigate
          to="/login"
          replace
          state={{
            from: location.pathname,
          }}
        />
      );
    }

    return <Outlet />;
  }

  return (
    <Navigate
      to="/"
      replace
    />
  );
}

// =====================================================
// APP ROUTER
// =====================================================

function AppRouter() {
  return (
    <BrowserRouter>

      <Routes>

        {/* =================================================
            PUBLIC WEBSITE
        ================================================== */}

        <Route element={<MainLayout />}>

          {/* =================================================
              HOME
          ================================================== */}

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/home"
            element={<Home />}
          />

          {/* =================================================
              CATEGORIES
          ================================================== */}

          <Route
            path="/categories"
            element={<Categories />}
          />

          {/* =================================================
              SHOP
          ================================================== */}

          <Route
            path="/shop"
            element={<Shop />}
          />

          {/* =================================================
              SERVICES
          ================================================== */}

          <Route
            path="/services"
            element={<Services />}
          />

          {/* -------------------------------------------------
              SERVICE REQUEST

              Public page
              Customer login requirement can be handled
              inside ServiceRequest if needed.
          ------------------------------------------------- */}

          <Route
            path="/services/request"
            element={<ServiceRequest />}
          />

          {/* =================================================
              CATEGORY PRODUCTS
          ================================================== */}

          <Route
            path="/category/:id"
            element={<CategoryProducts />}
          />

          {/* =================================================
              PRODUCT DETAILS
          ================================================== */}

          <Route
            path="/products/:id"
            element={<ProductDetailsPage />}
          />

          {/* =================================================
              AI RECOMMENDATION
          ================================================== */}

          <Route
            path="/ai-recommendation"
            element={<AiView />}
          />

          <Route
            path="/ai-recommendation/result"
            element={
              <AIRecommendationResult />
            }
          />

        </Route>

        {/* =================================================
            WHY CHOOSE DETAIL
        ================================================== */}

        <Route
          path="/why-choose/:slug"
          element={<WhyChooseDetail />}
        />

        {/* =================================================
            CUSTOMER / CHECKOUT
        ================================================== */}

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/payment"
          element={<Payment />}
        />

        <Route
          path="/payment/card"
          element={<CardPayment />}
        />

        <Route
          path="/payment/cod"
          element={<CODPayment />}
        />

        <Route
          path="/refund-policy"
          element={<RefundPolicy />}
        />

        <Route
          path="/order-success"
          element={<OrderSuccess />}
        />

        {/* =================================================
            CUSTOMER PROTECTED ROUTES
        ================================================== */}

        <Route
          element={
            <ProtectedRoute
              role="customer"
            />
          }
        >

          {/* =================================================
              MY ORDERS
          ================================================== */}

          <Route
            path="/my-orders"
            element={<MyOrders />}
          />

          {/* =================================================
              ORDER DETAILS
          ================================================== */}

          <Route
            path="/orders/:id"
            element={<OrderDetails />}
          />

          {/* =================================================
              ONLINE REFUND
          ================================================== */}

          <Route
            path="/orders/:id/refund"
            element={<OnlineRefund />}
          />

          {/* =================================================
              CANCEL ORDER
          ================================================== */}

          <Route
            path="/orders/:id/cancel"
            element={<CancelOrder />}
          />

          {/* =================================================
              INVOICE
          ================================================== */}

          <Route
            path="/invoice"
            element={<Invoice />}
          />

          {/* =================================================
              MY BOOKINGS
              
              IMPORTANT:
              This is now CUSTOMER PROTECTED.
              
              Without login:
              /services/bookings
                  ↓
              /login
              
              After login:
              /services/bookings
          ================================================== */}

          <Route
            path="/services/bookings"
            element={<MyBookings />}
          />

        </Route>

        {/* =================================================
            AUTH
        ================================================== */}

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

        {/* =================================================
            ADMIN PANEL
        ================================================== */}

        <Route
          element={
            <ProtectedRoute
              role="admin"
            />
          }
        >

          <Route
            element={<DashboardLayout />}
          >

            {/* =================================================
                DASHBOARD
            ================================================== */}

            <Route
              path="/admin/dashboard"
              element={<Dashboard />}
            />

            {/* =================================================
                ORDERS
            ================================================== */}

            <Route
              path="/admin/orders"
              element={<Orders />}
            />

            <Route
              path="/admin/orders/view/:id"
              element={
                <AdminOrderDetails />
              }
            />

            {/* =================================================
                CATEGORY
            ================================================== */}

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

            {/* =================================================
                PRODUCT
            ================================================== */}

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

            {/* =================================================
                BRAND
            ================================================== */}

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

            {/* =================================================
                INVENTORY
            ================================================== */}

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

            {/* =================================================
                CUSTOMERS
            ================================================== */}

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
                SERVICE REQUESTS
            ================================================== */}

            <Route
              path="/admin/service-requests"
              element={
                <ServiceRequestList />
              }
            />

            {/* =================================================
                TECHNICIANS
            ================================================== */}

            <Route
              path="/admin/technicians"
              element={<TechnicianList />}
            />

            <Route
              path="/admin/technicians/create"
              element={<AddTechnician />}
            />

            <Route
              path="/admin/technicians/view/:id"
              element={<ViewTechnician />}
            />

            <Route
              path="/admin/technicians/edit/:id"
              element={<EditTechnician />}
            />

          </Route>

        </Route>

        {/* =================================================
            TECHNICIAN PANEL
        ================================================== */}

        <Route
          element={
            <ProtectedRoute
              role="technician"
            />
          }
        >

          {/* =================================================
              TECHNICIAN DASHBOARD
          ================================================== */}

          <Route
            path="/technician/dashboard"
            element={
              <TechnicianDashboard />
            }
          />

          {/* =================================================
              ASSIGNMENTS
          ================================================== */}

          <Route
            path="/technician/assignments"
            element={
              <MyAssignments />
            }
          />

          {/* =================================================
              SCHEDULE
          ================================================== */}

          <Route
            path="/technician/schedule"
            element={
              <TechnicianDashboard />
            }
          />

          {/* =================================================
              SERVICE HISTORY
          ================================================== */}

          <Route
            path="/technician/service-history"
            element={
              <TechnicianDashboard />
            }
          />

          {/* =================================================
              NOTIFICATIONS
          ================================================== */}

          <Route
            path="/technician/notifications"
            element={
              <TechnicianDashboard />
            }
          />

          {/* =================================================
              PROFILE
          ================================================== */}

          <Route
            path="/technician/profile"
            element={
              <TechnicianDashboard />
            }
          />

        </Route>

        {/* =================================================
            FALLBACK
        ================================================== */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRouter;