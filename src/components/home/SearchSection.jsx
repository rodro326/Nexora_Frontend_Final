import { useEffect, useState } from "react";
import axios from "axios";
import { Search, Package, Tag, Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://127.0.0.1:8003";

export default function SearchSection() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // =====================================================
  // FETCH PRODUCTS
  // =====================================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          `${API_BASE}/api/products`
        );

        const data = response.data;

        let productList = [];

        if (Array.isArray(data)) {
          productList = data;
        } else if (Array.isArray(data?.data)) {
          productList = data.data;
        } else if (Array.isArray(data?.products)) {
          productList = data.products;
        }

        setProducts(productList);
      } catch (error) {
        console.error(
          "Failed to load products:",
          error
        );
      }
    };

    fetchProducts();
  }, []);

  // =====================================================
  // FETCH BRANDS
  // =====================================================

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await axios.get(
          `${API_BASE}/api/brands`
        );

        const data = response.data;

        let brandList = [];

        if (Array.isArray(data)) {
          brandList = data;
        } else if (Array.isArray(data?.data)) {
          brandList = data.data;
        } else if (Array.isArray(data?.brands)) {
          brandList = data.brands;
        }

        setBrands(brandList);
      } catch (error) {
        console.error(
          "Failed to load brands:",
          error
        );
      }
    };

    fetchBrands();
  }, []);

  // =====================================================
  // FETCH CATEGORIES
  // =====================================================

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          `${API_BASE}/api/categories`
        );

        const data = response.data;

        let categoryList = [];

        if (Array.isArray(data)) {
          categoryList = data;
        } else if (Array.isArray(data?.data)) {
          categoryList = data.data;
        } else if (Array.isArray(data?.categories)) {
          categoryList = data.categories;
        }

        setCategories(categoryList);
      } catch (error) {
        console.error(
          "Failed to load categories:",
          error
        );
      }
    };

    fetchCategories();
  }, []);

  // =====================================================
  // SEARCH RESULTS
  // =====================================================

  const searchText = search.trim().toLowerCase();

  const matchedProducts =
    searchText.length > 0
      ? products
          .filter((product) => {
            const name =
              product.name?.toLowerCase() || "";

            const brand =
              product.brand?.name?.toLowerCase() || "";

            const category =
              product.category?.name?.toLowerCase() || "";

            return (
              name.includes(searchText) ||
              brand.includes(searchText) ||
              category.includes(searchText)
            );
          })
          .slice(0, 5)
      : [];

  const matchedBrands =
    searchText.length > 0
      ? brands
          .filter((brand) => {
            const name =
              brand.name?.toLowerCase() || "";

            return name.includes(searchText);
          })
          .slice(0, 5)
      : [];

  const matchedCategories =
    searchText.length > 0
      ? categories
          .filter((category) => {
            const name =
              category.name?.toLowerCase() || "";

            return name.includes(searchText);
          })
          .slice(0, 5)
      : [];

  const hasResults =
    matchedProducts.length > 0 ||
    matchedBrands.length > 0 ||
    matchedCategories.length > 0;

  // =====================================================
  // SEARCH SUBMIT
  // =====================================================

  const handleSearch = () => {
    const value = search.trim();

    if (!value) {
      return;
    }

    navigate(
      `/shop?search=${enSKUURIComponent(value)}`
    );

    setShowSuggestions(false);
  };

  // =====================================================
  // PRODUCT CLICK
  // =====================================================

  const handleProductClick = (product) => {
    setShowSuggestions(false);

    navigate(`/products/${product.id}`);
  };

  // =====================================================
  // BRAND CLICK
  // =====================================================

  const handleBrandClick = (brand) => {
    setSearch(brand.name);
    setShowSuggestions(false);

    navigate(
      `/shop?brand=${enSKUURIComponent(
        brand.name
      )}`
    );
  };

  // =====================================================
  // CATEGORY CLICK
  // =====================================================

  const handleCategoryClick = (category) => {
    setSearch(category.name);
    setShowSuggestions(false);

    navigate(`/category/${category.id}`);
  };

  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e2e8f0",
        width: "100%",
      }}
    >
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          paddingTop: "40px",
          paddingBottom: "40px",
          paddingLeft: "64px",
          paddingRight: "64px",
          boxSizing: "border-box",
        }}
      >
        {/* =================================================
            SEARCH BAR
        ================================================= */}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              position: "relative",
              flex: "1 1 400px",
            }}
          >
            <Search
              style={{
                position: "absolute",
                left: "18px",
                top: "50%",
                transform: "translateY(-50%)",
                width: "20px",
                height: "20px",
                color: "#94a3b8",
                pointerEvents: "none",
                zIndex: 2,
              }}
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => {
                if (search.trim()) {
                  setShowSuggestions(true);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              placeholder="Search products, brands, categories..."
              style={{
                width: "100%",
                boxSizing: "border-box",
                borderRadius: "9999px",
                border: "1px solid #e2e8f0",
                backgroundColor: "#ffffff",
                padding: "16px 20px 16px 48px",
                fontSize: "16px",
                color: "#334155",
                outline: "none",
              }}
            />

            {/* =================================================
                SEARCH SUGGESTIONS
            ================================================= */}

            {showSuggestions &&
              searchText &&
              hasResults && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 10px)",
                    left: 0,
                    right: 0,
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "16px",
                    boxShadow:
                      "0 15px 40px rgba(15, 23, 42, 0.12)",
                    overflow: "hidden",
                    zIndex: 1000,
                    maxHeight: "450px",
                    overflowY: "auto",
                  }}
                >
                  {/* =================================================
                      BRANDS
                  ================================================= */}

                  {matchedBrands.length > 0 && (
                    <div
                      style={{
                        padding: "14px 0",
                        borderBottom:
                          matchedCategories.length > 0 ||
                          matchedProducts.length > 0
                            ? "1px solid #f1f5f9"
                            : "none",
                      }}
                    >
                      <div
                        style={{
                          padding: "0 18px 8px",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "#94a3b8",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        Brands
                      </div>

                      {matchedBrands.map((brand) => (
                        <button
                          key={brand.id}
                          type="button"
                          onClick={() =>
                            handleBrandClick(brand)
                          }
                          style={{
                            width: "100%",
                            border: "none",
                            background: "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "11px 18px",
                            cursor: "pointer",
                            textAlign: "left",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor =
                              "#f8fafc";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor =
                              "#ffffff";
                          }}
                        >
                          <div
                            style={{
                              width: "38px",
                              height: "38px",
                              borderRadius: "10px",
                              backgroundColor:
                                "#eff6ff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              overflow: "hidden",
                              flexShrink: 0,
                            }}
                          >
                            {brand.image ? (
                              <img
                                src={`${API_BASE}/uploads/brands/${brand.image}`}
                                alt={brand.name}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "contain",
                                }}
                              />
                            ) : (
                              <Tag
                                size={19}
                                color="#2563eb"
                              />
                            )}
                          </div>

                          <div>
                            <div
                              style={{
                                fontSize: "15px",
                                fontWeight: 600,
                                color: "#1e293b",
                              }}
                            >
                              {brand.name}
                            </div>

                            <div
                              style={{
                                fontSize: "12px",
                                color: "#94a3b8",
                                marginTop: "2px",
                              }}
                            >
                              Brand
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* =================================================
                      CATEGORIES
                  ================================================= */}

                  {matchedCategories.length > 0 && (
                    <div
                      style={{
                        padding: "14px 0",
                        borderBottom:
                          matchedProducts.length > 0
                            ? "1px solid #f1f5f9"
                            : "none",
                      }}
                    >
                      <div
                        style={{
                          padding: "0 18px 8px",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "#94a3b8",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        Categories
                      </div>

                      {matchedCategories.map(
                        (category) => (
                          <button
                            key={category.id}
                            type="button"
                            onClick={() =>
                              handleCategoryClick(
                                category
                              )
                            }
                            style={{
                              width: "100%",
                              border: "none",
                              background: "#ffffff",
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                              padding: "11px 18px",
                              cursor: "pointer",
                              textAlign: "left",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor =
                                "#f8fafc";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor =
                                "#ffffff";
                            }}
                          >
                            <div
                              style={{
                                width: "38px",
                                height: "38px",
                                borderRadius: "10px",
                                backgroundColor:
                                  "#f0fdf4",
                                display: "flex",
                                alignItems: "center",
                                justifyContent:
                                  "center",
                                overflow: "hidden",
                                flexShrink: 0,
                              }}
                            >
                              {category.image ? (
                                <img
                                  src={`${API_BASE}/uploads/categories/${category.image}`}
                                  alt={
                                    category.name
                                  }
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                  }}
                                />
                              ) : (
                                <Layers
                                  size={19}
                                  color="#16a34a"
                                />
                              )}
                            </div>

                            <div>
                              <div
                                style={{
                                  fontSize: "15px",
                                  fontWeight: 600,
                                  color:
                                    "#1e293b",
                                }}
                              >
                                {category.name}
                              </div>

                              <div
                                style={{
                                  fontSize: "12px",
                                  color:
                                    "#94a3b8",
                                  marginTop: "2px",
                                }}
                              >
                                Category
                              </div>
                            </div>
                          </button>
                        )
                      )}
                    </div>
                  )}

                  {/* =================================================
                      PRODUCTS
                  ================================================= */}

                  {matchedProducts.length > 0 && (
                    <div
                      style={{
                        padding: "14px 0",
                      }}
                    >
                      <div
                        style={{
                          padding: "0 18px 8px",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "#94a3b8",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        Products
                      </div>

                      {matchedProducts.map(
                        (product) => (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() =>
                              handleProductClick(
                                product
                              )
                            }
                            style={{
                              width: "100%",
                              border: "none",
                              background: "#ffffff",
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                              padding: "11px 18px",
                              cursor: "pointer",
                              textAlign: "left",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor =
                                "#f8fafc";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor =
                                "#ffffff";
                            }}
                          >
                            <div
                              style={{
                                width: "42px",
                                height: "42px",
                                borderRadius: "10px",
                                backgroundColor:
                                  "#f8fafc",
                                border:
                                  "1px solid #e2e8f0",
                                display: "flex",
                                alignItems:
                                  "center",
                                justifyContent:
                                  "center",
                                overflow: "hidden",
                                flexShrink: 0,
                              }}
                            >
                              {product.image ? (
                                <img
                                  src={`${API_BASE}/uploads/products/${product.image}`}
                                  alt={
                                    product.name
                                  }
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit:
                                      "contain",
                                  }}
                                />
                              ) : (
                                <Package
                                  size={19}
                                  color="#64748b"
                                />
                              )}
                            </div>

                            <div
                              style={{
                                minWidth: 0,
                              }}
                            >
                              <div
                                style={{
                                  fontSize: "15px",
                                  fontWeight: 600,
                                  color:
                                    "#1e293b",
                                  overflow:
                                    "hidden",
                                  textOverflow:
                                    "ellMobileis",
                                  whiteSpace:
                                    "nowrap",
                                }}
                              >
                                {product.name}
                              </div>

                              <div
                                style={{
                                  fontSize: "12px",
                                  color:
                                    "#94a3b8",
                                  marginTop: "2px",
                                }}
                              >
                                {product.brand
                                  ?.name ||
                                  "Product"}
                              </div>
                            </div>
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              )}

            {/* =================================================
                NO RESULTS
            ================================================= */}

            {showSuggestions &&
              searchText &&
              !hasResults && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 10px)",
                    left: 0,
                    right: 0,
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "16px",
                    boxShadow:
                      "0 15px 40px rgba(15, 23, 42, 0.12)",
                    padding: "24px",
                    textAlign: "center",
                    zIndex: 1000,
                  }}
                >
                  <Search
                    size={28}
                    color="#cbd5e1"
                    style={{
                      marginBottom: "8px",
                    }}
                  />

                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#475569",
                    }}
                  >
                    No results found
                  </div>

                  <div
                    style={{
                      fontSize: "12px",
                      color: "#94a3b8",
                      marginTop: "4px",
                    }}
                  >
                    Try a product, brand, or category
                  </div>
                </div>
              )}
          </div>

          {/* =================================================
              SEARCH BUTTON
          ================================================= */}

          <button
            type="button"
            onClick={handleSearch}
            style={{
              borderRadius: "9999px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontWeight: 600,
              fontSize: "16px",
              padding: "16px 32px",
              border: "none",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Search Products
          </button>
        </div>

        {/* =================================================
            POPULAR TAGS
        ================================================= */}

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span
            style={{
              fontSize: "14px",
              color: "#64748b",
            }}
          >
            Popular:
          </span>

          {brands.slice(0, 5).map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() => {
                setSearch(brand.name);
                setShowSuggestions(true);
              }}
              style={{
                borderRadius: "9999px",
                border: "1px solid #dbeafe",
                backgroundColor: "#eff6ff",
                color: "#2563eb",
                fontSize: "14px",
                fontWeight: 500,
                padding: "8px 18px",
                cursor: "pointer",
              }}
            >
              {brand.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}