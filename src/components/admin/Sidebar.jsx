import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";

import {
  Zap,
  LayoutGrid,
  Package,
  Plus,
  Tag,
  Award,
  Boxes,
  ShoppingBag,
  CreditCard,
  RotateCcw,
  Wrench,
  Users,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";


// =====================================================
// SIDEBAR NAVIGATION
// =====================================================

const nav = [
  // ===================================================
  // OVERVIEW
  // ===================================================

  {
    label: "Overview",
    collapsible: false,

    items: [
      {
        label: "Dashboard",
        icon: LayoutGrid,
        path: "/admin/dashboard",
      },
    ],
  },


  // ===================================================
  // CATALOG
  // ===================================================

  {
    label: "Catalog",
    collapsible: true,
    defaultOpen: true,

    items: [
      {
        label: "All Products",
        icon: Package,
        path: "/admin/products",
      },

      {
        label: "Add Product",
        icon: Plus,
        sub: true,
        path: "/admin/products/create",
      },

      {
        label: "All Categories",
        icon: Tag,
        path: "/admin/categories",
      },

      {
        label: "Add Category",
        icon: Plus,
        sub: true,
        path: "/admin/categories/create",
      },

      {
        label: "All Brands",
        icon: Award,
        path: "/admin/brands",
      },

      {
        label: "Add Brand",
        icon: Plus,
        sub: true,
        path: "/admin/brands/create",
      },

      {
        label: "Inventory",
        icon: Boxes,
        path: "/admin/inventories",
      },

      {
        label: "Customers",
        icon: Users,
        path: "/admin/customers",
      },
    ],
  },


  // ===================================================
  // SALES
  // ===================================================

  {
    label: "Sales",
    collapsible: true,
    defaultOpen: true,

    items: [
      // -------------------------------------------------
      // ORDERS
      // -------------------------------------------------

      {
        label: "Orders",
        icon: ShoppingBag,
        path: "/admin/orders",
      },

      // -------------------------------------------------
      // PAYMENTS
      // -------------------------------------------------

      {
        label: "Payments",
        icon: CreditCard,
        path: "/admin/payments-refunds?tab=payments",
      },

      // -------------------------------------------------
      // REFUNDS
      // -------------------------------------------------

      {
        label: "Refunds",
        icon: RotateCcw,
        path: "/admin/payments-refunds?tab=refunds",
      },
    ],
  },


  // ===================================================
  // SERVICES
  // ===================================================

  {
    label: "Services",
    collapsible: true,
    defaultOpen: false,

    items: [
      {
        label: "Service Requests",
        icon: Wrench,
        path: "/admin/service-requests",
      },

      {
        label: "Technicians",
        icon: Users,
        path: "/admin/technicians",
      },
    ],
  },


  // ===================================================
  // INSIGHTS
  // ===================================================

  {
    label: "Insights",
    collapsible: false,

    items: [
      {
        label: "Reports",
        icon: BarChart3,
        path: "/admin/reports",
      },
    ],
  },


  // ===================================================
  // SYSTEM
  // ===================================================

  {
    label: "System",
    collapsible: false,

    items: [
      {
        label: "Settings",
        icon: Settings,
        path: "/admin/settings",
      },
    ],
  },
];


// =====================================================
// ADMIN SIDEBAR
// =====================================================

export default function AdminSidebar() {
  const location = useLocation();

  const navigate = useNavigate();

  const [collapsed, setCollapsed] =
    useState(false);


  // ===================================================
  // OPEN GROUPS
  // ===================================================

  const [openGroups, setOpenGroups] =
    useState(() => {
      const initial = {};

      nav.forEach((group) => {
        if (group.collapsible) {
          initial[group.label] =
            !!group.defaultOpen;
        }
      });

      return initial;
    });


  // ===================================================
  // TOGGLE GROUP
  // ===================================================

  const toggleGroup = (label) => {
    setOpenGroups((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };


  // ===================================================
  // CHECK ACTIVE PATH
  // ===================================================

  const isActive = (path) => {
    if (!path) {
      return false;
    }

    // -------------------------------------------------
    // Separate pathname and query string
    // -------------------------------------------------

    const [pathname, search] =
      path.split("?");

    // -------------------------------------------------
    // Dashboard
    // -------------------------------------------------

    if (
      pathname === "/admin/dashboard"
    ) {
      return (
        location.pathname === pathname
      );
    }

    // -------------------------------------------------
    // Payments / Refunds
    // -------------------------------------------------

    if (
      pathname ===
      "/admin/payments-refunds"
    ) {
      return (
        location.pathname === pathname &&
        location.search ===
          (search
            ? `?${search}`
            : "")
      );
    }

    // -------------------------------------------------
    // Normal routes
    // -------------------------------------------------

    return (
      location.pathname === pathname ||
      location.pathname.startsWith(
        `${pathname}/`
      )
    );
  };


  // ===================================================
  // LOGOUT
  // ===================================================

  const handleLogout = () => {
    // -------------------------------------------------
    // Admin authentication
    // -------------------------------------------------

    localStorage.removeItem(
      "admin_token"
    );

    localStorage.removeItem(
      "admin_user"
    );


    // -------------------------------------------------
    // Customer authentication
    // -------------------------------------------------

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );


    // -------------------------------------------------
    // Technician authentication
    // -------------------------------------------------

    localStorage.removeItem(
      "technician_token"
    );

    localStorage.removeItem(
      "technician_user"
    );


    // -------------------------------------------------
    // Go to login
    // -------------------------------------------------

    navigate("/login", {
      replace: true,
    });
  };


  // ===================================================
  // RENDER
  // ===================================================

  return (
    <div
      style={{
        width: collapsed
          ? "64px"
          : "256px",

        height: "100vh",

        backgroundColor:
          "#ffffff",

        borderRight:
          "1px solid #e2e8f0",

        display: "flex",

        flexDirection:
          "column",

        transition:
          "width 200ms ease",

        boxSizing:
          "border-box",

        fontFamily:
          "inherit",

        overflow:
          "hidden",
      }}
    >

      {/* =================================================
          HEADER
      ================================================== */}

      <div
        style={{
          minHeight:
            "64px",

          padding:
            "16px",

          display:
            "flex",

          alignItems:
            "center",

          gap:
            "10px",

          borderBottom:
            "1px solid #f1f5f9",

          boxSizing:
            "border-box",

          position:
            "relative",
        }}
      >

        {/* =================================================
            LOGO
        ================================================== */}

        <div
          style={{
            width:
              "32px",

            height:
              "32px",

            borderRadius:
              "8px",

            backgroundColor:
              "#2563eb",

            display:
              "flex",

            alignItems:
              "center",

            justifyContent:
              "center",

            flexShrink:
              0,
          }}
        >

          <Zap
            style={{
              width:
                "16px",

              height:
                "16px",

              color:
                "#ffffff",
            }}
          />

        </div>


        {/* =================================================
            TITLE
        ================================================== */}

        {!collapsed && (
          <div
            style={{
              overflow:
                "hidden",

              whiteSpace:
                "nowrap",
            }}
          >

            <div
              style={{
                fontSize:
                  "14px",

                fontWeight:
                  700,

                color:
                  "#0f172a",
              }}
            >
              Admin Panel
            </div>


            <div
              style={{
                fontSize:
                  "10px",

                color:
                  "#94a3b8",
              }}
            >
              Molla IPS & Solar
            </div>

          </div>
        )}


        {/* =================================================
            COLLAPSE BUTTON
        ================================================== */}

        <button
          type="button"
          onClick={() =>
            setCollapsed(
              (prev) =>
                !prev
            )
          }
          title={
            collapsed
              ? "Expand sidebar"
              : "Collapse sidebar"
          }
          style={{
            marginLeft:
              "auto",

            width:
              "22px",

            height:
              "22px",

            borderRadius:
              "6px",

            border:
              "1px solid #e2e8f0",

            backgroundColor:
              "#ffffff",

            display:
              "flex",

            alignItems:
              "center",

            justifyContent:
              "center",

            cursor:
              "pointer",

            flexShrink:
              0,
          }}
        >

          {collapsed ? (
            <ChevronRight
              style={{
                width:
                  "12px",

                height:
                  "12px",

                color:
                  "#64748b",
              }}
            />
          ) : (
            <ChevronLeft
              style={{
                width:
                  "12px",

                height:
                  "12px",

                color:
                  "#64748b",
              }}
            />
          )}

        </button>

      </div>


      {/* =================================================
          NAVIGATION
      ================================================== */}

      <div
        className="sidebar-scroll"
        style={{
          flex:
            1,

          overflowY:
            "auto",

          overflowX:
            "hidden",

          padding:
            "12px 8px",
        }}
      >

        {nav.map((group) => {

          const groupOpen =
            group.collapsible
              ? openGroups[
                  group.label
                ]
              : true;


          return (
            <div
              key={
                group.label
              }
              style={{
                marginBottom:
                  "8px",
              }}
            >

              {/* =================================================
                  GROUP HEADER
              ================================================== */}

              {group.collapsible ? (

                <button
                  type="button"
                  onClick={() =>
                    toggleGroup(
                      group.label
                    )
                  }
                  title={
                    collapsed
                      ? group.label
                      : undefined
                  }
                  style={{
                    width:
                      "100%",

                    border:
                      "none",

                    backgroundColor:
                      "transparent",

                    cursor:
                      "pointer",

                    display:
                      "flex",

                    alignItems:
                      "center",

                    justifyContent:
                      collapsed
                        ? "center"
                        : "space-between",

                    padding:
                      collapsed
                        ? "8px"
                        : "8px 10px",

                    color:
                      "#64748b",

                    fontSize:
                      "11px",

                    fontWeight:
                      800,

                    textTransform:
                      "uppercase",

                    letterSpacing:
                      "0.04em",
                  }}
                >

                  {!collapsed && (
                    <span>
                      {
                        group.label
                      }
                    </span>
                  )}


                  {!collapsed && (
                    groupOpen ? (
                      <ChevronDown
                        size={
                          14
                        }
                      />
                    ) : (
                      <ChevronRight
                        size={
                          14
                        }
                      />
                    )
                  )}

                </button>

              ) : (

                !collapsed && (
                  <div
                    style={{
                      padding:
                        "8px 10px",

                      color:
                        "#94a3b8",

                      fontSize:
                        "11px",

                      fontWeight:
                        800,

                      textTransform:
                        "uppercase",

                      letterSpacing:
                        "0.04em",
                    }}
                  >
                    {
                      group.label
                    }
                  </div>
                )

              )}


              {/* =================================================
                  GROUP ITEMS
              ================================================== */}

              {groupOpen && (

                <div
                  style={{
                    display:
                      "flex",

                    flexDirection:
                      "column",

                    gap:
                      "3px",
                  }}
                >

                  {group.items.map(
                    (item) => {

                      const Icon =
                        item.icon;

                      const active =
                        isActive(
                          item.path
                        );


                      // =================================================
                      // ROUTED ITEM
                      // =================================================

                      if (
                        item.path
                      ) {

                        return (
                          <Link
                            key={
                              item.label
                            }
                            to={
                              item.path
                            }
                            title={
                              collapsed
                                ? item.label
                                : undefined
                            }
                            className="nav-item"
                            style={{
                              display:
                                "flex",

                              alignItems:
                                "center",

                              gap:
                                collapsed
                                  ? "0"
                                  : "10px",

                              justifyContent:
                                collapsed
                                  ? "center"
                                  : "flex-start",

                              padding:
                                collapsed
                                  ? "10px"
                                  : item.sub
                                  ? "8px 10px 8px 30px"
                                  : "10px",

                              borderRadius:
                                "8px",

                              textDecoration:
                                "none",

                              backgroundColor:
                                active
                                  ? "#eff6ff"
                                  : "transparent",

                              color:
                                active
                                  ? "#2563eb"
                                  : "#475569",

                              fontSize:
                                item.sub
                                  ? "13px"
                                  : "14px",

                              fontWeight:
                                active
                                  ? 700
                                  : 600,

                              transition:
                                "background-color 120ms ease, color 120ms ease",

                              whiteSpace:
                                "nowrap",
                            }}
                          >

                            <Icon
                              size={
                                item.sub
                                  ? 15
                                  : 18
                              }
                              strokeWidth={
                                active
                                  ? 2.5
                                  : 2
                              }
                            />


                            {!collapsed && (
                              <span>
                                {
                                  item.label
                                }
                              </span>
                            )}

                          </Link>
                        );
                      }


                      // =================================================
                      // NON-ROUTED ITEM
                      // =================================================

                      return (
                        <button
                          key={
                            item.label
                          }
                          type="button"
                          title={
                            collapsed
                              ? item.label
                              : undefined
                          }
                          className="nav-item"
                          style={{
                            width:
                              "100%",

                            display:
                              "flex",

                            alignItems:
                              "center",

                            gap:
                              collapsed
                                ? "0"
                                : "10px",

                            justifyContent:
                              collapsed
                                ? "center"
                                : "flex-start",

                            padding:
                              collapsed
                                ? "10px"
                                : item.sub
                                ? "8px 10px 8px 30px"
                                : "10px",

                            borderRadius:
                              "8px",

                            border:
                              "none",

                            backgroundColor:
                              "transparent",

                            color:
                              "#475569",

                            fontSize:
                              item.sub
                                ? "13px"
                                : "14px",

                            fontWeight:
                              600,

                            cursor:
                              "pointer",

                            fontFamily:
                              "inherit",

                            textAlign:
                              "left",

                            whiteSpace:
                              "nowrap",
                          }}
                        >

                          <Icon
                            size={
                              item.sub
                                ? 15
                                : 18
                            }
                          />


                          {!collapsed && (
                            <span>
                              {
                                item.label
                              }
                            </span>
                          )}

                        </button>
                      );
                    }
                  )}

                </div>
              )}

            </div>
          );
        })}

      </div>


      {/* =================================================
          LOGOUT
      ================================================== */}

      <div
        style={{
          padding:
            "10px 8px",

          borderTop:
            "1px solid #f1f5f9",
        }}
      >

        <button
          type="button"
          onClick={
            handleLogout
          }
          title={
            collapsed
              ? "Logout"
              : undefined
          }
          className="nav-item"
          style={{
            width:
              "100%",

            display:
              "flex",

            alignItems:
              "center",

            justifyContent:
              collapsed
                ? "center"
                : "flex-start",

            gap:
              collapsed
                ? "0"
                : "10px",

            padding:
              "10px",

            borderRadius:
              "8px",

            border:
              "none",

            backgroundColor:
              "transparent",

            color:
              "#64748b",

            fontSize:
              "14px",

            fontWeight:
              600,

            cursor:
              "pointer",

            fontFamily:
              "inherit",
          }}
        >

          <LogOut
            size={18}
          />

          {!collapsed && (
            <span>
              Logout
            </span>
          )}

        </button>

      </div>


      {/* =================================================
          INLINE STYLES
      ================================================== */}

      <style>
        {`
          .nav-item {
            transition:
              background-color 120ms ease,
              color 120ms ease;
          }

          .nav-item:hover {
            background-color:
              #f8fafc !important;

            color:
              #0f172a !important;
          }

          .sidebar-scroll::-webkit-scrollbar {
            width:
              6px;
          }

          .sidebar-scroll::-webkit-scrollbar-thumb {
            background-color:
              #e2e8f0;

            border-radius:
              3px;
          }

          .sidebar-scroll::-webkit-scrollbar-track {
            background-color:
              transparent;
          }
        `}
      </style>

    </div>
  );
}