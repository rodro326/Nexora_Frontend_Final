import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  ImageOff,
  Search,
  X,
} from "lucide-react";

function BrandList() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 900 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 900);

    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8003/api/brands"
      );

      setBrands(response.data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this Brand?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8003/api/brands/${id}`
      );

      alert("Brand deleted successfully!");

      fetchBrands();
    } catch (error) {
      console.error(error);
      alert("Failed to delete Brand!");
    }
  };

  // Search / Filter
  const filteredBrands = brands.filter((brand) => {
    const search = searchTerm.toLowerCase().trim();

    if (!search) return true;

    return (
      String(brand.id || "").toLowerCase().includes(search) ||
      String(brand.name || "").toLowerCase().includes(search) ||
      String(brand.slug || "").toLowerCase().includes(search)
    );
  });

  const clearSearch = () => {
    setSearchTerm("");
  };

  /* -------------------------- inline style tokens -------------------------- */

  const st = {
    page: {
      maxWidth: "1180px",
      margin: "0 auto",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },

    header: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "16px",
    },

    headerLeft: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      flex: 1,
      minWidth: "260px",
    },

    title: {
      fontSize: "26px",
      fontWeight: 800,
      color: "#0f172a",
      letterSpacing: "-0.01em",
      margin: 0,
    },

    subtitle: {
      fontSize: "14px",
      color: "#64748b",
      margin: 0,
      marginTop: "4px",
    },

    addBtn: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      padding: "11px 20px",
      borderRadius: "10px",
      backgroundColor: "#2563eb",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: 600,
      textDecoration: "none",
      flexShrink: 0,
      boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
      border: "none",
    },

    /* Search */

    searchWrapper: {
      position: "relative",
      width: "100%",
      maxWidth: "520px",
    },

    searchIcon: {
      position: "absolute",
      left: "14px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#94a3b8",
      pointerEvents: "none",
    },

    searchInput: {
      width: "100%",
      height: "42px",
      boxSizing: "border-box",
      padding: "0 42px 0 42px",
      borderRadius: "10px",
      border: "1px solid #e2e8f0",
      backgroundColor: "#ffffff",
      color: "#0f172a",
      fontSize: "14px",
      outline: "none",
      transition: "all 0.2s ease",
    },

    clearSearch: {
      position: "absolute",
      right: "10px",
      top: "50%",
      transform: "translateY(-50%)",
      width: "26px",
      height: "26px",
      borderRadius: "6px",
      border: "none",
      backgroundColor: "#f1f5f9",
      color: "#64748b",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      padding: 0,
    },

    searchResultText: {
      fontSize: "12px",
      color: "#64748b",
      margin: 0,
    },

    tableCard: {
      backgroundColor: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "16px",
      overflow: "hidden",
    },

    table: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: "14px",
    },

    th: {
      textAlign: "left",
      padding: "13px 16px",
      backgroundColor: "#f8fafc",
      borderBottom: "1px solid #e2e8f0",
      fontSize: "11px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.05em",
      color: "#94a3b8",
    },

    td: {
      padding: "14px 16px",
      borderBottom: "1px solid #f1f5f9",
      color: "#334155",
      verticalAlign: "middle",
    },

    thumb: {
      width: "48px",
      height: "48px",
      borderRadius: "10px",
      objectFit: "cover",
      backgroundColor: "#f1f5f9",
      display: "block",
    },

    idBadge: {
      fontWeight: 700,
      color: "#2563eb",
      fontSize: "13px",
    },

    nameText: {
      fontWeight: 600,
      color: "#0f172a",
    },

    statusBadge: (active) => ({
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "4px 12px",
      borderRadius: "9999px",
      fontSize: "12px",
      fontWeight: 700,
      backgroundColor: active ? "#ecfdf5" : "#fef2f2",
      color: active ? "#047857" : "#b91c1c",
    }),

    dot: (active) => ({
      width: "6px",
      height: "6px",
      borderRadius: "9999px",
      backgroundColor: active ? "#10b981" : "#ef4444",
    }),

    actionsRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "6px",
    },

    actionBtnBase: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "32px",
      height: "32px",
      borderRadius: "8px",
      border: "1px solid transparent",
      cursor: "pointer",
      textDecoration: "none",
    },

    viewBtn: {
      backgroundColor: "#f0f9ff",
      borderColor: "#bae6fd",
      color: "#0284c7",
    },

    editBtn: {
      backgroundColor: "#fffbeb",
      borderColor: "#fde68a",
      color: "#b45309",
    },

    deleteBtn: {
      backgroundColor: "#fef2f2",
      borderColor: "#fecaca",
      color: "#dc2626",
    },

    emptyWrap: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "60px 20px",
      textAlign: "center",
    },

    emptyTitle: {
      fontSize: "15px",
      fontWeight: 600,
      color: "#334155",
      margin: 0,
      marginTop: "12px",
    },

    emptyText: {
      fontSize: "13px",
      color: "#94a3b8",
      margin: 0,
      marginTop: "4px",
    },

    mobileList: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },

    mobileCard: {
      backgroundColor: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "14px",
      padding: "14px",
    },

    mobileTop: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },

    mobileBody: {
      flex: 1,
      minWidth: 0,
    },

    mobileName: {
      fontWeight: 700,
      fontSize: "14px",
      color: "#0f172a",
      margin: 0,
    },

    mobileMeta: {
      fontSize: "12px",
      color: "#64748b",
      margin: 0,
      marginTop: "2px",
    },

    mobileFooter: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: "12px",
      paddingTop: "12px",
      borderTop: "1px solid #f1f5f9",
    },
  };

  /* -------------------------- Loading -------------------------- */

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "80px 0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "15px",
            fontWeight: 600,
            color: "#475569",
          }}
        >
          <svg
            style={{
              width: "18px",
              height: "18px",
              color: "#94a3b8",
              animation: "spin 1s linear infinite",
            }}
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              style={{ opacity: 0.25 }}
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />

            <path
              style={{ opacity: 0.75 }}
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>

          Loading Brands...
        </div>
      </div>
    );
  }

  return (
    <div style={st.page}>
      {/* Header */}

      <div style={st.header}>
        <div style={st.headerLeft}>
          <div>
            <h1 style={st.title}>All Brands</h1>

            <p style={st.subtitle}>
              Manage all brands from here.
            </p>
          </div>

          {/* Search Bar */}

          <div style={st.searchWrapper}>
            <Search size={17} style={st.searchIcon} />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search brands by name, slug or ID..."
              style={st.searchInput}
            />

            {searchTerm && (
              <button
                type="button"
                onClick={clearSearch}
                style={st.clearSearch}
                aria-label="Clear search"
                title="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {searchTerm && (
            <p style={st.searchResultText}>
              Showing {filteredBrands.length} of {brands.length} brands
            </p>
          )}
        </div>

        <Link
          to="/admin/brands/create"
          style={st.addBtn}
        >
          <Plus size={16} />
          Add Brand
        </Link>
      </div>

      {/* Desktop */}

      {isDesktop ? (
        <div style={st.tableCard}>
          {filteredBrands.length === 0 ? (
            <div style={st.emptyWrap}>
              <ImageOff size={28} color="#cbd5e1" />

              <p style={st.emptyTitle}>
                {searchTerm
                  ? "No brands found"
                  : "No brands found"}
              </p>

              <p style={st.emptyText}>
                {searchTerm
                  ? "Try searching with a different brand name, slug or ID."
                  : "Add your first Brand to get started."}
              </p>
            </div>
          ) : (
            <table style={st.table}>
              <thead>
                <tr>
                  <th style={st.th}>SL</th>
                  <th style={st.th}>Brand ID</th>
                  <th style={st.th}>Logo</th>
                  <th style={st.th}>Brand Name</th>
                  <th style={st.th}>Slug</th>
                  <th style={st.th}>Status</th>
                  <th
                    style={{
                      ...st.th,
                      textAlign: "center",
                    }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredBrands.map((brand, index) => (
                  <tr key={brand.id}>
                    <td style={st.td}>
                      {index + 1}
                    </td>

                    <td
                      style={{
                        ...st.td,
                        ...st.idBadge,
                      }}
                    >
                      #{brand.id}
                    </td>

                    <td style={st.td}>
                      <img
                        src={
                          brand.image
                            ? `http://127.0.0.1:8003/uploads/brands/${brand.image}`
                            : "https://via.placeholder.com/60"
                        }
                        alt={brand.name}
                        style={st.thumb}
                      />
                    </td>

                    <td
                      style={{
                        ...st.td,
                        ...st.nameText,
                      }}
                    >
                      {brand.name}
                    </td>

                    <td style={st.td}>
                      {brand.slug}
                    </td>

                    <td style={st.td}>
                      <span
                        style={st.statusBadge(
                          Boolean(brand.status)
                        )}
                      >
                        <span
                          style={st.dot(
                            Boolean(brand.status)
                          )}
                        />

                        {brand.status
                          ? "Active"
                          : "Inactive"}
                      </span>
                    </td>

                    <td style={st.td}>
                      <div style={st.actionsRow}>
                        <Link
                          to={`/admin/brands/view/${brand.id}`}
                          style={{
                            ...st.actionBtnBase,
                            ...st.viewBtn,
                          }}
                          aria-label="View brand"
                          title="View"
                        >
                          <Eye size={14} />
                        </Link>

                        <Link
                          to={`/admin/brands/edit/${brand.id}`}
                          style={{
                            ...st.actionBtnBase,
                            ...st.editBtn,
                          }}
                          aria-label="Edit brand"
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </Link>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(brand.id)
                          }
                          style={{
                            ...st.actionBtnBase,
                            ...st.deleteBtn,
                          }}
                          aria-label="Delete brand"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : (
        /* Mobile */

        <div style={st.mobileList}>
          {filteredBrands.length === 0 ? (
            <div
              style={{
                ...st.tableCard,
                ...st.emptyWrap,
              }}
            >
              <ImageOff
                size={28}
                color="#cbd5e1"
              />

              <p style={st.emptyTitle}>
                No brands found
              </p>

              <p style={st.emptyText}>
                {searchTerm
                  ? "Try searching with a different brand name, slug or ID."
                  : "Add your first Brand to get started."}
              </p>
            </div>
          ) : (
            filteredBrands.map((brand) => (
              <div
                key={brand.id}
                style={st.mobileCard}
              >
                <div style={st.mobileTop}>
                  <img
                    src={
                      brand.image
                        ? `http://127.0.0.1:8003/uploads/brands/${brand.image}`
                        : "https://via.placeholder.com/60"
                    }
                    alt={brand.name}
                    style={st.thumb}
                  />

                  <div style={st.mobileBody}>
                    <p style={st.mobileName}>
                      {brand.name}
                    </p>

                    <p style={st.mobileMeta}>
                      {brand.slug}
                    </p>
                  </div>

                  <span
                    style={st.statusBadge(
                      Boolean(brand.status)
                    )}
                  >
                    <span
                      style={st.dot(
                        Boolean(brand.status)
                      )}
                    />

                    {brand.status
                      ? "Active"
                      : "Inactive"}
                  </span>
                </div>

                <div style={st.mobileFooter}>
                  <div>
                    <span style={st.idBadge}>
                      #{brand.id}
                    </span>
                  </div>

                  <div style={st.actionsRow}>
                    <Link
                      to={`/admin/brands/view/${brand.id}`}
                      style={{
                        ...st.actionBtnBase,
                        ...st.viewBtn,
                      }}
                      aria-label="View brand"
                      title="View"
                    >
                      <Eye size={14} />
                    </Link>

                    <Link
                      to={`/admin/brands/edit/${brand.id}`}
                      style={{
                        ...st.actionBtnBase,
                        ...st.editBtn,
                      }}
                      aria-label="Edit brand"
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        handleDelete(brand.id)
                      }
                      style={{
                        ...st.actionBtnBase,
                        ...st.deleteBtn,
                      }}
                      aria-label="Delete brand"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default BrandList;