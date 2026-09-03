import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  Zap,
  LayoutGrid,
  Package,
  Tag,
  Award,
  Boxes,
  ShoppingBag,
  CreditCard,
  RotateCcw,
  Wrench,
  Users,
  Settings,
} from "lucide-react";

const nav = [
  {
    label: "Overview",
    items: [
      {
        label: "Dashboard",
        icon: LayoutGrid,
        path: "/admin/dashboard",
      },
    ],
  },

  {
    label: "Catalog",
    items: [
      {
        label: "All Products",
        icon: Package,
        path: "/admin/products",
      },
      {
        label: "All Categories",
        icon: Tag,
        path: "/admin/categories",
      },
      {
        label: "All Brands",
        icon: Award,
        path: "/admin/brands",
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

  {
    label: "Sales",
    items: [
      {
        label: "Orders",
        icon: ShoppingBag,
        path: "/admin/orders",
      },
      {
        label: "Payments",
        icon: CreditCard,
        path: "/admin/payments-refunds?tab=payments",
      },
      {
        label: "Refunds",
        icon: RotateCcw,
        path: "/admin/refunds",
      },
    ],
  },

  {
    label: "Services",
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

  {
    label: "System",
    items: [
      {
        label: "Settings",
        icon: Settings,
        path: "/admin/settings",
      },
    ],
  },
];

export default function AdminSidebar() {
  const location = useLocation();

  const isActive = (path) => {
    if (!path) {
      return false;
    }

    const [pathname, search] = path.split("?");

    if (pathname === "/admin/dashboard") {
      return location.pathname === pathname;
    }

    if (pathname === "/admin/payments-refunds") {
      return (
        location.pathname === pathname &&
        location.search === (search ? `?${search}` : "")
      );
    }

    return (
      location.pathname === pathname ||
      location.pathname.startsWith(`${pathname}/`)
    );
  };

  return (
    <div
      className="admin-sidebar"
      style={{
        width: "256px",
        height: "100vh",
        minWidth: "256px",
        backgroundColor: "#ffffff",
        borderRight: "1px solid #e2e8f0",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        fontFamily: "inherit",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {/* Header */}
      <div
        className="admin-sidebar-header"
        style={{
          minHeight: "64px",
          padding: "16px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          borderBottom: "1px solid #f1f5f9",
          boxSizing: "border-box",
        }}
      >
        {/* Logo */}
        <div
          className="admin-sidebar-logo"
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "8px",
            backgroundColor: "#2563eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Zap
            style={{
              width: "16px",
              height: "16px",
              color: "#ffffff",
            }}
          />
        </div>

        {/* Title */}
        <div
          className="admin-sidebar-title"
          style={{
            overflow: "hidden",
            whiteSpace: "nowrap",
          }}
        >
          <div
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "#0f172a",
            }}
          >
            Admin Panel
          </div>

          <div
            style={{
              fontSize: "10px",
              color: "#94a3b8",
            }}
          >
            Molla IPS & Solar
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div
        className="sidebar-scroll"
        style={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          padding: "12px 8px",
          boxSizing: "border-box",
        }}
      >
        {nav.map((group) => (
          <div
            key={group.label}
            className="sidebar-group"
            style={{
              marginBottom: "8px",
            }}
          >
            {/* Group title */}
            <div
              className="sidebar-group-title"
              style={{
                padding: "8px 10px",
                color: "#94a3b8",
                fontSize: "11px",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              {group.label}
            </div>

            {/* Group items */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "3px",
              }}
            >
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);

                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    className="nav-item"
                    title={item.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      justifyContent: "flex-start",
                      padding: "10px",
                      borderRadius: "8px",
                      textDecoration: "none",
                      backgroundColor: active
                        ? "#eff6ff"
                        : "transparent",
                      color: active
                        ? "#2563eb"
                        : "#475569",
                      fontSize: "14px",
                      fontWeight: active
                        ? 700
                        : 600,
                      transition:
                        "background-color 120ms ease, color 120ms ease",
                      whiteSpace: "nowrap",
                      boxSizing: "border-box",
                      minHeight: "40px",
                    }}
                  >
                    <Icon
                      className="nav-icon"
                      size={18}
                      strokeWidth={active ? 2.5 : 2}
                    />

                    <span className="nav-label">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Styles */}
      <style>
        {`
          .nav-item {
            transition:
              background-color 120ms ease,
              color 120ms ease;
          }

          .nav-item:hover {
            background-color: #f8fafc !important;
            color: #0f172a !important;
          }

          .sidebar-scroll::-webkit-scrollbar {
            width: 6px;
          }

          .sidebar-scroll::-webkit-scrollbar-thumb {
            background-color: #e2e8f0;
            border-radius: 3px;
          }

          .sidebar-scroll::-webkit-scrollbar-track {
            background-color: transparent;
          }

          /*
           * Mobile sidebar
           */
          @media (max-width: 768px) {
            .admin-sidebar {
              width: 72px !important;
              min-width: 72px !important;
            }

            .admin-sidebar-header {
              min-height: 64px !important;
              height: 64px !important;
              padding: 12px !important;
              justify-content: center !important;
            }

            .admin-sidebar-title {
              display: none !important;
            }

            .admin-sidebar-logo {
              width: 36px !important;
              height: 36px !important;
            }

            .sidebar-scroll {
              padding: 10px 8px !important;
            }

            .sidebar-group {
              margin-bottom: 10px !important;
            }

            .sidebar-group-title {
              display: none !important;
            }

            .nav-item {
              width: 56px !important;
              height: 48px !important;
              min-height: 48px !important;
              padding: 0 !important;
              margin: 0 auto !important;
              justify-content: center !important;
              gap: 0 !important;
              border-radius: 10px !important;
            }

            .nav-label {
              display: none !important;
            }

            .nav-icon {
              width: 20px !important;
              height: 20px !important;
            }
          }

          /*
           * Very small phones
           */
          @media (max-width: 480px) {
            .admin-sidebar {
              width: 64px !important;
              min-width: 64px !important;
            }

            .sidebar-scroll {
              padding: 8px 5px !important;
            }

            .nav-item {
              width: 50px !important;
              height: 46px !important;
              min-height: 46px !important;
            }
          }
        `}
      </style>
    </div>
  );
}