import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Search, Eye, Pencil, Trash2, ImageOff } from "lucide-react";

function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this category?"
  );

  if (!confirmDelete) return;

  try {
    await axios.delete(
      `http://127.0.0.1:8003/api/categories/${id}`
    );

    alert("Category deleted successfully!");

    fetchCategories();

  } catch (error) {
    console.error(error);
    alert("Failed to delete category!");
  }
};

useEffect(() => {
  fetchCategories();
}, []);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8003/api/categories"
      );

      setCategories(response.data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const filteredCategories = categories.filter((category) =>
  category.name.toLowerCase().includes(search.toLowerCase()) ||
  category.slug.toLowerCase().includes(search.toLowerCase())
);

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
    },

    toolbar: {
      backgroundColor: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "16px",
      padding: "16px",
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "12px",
    },
    searchWrap: {
      position: "relative",
      flex: isDesktop ? "0 1 320px" : "1 1 100%",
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
      boxSizing: "border-box",
      padding: "10px 14px 10px 40px",
      borderRadius: "10px",
      border: "1px solid #e2e8f0",
      fontSize: "14px",
      color: "#334155",
      outline: "none",
    },
    countText: { fontSize: "13px", color: "#94a3b8", margin: 0 },

    tableCard: {
      backgroundColor: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "16px",
      overflow: "hidden",
    },
    table: { width: "100%", borderCollapse: "collapse", fontSize: "14px" },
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
    nameText: { fontWeight: 600, color: "#0f172a" },
    slugText: {
      fontFamily: "monospace",
      fontSize: "13px",
      color: "#64748b",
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

    mobileList: { display: "flex", flexDirection: "column", gap: "12px" },
    mobileCard: {
      backgroundColor: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "14px",
      padding: "14px",
    },
    mobileTop: { display: "flex", alignItems: "center", gap: "12px" },
    mobileBody: { flex: 1, minWidth: 0 },
    mobileName: {
      fontWeight: 700,
      fontSize: "14px",
      color: "#0f172a",
      margin: 0,
    },
    mobileSlug: {
      fontFamily: "monospace",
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
            className="animate-spin"
            style={{ width: "18px", height: "18px", color: "#94a3b8" }}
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
          Loading Categories...
        </div>
      </div>
    );
  }

  return (
    <div style={st.page}>
      {/* Header */}
      <div style={st.header}>
        <div>
          <h1 style={st.title}>All Categories</h1>
          <p style={st.subtitle}>Manage all categories from here.</p>
        </div>

        <Link to="/admin/categories/create" style={st.addBtn}>
          <Plus size={16} />
          Add Category
        </Link>
      </div>

      {/* Toolbar */}
      <div style={st.toolbar}>
        <div style={st.searchWrap}>
          <span style={st.searchIcon}>
            <Search size={15} />
          </span>
          <input
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={st.searchInput}
          />
        </div>
        <p style={st.countText}>
          Showing {filteredCategories.length} categories
        </p>
      </div>

      {/* Desktop table */}
      {isDesktop ? (
        <div style={st.tableCard}>
          {filteredCategories.length === 0 ? (
            <div style={st.emptyWrap}>
              <ImageOff size={28} color="#cbd5e1" />
              <p style={st.emptyTitle}>No categories found</p>
              <p style={st.emptyText}>
                Try a different search or add a new category.
              </p>
            </div>
          ) : (
            <table style={st.table}>
              <thead>
                <tr>
                  <th style={st.th}>SL</th>
                  <th style={st.th}>Category ID</th>
                  <th style={st.th}>Image</th>
                  <th style={st.th}>New column</th>
                  <th style={st.th}>Name</th>
                  <th style={st.th}>Slug</th>
                  <th style={st.th}>Status</th>
                  <th style={{ ...st.th, textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.map((category, index) => (
                  <tr key={category.id}>
                    <td style={st.td}>{index + 1}</td>
                    <td style={{ ...st.td, ...st.idBadge }}>
                      #{category.id}
                    </td>
                    <td style={st.td}>
                      <img
                        src={
                          category.image
                            ? `http://127.0.0.1:8003/uploads/categories/${category.image}`
                            : "https://via.placeholder.com/60"
                        }
                        alt={category.name}
                        style={st.thumb}
                      />
                    </td>
                    <td style={{ ...st.td, ...st.nameText }}>
                      {category.name}
                    </td>
                    <td style={{ ...st.td, ...st.slugText }}>
                      {category.slug}
                    </td>
                    <td style={st.td}>
                      <span style={st.statusBadge(Boolean(category.status))}>
                        <span style={st.dot(Boolean(category.status))} />
                        {category.status ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td style={st.td}>
                      <div style={st.actionsRow}>
                        <Link
                          to={`/admin/categories/view/${category.id}`}
                          style={{ ...st.actionBtnBase, ...st.viewBtn }}
                          aria-label="View category"
                          title="View"
                        >
                          <Eye size={14} />
                        </Link>
                        <Link
                          to={`/admin/categories/edit/${category.id}`}
                          style={{ ...st.actionBtnBase, ...st.editBtn }}
                          aria-label="Edit category"
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(category.id)}
                          style={{ ...st.actionBtnBase, ...st.deleteBtn }}
                          aria-label="Delete category"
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
        /* Mobile stacked cards */
        <div style={st.mobileList}>
          {filteredCategories.length === 0 ? (
            <div style={{ ...st.tableCard, ...st.emptyWrap }}>
              <ImageOff size={28} color="#cbd5e1" />
              <p style={st.emptyTitle}>No categories found</p>
              <p style={st.emptyText}>
                Try a different search or add a new category.
              </p>
            </div>
          ) : (
            filteredCategories.map((category) => (
              <div key={category.id} style={st.mobileCard}>
                <div style={st.mobileTop}>
                  <img
                    src={
                      category.image
                        ? `http://127.0.0.1:8003/uploads/categories/${category.image}`
                        : "https://via.placeholder.com/60"
                    }
                    alt={category.name}
                    style={st.thumb}
                  />
                  <div style={st.mobileBody}>
                    <p style={st.mobileName}>{category.name}</p>
                    <p style={st.mobileSlug}>{category.slug}</p>
                  </div>
                  <span style={st.statusBadge(Boolean(category.status))}>
                    <span style={st.dot(Boolean(category.status))} />
                    {category.status ? "Active" : "Inactive"}
                  </span>
                </div>

                <div style={st.mobileFooter}>
                  <span style={st.idBadge}>#{category.id}</span>
                  <div style={st.actionsRow}>
                    <Link
                      to={`/admin/categories/view/${category.id}`}
                      style={{ ...st.actionBtnBase, ...st.viewBtn }}
                      aria-label="View category"
                      title="View"
                    >
                      <Eye size={14} />
                    </Link>
                    <Link
                      to={`/admin/categories/edit/${category.id}`}
                      style={{ ...st.actionBtnBase, ...st.editBtn }}
                      aria-label="Edit category"
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(category.id)}
                      style={{ ...st.actionBtnBase, ...st.deleteBtn }}
                      aria-label="Delete category"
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

export default CategoryList;