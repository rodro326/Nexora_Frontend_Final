import { Link } from "react-router-dom";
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
  ShieldCheck,
  Users,
  BarChart3,
  PieChart,
  Settings,
  LogOut,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const nav = [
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

{
  label: "Add Customer",
  icon: Plus,
  sub: true,
  path: "/admin/customers/create",
},
    ],
  },
  {
    label: "Sales",
    collapsible: true,
    defaultOpen: false,
    items: [
      { label: "Orders", icon: ShoppingBag },
      { label: "Payments", icon: CreditCard },
      { label: "Refunds", icon: RotateCcw },
    ],
  },
  {
    label: "Services",
    collapsible: true,
    defaultOpen: false,
    items: [
      { label: "Service Requests", icon: Wrench },
      { label: "Warranty", icon: ShieldCheck },
    {
  label: "Technicians",
  icon: Users,
  path: "/admin/technicians",
},
    ],
  },
  {
    label: "Insights",
    collapsible: false,
    items: [
      { label: "Reports", icon: BarChart3 },
      { label: "Analytics", icon: PieChart },
    ],
  },
  {
    label: "System",
    collapsible: false,
    items: [{ label: "Settings", icon: Settings }],
  },
];

export default function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openGroups, setOpenGroups] = useState(() => {
    const initial = {};
    nav.forEach((group) => {
      if (group.collapsible) initial[group.label] = !!group.defaultOpen;
    });
    return initial;
  });

  const toggleGroup = (label) => {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <div
      style={{
        width: collapsed ? "64px" : "256px",
        height: "100vh",
        backgroundColor: "#ffffff",
        borderRight: "1px solid #e2e8f0",
        display: "flex",
        flexDirection: "column",
        transition: "width 200ms ease",
        boxSizing: "border-box",
        fontFamily: "inherit",
        overflow: "hidden",
      }}
    >
      <style>{`
        .nav-item {
          transition: background-color 120ms ease, color 120ms ease;
        }
        .nav-item:hover {
          background-color: #f8fafc;
          color: #0f172a;
        }
        .group-label-btn:hover {
          color: #1e293b;
        }
        .sidebar-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .sidebar-scroll::-webkit-scrollbar-thumb {
          background-color: #e2e8f0;
          border-radius: 3px;
        }
      `}</style>

      {/* Logo / header row */}
      <div
        style={{
          minHeight: "64px",
          padding: "16px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          borderBottom: "1px solid #f1f5f9",
          boxSizing: "border-box",
          position: "relative",
        }}
      >
        <div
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
          <Zap style={{ width: "16px", height: "16px", color: "#ffffff" }} />
        </div>
        {!collapsed && (
          <div style={{ overflow: "hidden", whiteSpace: "nowrap" }}>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>
              Admin Panel
            </div>
            <div style={{ fontSize: "10px", color: "#94a3b8" }}>Molla IPS & Solar</div>
          </div>
        )}

        <button
          onClick={() => setCollapsed((prev) => !prev)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          style={{
            marginLeft: "auto",
            width: "22px",
            height: "22px",
            borderRadius: "6px",
            border: "1px solid #e2e8f0",
            backgroundColor: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          {collapsed ? (
            <ChevronRight style={{ width: "12px", height: "12px", color: "#64748b" }} />
          ) : (
            <ChevronLeft style={{ width: "12px", height: "12px", color: "#64748b" }} />
          )}
        </button>
      </div>

      {/* Navigation */}
      <div
        className="sidebar-scroll"
        style={{
          flex: 1,
          overflowY: "auto",
          paddingTop: "12px",
          paddingBottom: "12px",
        }}
      >
        {nav.map((group) => {
          const isOpen = group.collapsible ? openGroups[group.label] : true;

          return (
            <div key={group.label} style={{ marginBottom: "4px" }}>
              {group.collapsible ? (
                <button
                  className="group-label-btn"
                  onClick={() => toggleGroup(group.label)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: collapsed ? "6px 16px" : "6px 16px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "10px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "#94a3b8",
                  }}
                >
                  {!collapsed && <span>{group.label}</span>}
                  {!collapsed && (
                    <ChevronDown
                      style={{
                        width: "11px",
                        height: "11px",
                        transform: isOpen ? "rotate(0deg)" : "rotate(-90deg)",
                        transition: "transform 150ms ease",
                      }}
                    />
                  )}
                </button>
              ) : (
                !collapsed && (
                  <div
                    style={{
                      padding: "6px 16px",
                      fontSize: "10px",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "#94a3b8",
                    }}
                  >
                    {group.label}
                  </div>
                )
              )}

              {isOpen &&
                group.items
                  .filter((item) => !(collapsed && item.sub))
                  .map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
  
  key={item.label}
  to={item.path || "#"}
  className="nav-item"
                        title={collapsed ? item.label : undefined}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: item.sub ? "10px" : "12px",
                          margin: "0 8px",
                          marginLeft: item.sub && !collapsed ? `${8 + 20}px` : "8px",
                          padding: item.sub ? "6px 12px" : "6px 12px",
                          borderRadius: "8px",
                          textDecoration: "none",
                          fontSize: item.sub ? "12px" : "14px",
                          color: item.active
                            ? "#2563eb"
                            : item.sub
                            ? "#64748b"
                            : "#334155",
                          fontWeight: item.active ? 600 : 400,
                          backgroundColor: item.active
                            ? "#eff6ff"
                            : item.hovered
                            ? "#f8fafc"
                            : "transparent",
                          boxSizing: "border-box",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                        }}
                      >
                        <Icon
                          style={{
                            width: item.sub ? "12px" : "16px",
                            height: item.sub ? "12px" : "16px",
                            color: item.active
                              ? "#2563eb"
                              : item.sub
                              ? "#cbd5e1"
                              : "#94a3b8",
                            flexShrink: 0,
                          }}
                        />
                        {!collapsed && <span>{item.label}</span>}
                     </Link>
                    );
                  })}
            </div>
          );
        })}
      </div>

      {/* Bottom section */}
      <div
        style={{
          borderTop: "1px solid #f1f5f9",
          padding: "12px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "8px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "8px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontSize: "12px",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            A
          </div>
          {!collapsed && (
            <div style={{ overflow: "hidden", whiteSpace: "nowrap" }}>
              <div style={{ fontSize: "12px", fontWeight: 600, color: "#1e293b" }}>
                Admin User
              </div>
              <div style={{ fontSize: "10px", color: "#94a3b8" }}>admin@molla.com</div>
            </div>
          )}
        </div>

        <a
          href="#"
          className="nav-item"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "8px 12px",
            borderRadius: "8px",
            fontSize: "14px",
            color: "#ef4444",
            textDecoration: "none",
            marginTop: "4px",
          }}
        >
          <LogOut style={{ width: "15px", height: "15px", flexShrink: 0 }} />
          {!collapsed && <span>Logout</span>}
        </a>
      </div>
    </div>
  );
}