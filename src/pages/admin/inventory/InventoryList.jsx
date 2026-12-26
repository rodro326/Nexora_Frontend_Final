import { useEffect, useState } from "react";
import axios from "axios";
import { ImageOff, Search } from "lucide-react";

function InventoryList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined"
      ? window.innerWidth >= 900
      : true
  );

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 900);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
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

      const productList = response.data.data || [];

      // Product ID ascending order
      productList.sort((a, b) => a.id - b.id);

      setProducts(productList);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStockStatus = (stock) => {
    const quantity = Number(stock || 0);

    if (quantity === 0) {
      return "Out of Stock";
    }

    if (quantity <= 10) {
      return "Low Stock";
    }

    return "In Stock";
  };

  const getStatusStyle = (status) => {
    if (status === "Out of Stock") {
      return {
        backgroundColor: "#fef2f2",
        color: "#b91c1c",
      };
    }

    if (status === "Low Stock") {
      return {
        backgroundColor: "#fffbeb",
        color: "#b45309",
      };
    }

    return {
      backgroundColor: "#ecfdf5",
      color: "#047857",
    };
  };

  const getDotColor = (status) => {
    if (status === "Out of Stock") {
      return "#ef4444";
    }

    if (status === "Low Stock") {
      return "#f59e0b";
    }

    return "#10b981";
  };

  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase().trim();

    const name =
      product.name?.toLowerCase() || "";

    const SKU =
      product.SKU?.toLowerCase() || "";

    const id =
      String(product.id);

    const status =
      getStockStatus(product.stock).toLowerCase();

    return (
      name.includes(search) ||
      SKU.includes(search) ||
      id.includes(search) ||
      status.includes(search)
    );
  });

  const getImageUrl = (image) => {
    if (!image) {
      return null;
    }

    if (image.startsWith("http")) {
      return image;
    }

    return `http://127.0.0.1:8003/uploads/products/${image}`;
  };

  const styles = {
    page: {
      maxWidth: "1180px",
      margin: "0 auto",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },

    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },

    title: {
      fontSize: "26px",
      fontWeight: 800,
      color: "#0f172a",
      margin: 0,
    },

    subtitle: {
      fontSize: "14px",
      color: "#64748b",
      margin: "4px 0 0",
    },

    searchWrap: {
      position: "relative",
      width: "100%",
      maxWidth: "360px",
    },

    searchIcon: {
      position: "absolute",
      left: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#94a3b8",
    },

    searchInput: {
      width: "100%",
      boxSizing: "border-box",
      padding: "10px 12px 10px 38px",
      borderRadius: "10px",
      border: "1px solid #e2e8f0",
      fontSize: "14px",
      color: "#334155",
      outline: "none",
      backgroundColor: "#ffffff",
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
      padding: "12px 16px",
      borderBottom: "1px solid #f1f5f9",
      color: "#334155",
      verticalAlign: "middle",
    },

    productImage: {
      width: "46px",
      height: "46px",
      borderRadius: "8px",
      objectFit: "cover",
      border: "1px solid #e2e8f0",
      backgroundColor: "#f8fafc",
    },

    imagePlaceholder: {
      width: "46px",
      height: "46px",
      borderRadius: "8px",
      border: "1px solid #e2e8f0",
      backgroundColor: "#f8fafc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#94a3b8",
    },

    productName: {
      fontWeight: 600,
      color: "#0f172a",
    },

    SKU: {
      fontSize: "13px",
      fontWeight: 600,
      color: "#64748b",
    },

    stock: {
      fontSize: "15px",
      fontWeight: 800,
      color: "#0f172a",
    },

    status: (status) => ({
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "4px 11px",
      borderRadius: "999px",
      fontSize: "12px",
      fontWeight: 700,
      ...getStatusStyle(status),
    }),

    dot: (status) => ({
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      backgroundColor: getDotColor(status),
    }),

    empty: {
      padding: "60px 20px",
      textAlign: "center",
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

    mobileImage: {
      width: "55px",
      height: "55px",
      borderRadius: "9px",
      objectFit: "cover",
      border: "1px solid #e2e8f0",
      backgroundColor: "#f8fafc",
    },

    mobileInfo: {
      flex: 1,
      minWidth: 0,
    },

    mobileName: {
      margin: 0,
      fontSize: "14px",
      fontWeight: 700,
      color: "#0f172a",
    },

    mobileSKU: {
      margin: "4px 0 0",
      fontSize: "12px",
      color: "#64748b",
    },

    mobileFooter: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: "12px",
      paddingTop: "12px",
      borderTop: "1px solid #f1f5f9",
    },

    mobileStock: {
      margin: 0,
      fontSize: "18px",
      fontWeight: 800,
      color: "#0f172a",
    },

    mobileStockLabel: {
      margin: 0,
      fontSize: "11px",
      color: "#94a3b8",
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
            fontSize: "15px",
            fontWeight: 600,
            color: "#475569",
          }}
        >
          Loading Inventory...
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Inventory List
          </h1>

          <p style={styles.subtitle}>
            Monitor product stock from here.
          </p>
        </div>
      </div>

      {/* Search */}
      <div style={styles.searchWrap}>
        <Search
          size={16}
          style={styles.searchIcon}
        />

        <input
          type="text"
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          placeholder="Search product, Product SKU, ID or stock status..."
          style={styles.searchInput}
        />
      </div>

      {/* Desktop */}
      {isDesktop ? (
        <div style={styles.tableCard}>
          {filteredProducts.length === 0 ? (
            <div style={styles.empty}>
              <ImageOff
                size={28}
                color="#cbd5e1"
              />

              <p
                style={{
                  margin: "12px 0 4px",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#334155",
                }}
              >
                No products found
              </p>

              <p
                style={{
                  margin: 0,
                  fontSize: "13px",
                  color: "#94a3b8",
                }}
              >
                Try another search.
              </p>
            </div>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>
                    SL
                  </th>
 <th style={styles.th}>
                    Product ID 
                  </th>


                  <th style={styles.th}>
                    Image
                  </th>

                  <th style={styles.th}>
                    Product Name
                  </th>

                  <th style={styles.th}>
                    Product SKU
                  </th>

                  <th style={styles.th}>
                    Current Stock
                  </th>

                  <th style={styles.th}>
                    Stock Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map(
                  (product, index) => {
                    const status =
                      getStockStatus(
                        product.stock
                      );

                    const imageUrl =
                      getImageUrl(
                        product.image
                      );

                    return (
                      <tr key={product.id}>
                        {/* SL */}
                        <td style={styles.td}>
                          {index + 1}
                        </td>

                        {/* Product ID */}
                        <td style={styles.td}>
                          <span
                            style={{
                              fontWeight: 700,
                              color: "#2563eb",
                            }}
                          >
                            #{product.id}
                          </span>
                        </td>

                        {/* Image */}
                        <td style={styles.td}>
                          {imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={product.name}
                              style={
                                styles.productImage
                              }
                            />
                          ) : (
                            <div
                              style={
                                styles.imagePlaceholder
                              }
                            >
                              <ImageOff
                                size={18}
                              />
                            </div>
                          )}
                        </td>

                        {/* Product Name */}
                        <td style={styles.td}>
                          <span
                            style={
                              styles.productName
                            }
                          >
                            {product.name}
                          </span>
                        </td>

                        {/* SKU */}
                        <td style={styles.td}>
                          <span
                            style={styles.SKU}
                          >
                            {product.SKU || "-"}
                          </span>
                        </td>

                        {/* Current Stock */}
                        <td style={styles.td}>
                          <span
                            style={styles.stock}
                          >
                            {product.stock ?? 0}
                          </span>
                        </td>

                        {/* Stock Status */}
                        <td style={styles.td}>
                          <span
                            style={
                              styles.status(
                                status
                              )
                            }
                          >
                            <span
                              style={
                                styles.dot(
                                  status
                                )
                              }
                            />

                            {status}
                          </span>
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          )}
        </div>
      ) : (
        /* Mobile */
        <div style={styles.mobileList}>
          {filteredProducts.length === 0 ? (
            <div
              style={{
                ...styles.tableCard,
                ...styles.empty,
              }}
            >
              <ImageOff
                size={28}
                color="#cbd5e1"
              />

              <p
                style={{
                  margin: "12px 0 4px",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#334155",
                }}
              >
                No products found
              </p>

              <p
                style={{
                  margin: 0,
                  fontSize: "13px",
                  color: "#94a3b8",
                }}
              >
                Try another search.
              </p>
            </div>
          ) : (
            filteredProducts.map((product) => {
              const status =
                getStockStatus(
                  product.stock
                );

              const imageUrl =
                getImageUrl(
                  product.image
                );

              return (
                <div
                  key={product.id}
                  style={styles.mobileCard}
                >
                  <div
                    style={styles.mobileTop}
                  >
                    {/* Image */}
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={product.name}
                        style={
                          styles.mobileImage
                        }
                      />
                    ) : (
                      <div
                        style={{
                          ...styles.mobileImage,
                          display: "flex",
                          alignItems: "center",
                          justifyContent:
                            "center",
                        }}
                      >
                        <ImageOff
                          size={20}
                          color="#94a3b8"
                        />
                      </div>
                    )}

                    {/* Product Info */}
                    <div
                      style={
                        styles.mobileInfo
                      }
                    >
                      <p
                        style={
                          styles.mobileName
                        }
                      >
                        {product.name}
                      </p>

                      <p
                        style={
                          styles.mobileSKU
                        }
                      >
                        #{product.id} ·{" "}
                        {product.SKU || "-"}
                      </p>
                    </div>

                    {/* Status */}
                    <span
                      style={
                        styles.status(status)
                      }
                    >
                      <span
                        style={
                          styles.dot(status)
                        }
                      />

                      {status}
                    </span>
                  </div>

                  {/* Stock */}
                  <div
                    style={
                      styles.mobileFooter
                    }
                  >
                    <div>
                      <p
                        style={
                          styles.mobileStockLabel
                        }
                      >
                        Current Stock
                      </p>

                      <p
                        style={
                          styles.mobileStock
                        }
                      >
                        {product.stock ?? 0}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

export default InventoryList;