import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8003/api",

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});


// =====================================================
// ADD CORRECT AUTH TOKEN TO EVERY REQUEST
// =====================================================

api.interceptors.request.use(
  (config) => {

    // ===================================================
    // CHECK REQUEST URL
    // ===================================================

    const url = config.url || "";


    // ===================================================
    // ADMIN API
    // ===================================================

    if (url.startsWith("/admin/")) {

      const adminToken =
        localStorage.getItem("admin_token");

      if (adminToken) {

        config.headers.Authorization =
          `Bearer ${adminToken}`;

      }

      return config;
    }


    // ===================================================
    // TECHNICIAN API
    // ===================================================

    if (
      url.startsWith("/technician/") ||
      url.includes("/technician")
    ) {

      const technicianToken =
        localStorage.getItem("technician_token");

      if (technicianToken) {

        config.headers.Authorization =
          `Bearer ${technicianToken}`;

      }

      return config;
    }


    // ===================================================
    // CUSTOMER API
    // ===================================================

    const customerToken =
      localStorage.getItem("token");

    if (customerToken) {

      config.headers.Authorization =
        `Bearer ${customerToken}`;

    }


    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);


// =====================================================
// HANDLE 401 RESPONSE
// =====================================================

api.interceptors.response.use(

  (response) => {
    return response;
  },

  (error) => {

    if (error.response?.status === 401) {

      console.error(
        "API Authentication Failed:",
        error.config?.url
      );

    }

    return Promise.reject(error);
  }
);


export default api;