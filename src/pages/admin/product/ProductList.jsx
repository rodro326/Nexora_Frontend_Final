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

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 900 : true
  );

  useEffect(() => {
    const onResize = () => {
      setIsDesktop(window.innerWidth >= 900);
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8003/api/products"
      );

      setProducts(response.data.data || []);

// productData.sort((a, b) => a.id - b.id);

// setProducts(productData);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8003/api/products/${id}`
      );

      alert("Product deleted successfully!");

      fetchProducts();
    } catch (error) {
      console.error(error);
      alert("Failed to delete product!");
    }
  };

  /*
   * Search products by:
   * - Product name
   * - Product ID
   * - Category name
   * - Brand name
   */
  const filteredProducts = products.filter((product) => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return true;

    const productName = product.name?.toLowerCase() || "";
    const productId = String(product.id || "").toLowerCase();
    const categoryName =
      product.category?.name?.toLowerCase() || "";
    const brandName =
      product.brand?.name?.toLowerCase() || "";

    return (
      productName.includes(search) ||
      productId.includes(search) ||
      categoryName.includes(search) ||
      brandName.includes(search)
    );
  });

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

    /* ---------------- SEARCH BAR ---------------- */

    searchWrapper: {
      position: "relative",
      width: "100%",
    },

    searchBox: {
      position: "relative",
      width: "100%",
      maxWidth: "100%",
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
      height: "46px",
      boxSizing: "border-box",
      padding: "0 44px 0 42px",
      border: "1px solid #e2e8f0",
      borderRadius: "10px",
      backgroundColor: "#ffffff",
      color: "#0f172a",
      fontSize: "14px",
      outline: "none",
      transition: "all 0.2s ease",
      boxShadow: "0 1px 2px rgba(15, 23, 42, 0.03)",
    },

    clearSearchBtn: {
      position: "absolute",
      right: "10px",
      top: "50%",
      transform: "translateY(-50%)",
      width: "28px",
      height: "28px",
      border: "none",
      borderRadius: "7px",
      backgroundColor: "#f1f5f9",
      color: "#64748b",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
    },

    searchInfo: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "12px",
      flexWrap: "wrap",
      marginTop: "2px",
    },

    resultText: {
      fontSize: "13px",
      color: "#64748b",
      margin: 0,
    },

    /* ---------------- TABLE ---------------- */

    tableCard: {
      backgroundColor: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "16px",
      overflow: "hidden",
    },

    tableScroll: {
      width: "100%",
      overflowX: "auto",
    },

    table: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: "14px",
      minWidth: "1050px",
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

    priceText: {
      fontWeight: 700,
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
      gap: "10px",
      marginTop: "12px",
      paddingTop: "12px",
      borderTop: "1px solid #f1f5f9",
    },
  };

  /* ---------------- LOADING ---------------- */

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
            style={{
              width: "18px",
              height: "18px",
              color: "#94a3b8",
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

          Loading Products...
        </div>
      </div>
    );
  }

  return (
    <div style={st.page}>

      {/* ---------------- HEADER ---------------- */}

      <div style={st.header}>
        <div>
          <h1 style={st.title}>All Products</h1>

          <p style={st.subtitle}>
            Manage all products from here.
          </p>
        </div>

        <Link
          to="/admin/products/create"
          style={st.addBtn}
        >
          <Plus size={16} />
          Add Product
        </Link>
      </div>

      {/* ---------------- SEARCH BAR ---------------- */}

      <div style={st.searchWrapper}>
        <div style={st.searchBox}>
          <Search
            size={18}
            style={st.searchIcon}
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products by name, ID, category or brand..."
            style={st.searchInput}
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              style={st.clearSearchBtn}
              aria-label="Clear search"
              title="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Search result information */}
        <div style={st.searchInfo}>
          <p style={st.resultText}>
            {searchTerm
              ? `Showing ${filteredProducts.length} of ${products.length} products`
              : `${products.length} products`}
          </p>
        </div>
      </div>

      {/* ---------------- DESKTOP TABLE ---------------- */}

      {isDesktop ? (
        <div style={st.tableCard}>
          {filteredProducts.length === 0 ? (
            <div style={st.emptyWrap}>
              <Search size={28} color="#cbd5e1" />

              <p style={st.emptyTitle}>
                {searchTerm
                  ? "No matching products found"
                  : "No products found"}
              </p>

              <p style={st.emptyText}>
                {searchTerm
                  ? "Try searching with another product name, ID, category or brand."
                  : "Add your first product to get started."}
              </p>
            </div>
          ) : (
            <div style={st.tableScroll}>
              <table style={st.table}>
                <thead>
                  <tr>
                    <th style={st.th}>SL</th>
                    <th style={st.th}>Product ID</th>
                    <th style={st.th}>Image</th>
                    <th style={st.th}>Product</th>
                    <th style={st.th}>Category</th>
                    <th style={st.th}>Brand</th>
                    <th style={st.th}>Price</th>
                    <th style={st.th}>Stock</th>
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
                  {filteredProducts.map((product, index) => (
                    <tr key={product.id}>
                      {/* SL */}
                      <td style={st.td}>
                        {index + 1}
                      </td>

                      {/* Product ID */}
                      <td
                        style={{
                          ...st.td,
                          ...st.idBadge,
                        }}
                      >
                        #{product.id}
                      </td>

                      {/* Image */}
                      <td style={st.td}>
                        <img
                          src={
                            product.image
                              ? `http://127.0.0.1:8003/uploads/products/${product.image}`
                              : "https://via.placeholder.com/60"
                          }
                          alt={product.name}
                          style={st.thumb}
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://via.placeholder.com/60";
                          }}
                        />
                      </td>

                      {/* Product */}
                      <td
                        style={{
                          ...st.td,
                          ...st.nameText,
                        }}
                      >
                        {product.name}
                      </td>

                      {/* Category */}
                      <td style={st.td}>
                        {product.category?.name || "-"}
                      </td>

                      {/* Brand */}
                      <td style={st.td}>
                        {product.brand?.name || "-"}
                      </td>

                      {/* Price */}
                      <td
                        style={{
                          ...st.td,
                          ...st.priceText,
                        }}
                      >
                        ৳ {product.price}
                      </td>

                      {/* Stock */}
                      <td style={st.td}>
                        {product.stock}
                      </td>

                      {/* Status */}
                      <td style={st.td}>
                        <span
                          style={st.statusBadge(
                            Boolean(product.status)
                          )}
                        >
                          <span
                            style={st.dot(
                              Boolean(product.status)
                            )}
                          />

                          {product.status
                            ? "Active"
                            : "Inactive"}
                        </span>
                      </td>

                      {/* Actions */}
                      <td style={st.td}>
                        <div style={st.actionsRow}>
                          <Link
                            to={`/admin/products/view/${product.id}`}
                            style={{
                              ...st.actionBtnBase,
                              ...st.viewBtn,
                            }}
                            aria-label="View product"
                            title="View"
                          >
                            <Eye size={14} />
                          </Link>

                          <Link
                            to={`/admin/products/edit/${product.id}`}
                            style={{
                              ...st.actionBtnBase,
                              ...st.editBtn,
                            }}
                            aria-label="Edit product"
                            title="Edit"
                          >
                            <Pencil size={14} />
                          </Link>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(product.id)
                            }
                            style={{
                              ...st.actionBtnBase,
                              ...st.deleteBtn,
                            }}
                            aria-label="Delete product"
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
            </div>
          )}
        </div>
      ) : (

        /* ---------------- MOBILE CARDS ---------------- */

        <div style={st.mobileList}>
          {filteredProducts.length === 0 ? (
            <div
              style={{
                ...st.tableCard,
                ...st.emptyWrap,
              }}
            >
              <Search
                size={28}
                color="#cbd5e1"
              />

              <p style={st.emptyTitle}>
                {searchTerm
                  ? "No matching products found"
                  : "No products found"}
              </p>

              <p style={st.emptyText}>
                {searchTerm
                  ? "Try another search."
                  : "Add your first product to get started."}
              </p>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                style={st.mobileCard}
              >
                {/* Mobile Top */}
                <div style={st.mobileTop}>
                  <img
                    src={
                      product.image
                        ? `http://127.0.0.1:8003/uploads/products/${product.image}`
                        : "https://via.placeholder.com/60"
                    }
                    alt={product.name}
                    style={st.thumb}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://via.placeholder.com/60";
                    }}
                  />

                  <div style={st.mobileBody}>
                    <p style={st.mobileName}>
                      {product.name}
                    </p>

                    <p style={st.mobileMeta}>
                      {product.category?.name || "-"}

                      {product.brand?.name
                        ? ` · ${product.brand.name}`
                        : ""}
                    </p>
                  </div>

                  <span
                    style={st.statusBadge(
                      Boolean(product.status)
                    )}
                  >
                    <span
                      style={st.dot(
                        Boolean(product.status)
                      )}
                    />

                    {product.status
                      ? "Active"
                      : "Inactive"}
                  </span>
                </div>

                {/* Mobile Footer */}
                <div style={st.mobileFooter}>
                  <div>
                    <span style={st.idBadge}>
                      #{product.id}
                    </span>

                    <span
                      style={{
                        ...st.priceText,
                        marginLeft: "10px",
                      }}
                    >
                      ৳ {product.price}
                    </span>

                    <span
                      style={{
                        ...st.mobileMeta,
                        marginLeft: "10px",
                      }}
                    >
                      Stock: {product.stock}
                    </span>
                  </div>

                  <div style={st.actionsRow}>
                    <Link
                      to={`/admin/products/view/${product.id}`}
                      style={{
                        ...st.actionBtnBase,
                        ...st.viewBtn,
                      }}
                      aria-label="View product"
                      title="View"
                    >
                      <Eye size={14} />
                    </Link>

                    <Link
                      to={`/admin/products/edit/${product.id}`}
                      style={{
                        ...st.actionBtnBase,
                        ...st.editBtn,
                      }}
                      aria-label="Edit product"
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        handleDelete(product.id)
                      }
                      style={{
                        ...st.actionBtnBase,
                        ...st.deleteBtn,
                      }}
                      aria-label="Delete product"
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

export default ProductList;