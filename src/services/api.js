import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8003/api",

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },

  withCredentials: false,
});

// Get tokens

const getAdminToken = () => {
  return localStorage.getItem("admin_token");
};

const getTechnicianToken = () => {
  return localStorage.getItem("technician_token");
};

const getCustomerToken = () => {
  return localStorage.getItem("token");
};

// API type check

const isAdminApi = (url) => {
  return (
    url.startsWith("/admin/") ||
    url === "/admin"
  );
};

const isTechnicianApi = (url) => {
  return (
    url.startsWith("/technician/") ||
    url.startsWith("/technicians/")
  );
};

// Customer protected API

const isCustomerProtectedApi = (url) => {
  const protectedRoutes = [
    "/customer/",
    "/customers/",
    "/orders",
    "/cart",
    "/wishlist",
    "/profile",
    "/notifications",
    "/payments",
    "/addresses",
    "/service-bookings",
    "/reviews",
    
  ];

  return protectedRoutes.some((route) => {
    return (
      url === route ||
      url.startsWith(`${route}/`)
    );
  });
};

// Public API

const isPublicApi = (url) => {
  const publicRoutes = [
    "/products",
    "/product",

    "/brands",
    "/brand",

    "/categories",
    "/category",

    "/services",
    "/service",

    "/ai",
    "/ai-recommendation",
    "/recommendation",

    "/login",
    "/register",
    "/auth/",
    "/forgot-password",
    "/reset-password",

    "/banners",
    "/settings",
  ];

  return publicRoutes.some((route) => {
    return (
      url === route ||
      url.startsWith(`${route}/`)
    );
  });
};

// Request interceptor

api.interceptors.request.use(
  (config) => {
    const url = config.url || "";

    // Make sure headers exist

    config.headers = config.headers || {};

    // Remove old Authorization header

    delete config.headers.Authorization;

    // Public API

    if (isPublicApi(url)) {
      return config;
    }

    // Admin API

    if (isAdminApi(url)) {
      const adminToken = getAdminToken();

      console.log("ADMIN API:", url);
      console.log("ADMIN TOKEN:", adminToken);

      if (adminToken) {
        config.headers.Authorization =
          `Bearer ${adminToken}`;

        console.log(
          "ADMIN AUTHORIZATION HEADER ADDED:",
          config.headers.Authorization
        );
      } else {
        console.warn(
          "NO ADMIN TOKEN FOUND"
        );
      }

      return config;
    }

    // Technician API

    if (isTechnicianApi(url)) {
      const technicianToken =
        getTechnicianToken();

      console.log(
        "TECHNICIAN API:",
        url
      );

      console.log(
        "TECHNICIAN TOKEN:",
        technicianToken
      );

      if (technicianToken) {
        config.headers.Authorization =
          `Bearer ${technicianToken}`;

        console.log(
          "TECHNICIAN AUTHORIZATION HEADER ADDED"
        );
      } else {
        console.warn(
          "NO TECHNICIAN TOKEN FOUND"
        );
      }

      return config;
    }

    // Customer API

    if (isCustomerProtectedApi(url)) {
      const customerToken =
        getCustomerToken();

      console.log(
        "CUSTOMER API:",
        url
      );

      console.log(
        "CUSTOMER TOKEN:",
        customerToken
      );

      if (customerToken) {
        config.headers.Authorization =
          `Bearer ${customerToken}`;

        console.log(
          "CUSTOMER AUTHORIZATION HEADER ADDED"
        );
      } else {
        console.warn(
          "NO CUSTOMER TOKEN FOUND"
        );
      }

      return config;
    }

    // Default

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor

api.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    const status =
      error.response?.status;

    const url =
      error.config?.url || "";

    // 401 Unauthorized

    if (status === 401) {
      console.error(
        "API Authentication Failed:",
        url
      );

      console.error(
        "Authorization Header:",
        error.config?.headers?.Authorization
      );

      console.error(
        "Admin Token:",
        localStorage.getItem("admin_token")
      );

      console.error(
        "Technician Token:",
        localStorage.getItem("technician_token")
      );

      console.error(
        "Customer Token:",
        localStorage.getItem("token")
      );

      console.error(
        "Server Response:",
        error.response?.data
      );
    }

    // 403 Forbidden

    if (status === 403) {
      console.error(
        "API Permission Denied:",
        url
      );

      console.error(
        "Server Response:",
        error.response?.data
      );
    }

    // 404 Not Found

    if (status === 404) {
      console.error(
        "API Route Not Found:",
        url
      );

      console.error(
        "Server Response:",
        error.response?.data
      );
    }

    // 422 Validation Error

    if (status === 422) {
      console.error(
        "API Validation Error:",
        url
      );

      console.error(
        "Validation Response:",
        error.response?.data
      );
    }

    // 500+ Server Error

    if (status >= 500) {
      console.error(
        "API Server Error:",
        url
      );

      console.error(
        "Server Response:",
        error.response?.data
      );
    }

    return Promise.reject(error);
  }
);

export default api;