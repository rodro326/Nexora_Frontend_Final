import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8003/api",

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },

  withCredentials: false,
});


// =====================================================
// GET TOKENS
// =====================================================

const getAdminToken = () => {
  return localStorage.getItem("admin_token");
};

const getTechnicianToken = () => {
  return localStorage.getItem("technician_token");
};

const getCustomerToken = () => {
  return localStorage.getItem("token");
};


// =====================================================
// API TYPE CHECK
// =====================================================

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


// =====================================================
// CUSTOMER PROTECTED API
// =====================================================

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
  ];

  return protectedRoutes.some((route) => {
    return (
      url === route ||
      url.startsWith(`${route}/`)
    );
  });
};


// =====================================================
// PUBLIC API
// =====================================================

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
    "/reviews",
  ];

  return publicRoutes.some((route) => {
    return (
      url === route ||
      url.startsWith(`${route}/`)
    );
  });
};


// =====================================================
// REQUEST INTERCEPTOR
// =====================================================

api.interceptors.request.use(
  (config) => {

    const url = config.url || "";

    // Make sure headers exist
    config.headers = config.headers || {};


    // =================================================
    // REMOVE ANY OLD AUTHORIZATION HEADER
    // =================================================

    delete config.headers.Authorization;


    // =================================================
    // PUBLIC API
    // =================================================

    if (isPublicApi(url)) {
      return config;
    }


    // =================================================
    // ADMIN API
    // =================================================

    if (isAdminApi(url)) {

      const adminToken = getAdminToken();

      if (adminToken) {
        config.headers.Authorization =
          `Bearer ${adminToken}`;
      }

      return config;
    }


    // =================================================
    // TECHNICIAN API
    // =================================================

    if (isTechnicianApi(url)) {

      const technicianToken =
        getTechnicianToken();

      if (technicianToken) {
        config.headers.Authorization =
          `Bearer ${technicianToken}`;
      }

      return config;
    }


    // =================================================
    // CUSTOMER API
    // =================================================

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
          "AUTHORIZATION HEADER ADDED"
        );

      } else {

        console.warn(
          "NO CUSTOMER TOKEN FOUND"
        );

      }

      return config;
    }


    // =================================================
    // DEFAULT
    // =================================================

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);


// =====================================================
// RESPONSE INTERCEPTOR
// =====================================================

api.interceptors.response.use(

  (response) => {
    return response;
  },

  (error) => {

    const status =
      error.response?.status;

    const url =
      error.config?.url || "";


    // =================================================
    // 401
    // =================================================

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
        "Customer Token:",
        localStorage.getItem("token")
      );
    }


    // =================================================
    // 403
    // =================================================

    if (status === 403) {

      console.error(
        "API Permission Denied:",
        url
      );
    }


    // =================================================
    // 404
    // =================================================

    if (status === 404) {

      console.error(
        "API Route Not Found:",
        url
      );
    }


    // =================================================
    // 500+
    // =================================================

    if (status >= 500) {

      console.error(
        "API Server Error:",
        url,
        error.response?.data
      );
    }


    return Promise.reject(error);
  }
);


export default api;