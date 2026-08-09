import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function ViewProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    fetchProduct();
  }, []);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8003/api/products/${id}`
      );

      setProduct(response.data.data);

    } catch (error) {
      console.error(error);
    }
  };

  const parseSpecifications = (specifications) => {
    if (!specifications) return [];

    let value = specifications;

    if (typeof value === "string") {
      try {
        value = JSON.parse(value);
      } catch (error) {
        return [];
      }
    }

    if (Array.isArray(value)) {
      return value
        .map((item) => [item?.key ?? item?.name, item?.value])
        .filter(([key, val]) => key !== undefined && val !== undefined);
    }

    if (typeof value === "object") {
      return Object.entries(value);
    }

    return [];
  };

  const formatPrice = (value) =>
    value === undefined || value === null || value === ""
      ? null
      : `৳ ${Number(value).toLocaleString("en-BD")}`;

  /* -------------------------- inline style tokens -------------------------- */
  const st = {
    page: {
      maxWidth: "1040px",
      margin: "0 auto",
      padding: isDesktop ? "32px 24px" : "20px 16px",
      display: "flex",
      flexDirection: "column",
      gap: "24px",
      boxSizing: "border-box",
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
      alignItems: "center",
      gap: "14px",
      minWidth: 0,
    },
    backBtn: {
      width: "40px",
      height: "40px",
      minWidth: "40px",
      borderRadius: "9999px",
      border: "1px solid #e2e8f0",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      flexShrink: 0,
    },
    titleRow: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" },
    title: {
      fontSize: "22px",
      fontWeight: 700,
      color: "#0f172a",
      letterSpacing: "-0.01em",
      margin: 0,
    },
    badge: (active) => ({
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "5px 12px",
      borderRadius: "9999px",
      fontSize: "12px",
      fontWeight: 600,
      backgroundColor: active ? "#ecfdf5" : "#f1f5f9",
      color: active ? "#047857" : "#64748b",
    }),
    dot: (active) => ({
      width: "6px",
      height: "6px",
      borderRadius: "9999px",
      backgroundColor: active ? "#10b981" : "#94a3b8",
    }),
    editBtnHeader: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "11px 22px",
      borderRadius: "10px",
      backgroundColor: "#0f172a",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: 600,
      border: "none",
      cursor: "pointer",
      whiteSpace: "nowrap",
      flexShrink: 0,
      boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
    },

    mainCard: {
      backgroundColor: "#ffffff",
      borderRadius: "20px",
      boxShadow: "0 1px 3px rgba(15,23,42,0.06), 0 10px 30px -18px rgba(15,23,42,0.18)",
      overflow: "hidden",
      display: "grid",
      gridTemplateColumns: isDesktop ? "2fr 3fr" : "1fr",
      gap: isDesktop ? "40px" : "24px",
      padding: isDesktop ? "36px" : "20px",
      alignItems: "stretch",
    },
    imageWrap: {
      width: "100%",
      height: "100%",
      minHeight: isDesktop ? undefined : "260px",
      aspectRatio: isDesktop ? undefined : "1 / 1",
      borderRadius: "16px",
      overflow: "hidden",
      backgroundColor: "#f8fafc",
      border: "1px solid #e2e8f0",
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    },
    placeholderWrap: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      color: "#cbd5e1",
    },

    detailsCol: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-start",
      minWidth: 0,
    },
    nameRow: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: "12px",
    },
    productName: {
      fontSize: isDesktop ? "28px" : "22px",
      fontWeight: 800,
      color: "#0f172a",
      letterSpacing: "-0.01em",
      lineHeight: 1.2,
      margin: 0,
      wordBreak: "break-word",
    },
    featuredBadge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "5px 12px",
      borderRadius: "9999px",
      backgroundColor: "#fffbeb",
      color: "#b45309",
      fontSize: "12px",
      fontWeight: 700,
      flexShrink: 0,
    },
    priceRow: {
      display: "flex",
      alignItems: "flex-end",
      gap: "12px",
      marginTop: "18px",
      flexWrap: "wrap",
    },
    price: {
      fontSize: isDesktop ? "36px" : "28px",
      fontWeight: 800,
      color: "#0f172a",
      letterSpacing: "-0.01em",
      margin: 0,
    },
    strikePrice: {
      fontSize: "16px",
      fontWeight: 500,
      color: "#94a3b8",
      textDecoration: "line-through",
      paddingBottom: "4px",
    },

    infoGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "12px",
      marginTop: "24px",
      paddingTop: "24px",
      borderTop: "1px solid #f1f5f9",
    },
    infoCard: {
      backgroundColor: "#f8fafc",
      borderRadius: "12px",
      padding: "14px 16px",
    },
    infoLabel: {
      fontSize: "11px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      color: "#94a3b8",
      margin: 0,
    },
    infoValue: {
      fontSize: "14px",
      fontWeight: 600,
      color: "#334155",
      marginTop: "5px",
      wordBreak: "break-word",
    },

    sectionCard: {
      backgroundColor: "#ffffff",
      borderRadius: "20px",
      boxShadow: "0 1px 3px rgba(15,23,42,0.06), 0 10px 30px -18px rgba(15,23,42,0.18)",
      padding: isDesktop ? "32px 36px" : "20px",
    },
    sectionHeading: {
      fontSize: "12px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      color: "#94a3b8",
      margin: 0,
    },
    sectionText: {
      fontSize: "15px",
      lineHeight: 1.7,
      color: "#475569",
      marginTop: "10px",
    },
    sectionGap: { marginTop: "28px" },

    tableWrap: {
      marginTop: "18px",
      borderRadius: "14px",
      border: "1px solid #e2e8f0",
      overflow: "hidden",
    },
    table: { width: "100%", borderCollapse: "collapse", fontSize: "14px" },
    th: {
      textAlign: "left",
      padding: "12px 18px",
      backgroundColor: "#f8fafc",
      fontSize: "11px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      color: "#94a3b8",
    },
    td: {
      padding: "13px 18px",
      borderTop: "1px solid #f1f5f9",
      color: "#334155",
    },
    tdKey: { fontWeight: 600, color: "#334155" },

    footer: {
      display: "flex",
      flexDirection: isDesktop ? "row" : "column-reverse",
      justifyContent: "flex-end",
      gap: "12px",
      paddingBottom: "8px",
    },
    backFooterBtn: {
      padding: "12px 26px",
      borderRadius: "10px",
      border: "1px solid #e2e8f0",
      backgroundColor: "#ffffff",
      color: "#334155",
      fontSize: "14px",
      fontWeight: 600,
      cursor: "pointer",
      width: isDesktop ? "auto" : "100%",
    },
    editFooterBtn: {
      padding: "12px 26px",
      borderRadius: "10px",
      border: "none",
      backgroundColor: "#0f172a",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: 600,
      cursor: "pointer",
      width: isDesktop ? "auto" : "100%",
    },
  };

  if (!product) {
    return (
      <div
        style={{
          display: "flex",
          minHeight: "60vh",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "14px",
            fontWeight: 500,
            color: "#64748b",
          }}
        >
          <svg
            style={{ width: "16px", height: "16px", color: "#94a3b8" }}
            className="animate-spin"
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
          Loading product details...
        </div>
      </div>
    );
  }

  const specRows = parseSpecifications(product.specifications);
  const discountPrice = formatPrice(product.discountPrice);
  const regularPrice = formatPrice(product.price);
  const isActive =
    product.status === "active" || product.status === "Active" || product.status === 1;
  const isFeatured = Boolean(product.featured ?? product.isFeatured);

  return (
    <div style={st.page}>
      {/* Header */}
      <div style={st.header}>
        <div style={st.headerLeft}>
          <button
            type="button"
            onClick={() => navigate(-1)}
            style={st.backBtn}
            aria-label="Go back"
          >
            <svg
              style={{ width: "16px", height: "16px" }}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#64748b"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div style={st.titleRow}>
            <h1 style={st.title}>Product Details</h1>
            <span style={st.badge(isActive)}>
              <span style={st.dot(isActive)} />
              {isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/admin/products/${id}/edit`)}
          style={st.editBtnHeader}
        >
          <svg
            style={{ width: "15px", height: "15px" }}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
          Edit Product
        </button>
      </div>

      {/* Main card */}
      <div style={st.mainCard}>
        <div style={st.imageWrap}>
          {product.image ? (
            <img
  src={
    product.image
      ? `http://127.0.0.1:8003/uploads/products/${product.image}`
      : "https://via.placeholder.com/500x500"
  }
  alt={product.name}
  style={st.image}
/>
          ) : (
            <div style={st.placeholderWrap}>
              <svg
                style={{ width: "48px", height: "48px" }}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M14 8h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span style={{ fontSize: "12px", fontWeight: 500 }}>
                No image available
              </span>
            </div>
          )}
        </div>

        <div style={st.detailsCol}>
          <div style={st.nameRow}>
            <h2 style={st.productName}>{product.name}</h2>
            {isFeatured && (
              <span style={st.featuredBadge}>
                <svg
                  style={{ width: "12px", height: "12px" }}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.287 3.959c.3.921-.755 1.688-1.538 1.118l-3.367-2.448a1 1 0 00-1.176 0l-3.367 2.448c-.783.57-1.838-.197-1.538-1.118l1.287-3.96a1 1 0 00-.364-1.117L2.062 9.386c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.958z" />
                </svg>
                Featured
              </span>
            )}
          </div>

          <div style={st.priceRow}>
            <p style={st.price}>{discountPrice ?? regularPrice ?? "—"}</p>
            {discountPrice && regularPrice && (
              <span style={st.strikePrice}>{regularPrice}</span>
            )}
          </div>

          <div style={st.infoGrid}>
            <div style={st.infoCard}>
              <p style={st.infoLabel}>SKU</p>
              <p style={{ ...st.infoValue, fontFamily: "monospace" }}>
                {product.sku ?? "—"}
              </p>
            </div>
            <div style={st.infoCard}>
              <p style={st.infoLabel}>Stock</p>
              <p style={st.infoValue}>{product.stock ?? "—"}</p>
            </div>
            <div style={st.infoCard}>
              <p style={st.infoLabel}>Brand</p>
              <p style={st.infoValue}>{product.brand?.name ?? "—"}</p>
            </div>
            <div style={st.infoCard}>
              <p style={st.infoLabel}>Category</p>
              <p style={st.infoValue}>{product.category?.name ?? "—"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Description card */}
      <div style={st.sectionCard}>
        <div>
          <p style={st.sectionHeading}>Short Description</p>
          <p style={st.sectionText}>
            {product.shortDescription || "No short description available."}
          </p>
        </div>
        <div style={st.sectionGap}>
          <p style={st.sectionHeading}>Description</p>
          <p style={st.sectionText}>
            {product.description || "No full description available."}
          </p>
        </div>
      </div>

      {/* Specifications card */}
      <div style={st.sectionCard}>
        <p style={st.sectionHeading}>Specifications</p>

        {specRows.length === 0 ? (
          <p style={{ ...st.sectionText, color: "#94a3b8" }}>
            No specifications available.
          </p>
        ) : (
          <div style={st.tableWrap}>
            <table style={st.table}>
              <thead>
                <tr>
                  <th style={st.th}>Key</th>
                  <th style={st.th}>Value</th>
                </tr>
              </thead>
              <tbody>
                {specRows.map(([key, value]) => (
                  <tr key={key}>
                    <td style={{ ...st.td, ...st.tdKey }}>{key}</td>
                    <td style={st.td}>{String(value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer buttons */}
      <div style={st.footer}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={st.backFooterBtn}
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => navigate(`/admin/products/${id}/edit`)}
          style={st.editFooterBtn}
        >
          Edit Product
        </button>
      </div>
    </div>
  );
}

export default ViewProduct;