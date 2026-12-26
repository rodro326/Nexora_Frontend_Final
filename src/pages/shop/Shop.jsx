import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Search, ShoppingCart, SlidersHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://127.0.0.1:8003";

/* =========================================================
   PRODUCT CARD
========================================================= */

function ProductCard({ product }) {
  const navigate = useNavigate();

  const [showSuccess, setShowSuccess] = useState(false);

  // =====================================================
  // PRODUCT DATA
  // =====================================================

  const brand =
    product.brand?.name ||
    product.brand_name ||
    "Unknown Brand";

  const title = product.name;

  const image = product.image
    ? `${API_BASE}/uploads/products/${product.image}`
    : null;

  const hasDiscount = Boolean(product.discount_price);

  const displayPrice = hasDiscount
    ? Number(product.discount_price)
    : Number(product.price);

  const originalPrice = Number(product.price);

  const discountAmount = hasDiscount
    ? originalPrice - displayPrice
    : 0;

  const discountPercent =
    hasDiscount && originalPrice > 0
      ? Math.round(
          ((originalPrice - displayPrice) / originalPrice) * 100
        )
      : 0;

  const stockCount = Number(product.stock) || 0;

  const stockStatus =
    stockCount === 0
      ? "Out of Stock"
      : stockCount <= 10
      ? "Low Stock"
      : "In Stock";

  const stockClassName =
    stockCount === 0
      ? "pwshop-stock-out"
      : stockCount <= 10
      ? "pwshop-stock-low"
      : "pwshop-stock-in";

  // =====================================================
  // VIEW SPECIFICATION
  // =====================================================

  const handleViewSpecification = () => {
    navigate(`/products/${product.id}`);
  };

  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = () => {
    if (stockCount <= 0) {
      return;
    }

    try {
      const savedCart = localStorage.getItem("nexora_cart");

      let cart = [];

      if (savedCart) {
        try {
          const parsedCart = JSON.parse(savedCart);

          if (Array.isArray(parsedCart)) {
            cart = parsedCart;
          }
        } catch (error) {
          console.error("Cart parsing error:", error);
          cart = [];
        }
      }

      const existingIndex = cart.findIndex(
        (item) =>
          Number(item.id) === Number(product.id)
      );

      // =================================================
      // EXISTING PRODUCT
      // =================================================

      if (existingIndex !== -1) {
        const existingItem = cart[existingIndex];

        const currentQuantity =
          Number(existingItem.quantity) || 1;

        if (currentQuantity >= stockCount) {
          setShowSuccess(false);
          return;
        }

        cart[existingIndex] = {
          ...existingItem,
          quantity: currentQuantity + 1,
        };
      }

      // =================================================
      // NEW PRODUCT
      // =================================================

      else {
        cart.push({
          id: product.id,
          name: product.name,
          image: product.image || null,

          price: displayPrice,
          originalPrice: originalPrice,

          quantity: 1,
          stock: stockCount,

          SKU: product.SKU || "",

          brand: brand,

          discountPrice: hasDiscount
            ? displayPrice
            : null,

          warranty: product.warranty || "",
        });
      }

      // =================================================
      // SAVE CART
      // =================================================

      localStorage.setItem(
        "nexora_cart",
        JSON.stringify(cart)
      );

      // =================================================
      // UPDATE CART COUNT
      // =================================================

      window.dispatchEvent(
        new Event("cartUpdated")
      );

      // =================================================
      // SUCCESS POPUP
      // =================================================

      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
      }, 2500);
    } catch (error) {
      console.error("Add to cart error:", error);
    }
  };

  return (
    <>
      {/* SUCCESS POPUP */}

      {showSuccess && (
        <div className="pwshop-toast">
          <div className="pwshop-toast-icon">
            ✓
          </div>

          <div className="pwshop-toast-body">
            <div className="pwshop-toast-title">
              Added Successfully
            </div>

            <div className="pwshop-toast-text">
              {product.name} added to cart.
            </div>
          </div>
        </div>
      )}

      {/* PRODUCT CARD */}

      <div className="pwshop-card">

        <div className="pwshop-card-image-wrap">

          {image ? (
            <img
              src={image}
              alt={title}
              className="pwshop-card-image"
            />
          ) : (
            <div className="pwshop-card-noimage">
              No Image
            </div>
          )}

          {discountPercent > 0 && (
            <span className="pwshop-badge-discount">
              -{discountPercent}%
            </span>
          )}

        </div>

        <div className="pwshop-card-body">

          <span className="pwshop-card-brand">
            {brand}
          </span>

          <h3 className="pwshop-card-name">
            {title}
          </h3>

          <div className="pwshop-card-price-row">

            <span className="pwshop-card-price">
              ৳{displayPrice.toLocaleString("en-BD")}
            </span>

            {hasDiscount && (
              <span className="pwshop-card-price-old">
                ৳{originalPrice.toLocaleString("en-BD")}
              </span>
            )}

          </div>

          {hasDiscount &&
            discountAmount > 0 && (
              <span className="pwshop-badge-off">
                ৳{discountAmount.toLocaleString("en-BD")} OFF
              </span>
            )}

          <div
            className={
              "pwshop-stock-label " +
              stockClassName
            }
          >
            {stockStatus}
          </div>

          <div className="pwshop-card-actions">

          <button
  onClick={handleAddToCart}
  disabled={stockCount === 0}
  style={{
    flex: 1,
    minWidth: "200px",

    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",

    background:
      stockCount === 0
        ? "#cbd5e1"
        : "linear-gradient(145deg, #a78bfa 0%, #7c3aed 50%, #5b21b6 100%)",

    color: "#ffffff",

    fontWeight: 700,
    fontSize: "15px",

    border: "1px solid #8b5cf6",
    borderRadius: "50px",

    padding: "14px 22px",

    cursor:
      stockCount > 0 ? "pointer" : "not-allowed",

    boxShadow:
      stockCount === 0
        ? "none"
        : "0 6px 0 #4c1d95, 0 9px 18px rgba(91, 33, 182, 0.3)",

    transition: "all 0.2s ease",
  }}
>
  <ShoppingCart
    style={{
      width: "20px",
      height: "20px",
    }}
  />

  Add to Cart
</button>

            <button
              type="button"
              onClick={handleViewSpecification}
              className="pwshop-btn-spec"
            >
              View Specification
            </button>

          </div>

        </div>
      </div>
    </>
  );
}

/* =========================================================
   SHOP PAGE
========================================================= */

export default function Shop() {

  const [products, setProducts] = useState([]);

  const [brands, setBrands] = useState([]);

  const [categories, setCategories] =
    useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  // =====================================================
  // PRICE FILTERS
  // =====================================================

  const [priceFilters, setPriceFilters] =
    useState({
      under1000: false,
      between1000And5000: false,
      between5000And10000: false,
      above10000: false,
    });

  // =====================================================
  // STOCK FILTERS
  // =====================================================

  const [stockFilters, setStockFilters] =
    useState({
      inStock: false,
      lowStock: false,
      outOfStock: false,
    });

  // =====================================================
  // FETCH PRODUCTS + BRANDS + CATEGORIES
  // =====================================================

  useEffect(() => {

    const fetchShopData = async () => {

      try {

        setLoading(true);
        setError("");

        const [
          productsResponse,
          brandsResponse,
          categoriesResponse,
        ] = await Promise.all([

          axios.get(
            `${API_BASE}/api/products`
          ),

          axios.get(
            `${API_BASE}/api/brands`
          ),

          axios.get(
            `${API_BASE}/api/categories`
          ),

        ]);

        // =================================================
        // PRODUCTS
        // =================================================

        const productsData =
          productsResponse.data;

        let productList = [];

        if (Array.isArray(productsData)) {

          productList =
            productsData;

        } else if (
          Array.isArray(productsData?.data)
        ) {

          productList =
            productsData.data;

        } else if (
          Array.isArray(productsData?.products)
        ) {

          productList =
            productsData.products;

        }

        // =================================================
        // BRANDS
        // =================================================

        const brandsData =
          brandsResponse.data;

        let brandList = [];

        if (Array.isArray(brandsData)) {

          brandList =
            brandsData;

        } else if (
          Array.isArray(brandsData?.data)
        ) {

          brandList =
            brandsData.data;

        } else if (
          Array.isArray(brandsData?.brands)
        ) {

          brandList =
            brandsData.brands;

        }

        // =================================================
        // CATEGORIES
        // =================================================

        const categoriesData =
          categoriesResponse.data;

        let categoryList = [];

        if (Array.isArray(categoriesData)) {

          categoryList =
            categoriesData;

        } else if (
          Array.isArray(categoriesData?.data)
        ) {

          categoryList =
            categoriesData.data;

        } else if (
          Array.isArray(categoriesData?.categories)
        ) {

          categoryList =
            categoriesData.categories;

        }

        console.log(
          "Products:",
          productList
        );

        console.log(
          "Brands:",
          brandList
        );

        console.log(
          "Categories:",
          categoryList
        );

        setProducts(productList);
        setBrands(brandList);
        setCategories(categoryList);

      } catch (err) {

        console.error(
          "Failed to load shop data:",
          err
        );

        setError(
          err.response?.data?.message ||
            "Failed to load shop data."
        );

      } finally {

        setLoading(false);

      }
    };

    fetchShopData();

  }, []);

  // =====================================================
  // PRICE FILTER HANDLER
  // =====================================================

  const handlePriceFilter =
    (filterName) => {

      setPriceFilters((prev) => ({
        ...prev,
        [filterName]:
          !prev[filterName],
      }));

    };

  // =====================================================
  // STOCK FILTER HANDLER
  // =====================================================

  const handleStockFilter =
    (filterName) => {

      setStockFilters((prev) => ({
        ...prev,
        [filterName]:
          !prev[filterName],
      }));

    };

  // =====================================================
  // HELPER
  // FIND BRAND NAME
  // =====================================================

  const getBrandName = (product) => {

    // Relation object
    if (product.brand?.name) {
      return product.brand.name;
    }

    // Direct brand name
    if (product.brand_name) {
      return product.brand_name;
    }

    // brand_id match
    const brandId =
      product.brand_id ??
      product.brandId;

    if (brandId != null) {

      const foundBrand =
        brands.find(
          (brand) =>
            Number(brand.id) ===
            Number(brandId)
        );

      if (foundBrand?.name) {
        return foundBrand.name;
      }
    }

    return "";
  };

  // =====================================================
  // HELPER
  // FIND CATEGORY NAME
  // =====================================================

  const getCategoryName = (product) => {

    // Relation object
    if (product.category?.name) {
      return product.category.name;
    }

    // Direct category name
    if (product.category_name) {
      return product.category_name;
    }

    // category_id match
    const categoryId =
      product.category_id ??
      product.categoryId;

    if (categoryId != null) {

      const foundCategory =
        categories.find(
          (category) =>
            Number(category.id) ===
            Number(categoryId)
        );

      if (foundCategory?.name) {
        return foundCategory.name;
      }
    }

    return "";
  };

  // =====================================================
  // SHOP PRODUCTS
  // =====================================================

  const shopProducts = useMemo(() => {

    let result = products.filter(
      (product) => {

        const isActive =
          product.status === 1 ||
          product.status === "1" ||
          product.status === "active" ||
          product.status === true;

        const isFeatured =
          product.is_featured === 1 ||
          product.is_featured === "1" ||
          product.is_featured === true;

        return (
          isActive &&
          !isFeatured
        );
      }
    );

    // ===================================================
    // SEARCH
    // ===================================================

    const searchText =
      search.trim().toLowerCase();

    if (searchText) {

      result = result.filter(
        (product) => {

          const productName =
            String(
              product.name || ""
            ).toLowerCase();

          const SKU =
            String(
              product.SKU || ""
            ).toLowerCase();

          const brandName =
            getBrandName(product)
              .toLowerCase();

          const categoryName =
            getCategoryName(product)
              .toLowerCase();

          // =================================================
          // SEARCH EVERYTHING
          // =================================================

          return (
            productName.includes(
              searchText
            ) ||

            SKU.includes(
              searchText
            ) ||

            brandName.includes(
              searchText
            ) ||

            categoryName.includes(
              searchText
            )
          );
        }
      );
    }

    // ===================================================
    // PRICE FILTERS
    // ===================================================

    const activePriceFilters =
      Object.values(
        priceFilters
      ).some(Boolean);

    if (activePriceFilters) {

      result = result.filter(
        (product) => {

          const price =
            Number(
              product.discount_price ||
                product.price ||
                0
            );

          let matched = false;

          if (
            priceFilters.under1000 &&
            price < 1000
          ) {
            matched = true;
          }

          if (
            priceFilters.between1000And5000 &&
            price >= 1000 &&
            price <= 5000
          ) {
            matched = true;
          }

          if (
            priceFilters.between5000And10000 &&
            price > 5000 &&
            price <= 10000
          ) {
            matched = true;
          }

          if (
            priceFilters.above10000 &&
            price > 10000
          ) {
            matched = true;
          }

          return matched;
        }
      );
    }

    // ===================================================
    // STOCK FILTERS
    // ===================================================

    const activeStockFilters =
      Object.values(
        stockFilters
      ).some(Boolean);

    if (activeStockFilters) {

      result = result.filter(
        (product) => {

          const stockCount =
            Number(product.stock) || 0;

          let matched = false;

          if (
            stockFilters.inStock &&
            stockCount > 10
          ) {
            matched = true;
          }

          if (
            stockFilters.lowStock &&
            stockCount > 0 &&
            stockCount <= 10
          ) {
            matched = true;
          }

          if (
            stockFilters.outOfStock &&
            stockCount === 0
          ) {
            matched = true;
          }

          return matched;
        }
      );
    }

    return result;

  }, [
    products,
    brands,
    categories,
    search,
    priceFilters,
    stockFilters,
  ]);

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <main className="pwshop-shop">

      {/* =====================================================
          SHOP HEADER
      ===================================================== */}

      <section className="pwshop-header">

        <div className="pwshop-container">

          <h1 className="pwshop-title">
            Shop
          </h1>

          <p className="pwshop-subtitle">
            Explore all available products.
          </p>

          {/* SEARCH */}

          <div className="pwshop-search-wrap">

            <Search
              size={18}
              className="pwshop-search-icon"
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search products, brands, categories, SKU..."
              className="pwshop-search-input"
            />

            {search && (
              <button
                type="button"
                onClick={() =>
                  setSearch("")
                }
                className="pwshop-search-clear"
              >
                Clear
              </button>
            )}

          </div>

          {/* SEARCH INFO */}

          {search.trim() && (
            <div className="pwshop-search-info">

              Searching for:

              <strong>
                {" "}
                "{search}"
              </strong>

              <span>
                {" "}
                — {shopProducts.length} result
                {shopProducts.length !== 1
                  ? "s"
                  : ""}
              </span>

            </div>
          )}

        </div>

      </section>

      {/* =====================================================
          SHOP CONTENT
      ===================================================== */}

      <section>

        <div className="pwshop-container pwshop-content">

          <div className="pwshop-grid">

            {/* =================================================
                FILTER
            ================================================= */}

            <aside className="pwshop-filter">

              <div className="pwshop-filter-head">

                <h2 className="pwshop-filter-title">
                  Filter
                </h2>

                <div className="pwshop-filter-icon">
                  <SlidersHorizontal
                    size={16}
                  />
                </div>

              </div>

              {/* PRICE */}

              <div className="pwshop-filter-section">

                <h3 className="pwshop-filter-label">
                  Price
                </h3>

                <div className="pwshop-filter-options">

                  <label className="pwshop-checkbox-row">

                    <input
                      type="checkbox"
                      checked={
                        priceFilters.under1000
                      }
                      onChange={() =>
                        handlePriceFilter(
                          "under1000"
                        )
                      }
                    />

                    Under ৳1,000

                  </label>

                  <label className="pwshop-checkbox-row">

                    <input
                      type="checkbox"
                      checked={
                        priceFilters.between1000And5000
                      }
                      onChange={() =>
                        handlePriceFilter(
                          "between1000And5000"
                        )
                      }
                    />

                    ৳1,000 - ৳5,000

                  </label>

                  <label className="pwshop-checkbox-row">

                    <input
                      type="checkbox"
                      checked={
                        priceFilters.between5000And10000
                      }
                      onChange={() =>
                        handlePriceFilter(
                          "between5000And10000"
                        )
                      }
                    />

                    ৳5,000 - ৳10,000

                  </label>

                  <label className="pwshop-checkbox-row">

                    <input
                      type="checkbox"
                      checked={
                        priceFilters.above10000
                      }
                      onChange={() =>
                        handlePriceFilter(
                          "above10000"
                        )
                      }
                    />

                    Above ৳10,000

                  </label>

                </div>

              </div>

              {/* STOCK */}

              <div className="pwshop-filter-section pwshop-filter-section-border">

                <h3 className="pwshop-filter-label">
                  Stock
                </h3>

                <div className="pwshop-filter-options">

                  <label className="pwshop-checkbox-row">

                    <input
                      type="checkbox"
                      checked={
                        stockFilters.inStock
                      }
                      onChange={() =>
                        handleStockFilter(
                          "inStock"
                        )
                      }
                    />

                    In Stock

                  </label>

                  <label className="pwshop-checkbox-row">

                    <input
                      type="checkbox"
                      checked={
                        stockFilters.lowStock
                      }
                      onChange={() =>
                        handleStockFilter(
                          "lowStock"
                        )
                      }
                    />

                    Low Stock

                  </label>

                  <label className="pwshop-checkbox-row">

                    <input
                      type="checkbox"
                      checked={
                        stockFilters.outOfStock
                      }
                      onChange={() =>
                        handleStockFilter(
                          "outOfStock"
                        )
                      }
                    />

                    Out of Stock

                  </label>

                </div>

              </div>

            </aside>

            {/* =================================================
                PRODUCTS
            ================================================= */}

            <div>

              <div className="pwshop-products-head">

                <h2 className="pwshop-products-title">
                  All Products
                </h2>

                <span className="pwshop-products-count">
                  {shopProducts.length} Products
                </span>

              </div>

              {/* LOADING */}

              {loading && (
                <div className="pwshop-state-box">

                  <p className="pwshop-state-text">
                    Loading products...
                  </p>

                </div>
              )}

              {/* ERROR */}

              {!loading && error && (
                <div className="pwshop-state-box pwshop-state-error">

                  <p className="pwshop-state-error-text">
                    {error}
                  </p>

                </div>
              )}

              {/* EMPTY */}

              {!loading &&
                !error &&
                shopProducts.length === 0 && (

                  <div className="pwshop-state-box">

                    <h3 className="pwshop-state-title">
                      No Products Found
                    </h3>

                    <p className="pwshop-state-text">

                      {search.trim()
                        ? `No products, brands, categories or SKU matched "${search}".`
                        : "No products match your current filters."}

                    </p>

                  </div>
                )}

              {/* PRODUCT GRID */}

              {!loading &&
                !error &&
                shopProducts.length > 0 && (

                  <div className="pwshop-product-grid">

                    {shopProducts.map(
                      (product) => (

                        <ProductCard
                          key={product.id}
                          product={product}
                        />

                      )
                    )}

                  </div>
                )}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          CSS
      ===================================================== */}

      <style>{`

        .pwshop-shop {
          min-height: 60vh;
          background: #f8fafc;
          color: #0f172a;
          font-family:
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            Roboto,
            Helvetica,
            Arial,
            sans-serif;
          box-sizing: border-box;
        }

        .pwshop-shop *,
        .pwshop-shop *::before,
        .pwshop-shop *::after {
          box-sizing: border-box;
        }

        .pwshop-container {
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 16px;
        }

        /* HEADER */

        .pwshop-header {
          border-bottom: 1px solid #e2e8f0;
          background: #ffffff;
        }

        .pwshop-header .pwshop-container {
          padding-top: 24px;
          padding-bottom: 24px;
        }

        .pwshop-title {
          margin: 0;
          font-size: 28px;
          font-weight: 800;
          color: #0f172a;
        }

        .pwshop-subtitle {
          margin: 4px 0 0;
          font-size: 14px;
          color: #64748b;
        }

        /* SEARCH */

        .pwshop-search-wrap {
          position: relative;
          margin-top: 20px;
        }

        .pwshop-search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
        }

        .pwshop-search-input {
          display: block;
          width: 100%;
          height: 48px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          padding:
            0 90px
            0 44px;
          font-size: 14px;
          outline: none;
          color: #0f172a;
        }

        .pwshop-search-input::placeholder {
          color: #94a3b8;
        }

        .pwshop-search-input:focus {
          border-color: #3b82f6;
          box-shadow:
            0 0 0 3px
            rgba(59, 130, 246, 0.15);
        }

        .pwshop-search-clear {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: #f1f5f9;
          color: #475569;
          padding: 6px 12px;
          border-radius: 7px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .pwshop-search-clear:hover {
          background: #e2e8f0;
        }

        .pwshop-search-info {
          margin-top: 10px;
          font-size: 13px;
          color: #64748b;
        }

        .pwshop-search-info strong {
          color: #2563eb;
        }

        /* CONTENT */

        .pwshop-content {
          padding-top: 32px;
          padding-bottom: 32px;
        }

        .pwshop-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
        }

        /* FILTER */

        .pwshop-filter {
          height: fit-content;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          padding: 20px;
        }

        .pwshop-filter-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .pwshop-filter-title {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
        }

        .pwshop-filter-icon {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          background: #f1f5f9;
          color: #475569;
        }

        .pwshop-filter-section {
          margin-top: 24px;
        }

        .pwshop-filter-section-border {
          margin-top: 32px;
          padding-top: 24px;
          border-top: 1px solid #e2e8f0;
        }

        .pwshop-filter-label {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          color: #1e293b;
        }

        .pwshop-filter-options {
          margin-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .pwshop-checkbox-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: #475569;
          cursor: pointer;
        }

        .pwshop-checkbox-row input {
          width: 16px;
          height: 16px;
          accent-color: #2563eb;
          cursor: pointer;
        }

        /* PRODUCTS HEAD */

        .pwshop-products-head {
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .pwshop-products-title {
          margin: 0;
          font-size: 20px;
          font-weight: 700;
        }

        .pwshop-products-count {
          font-size: 14px;
          color: #64748b;
        }

        /* STATE */

        .pwshop-state-box {
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          padding: 40px;
          text-align: center;
        }

        .pwshop-state-error {
          border-color: #fecaca;
          background: #fef2f2;
        }

        .pwshop-state-title {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
        }

        .pwshop-state-text {
          margin: 8px 0 0;
          font-size: 14px;
          color: #64748b;
        }

        .pwshop-state-error-text {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
          color: #dc2626;
        }

        /* PRODUCT GRID */

        .pwshop-product-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        /* PRODUCT CARD */

        .pwshop-card {
          display: flex;
          flex-direction: column;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          overflow: hidden;
          transition:
            box-shadow 0.2s ease,
            transform 0.2s ease;
        }

        .pwshop-card:hover {
          box-shadow:
            0 8px 24px
            rgba(15, 23, 42, 0.08);
          transform: translateY(-2px);
        }

        .pwshop-card-image-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          background: #fafbfc;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 24px;
        }

        .pwshop-card-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        .pwshop-card-noimage {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          color: #94a3b8;
          font-size: 14px;
        }

        .pwshop-badge-discount {
          position: absolute;
          top: 12px;
          left: 12px;
          background: #e11d48;
          color: #ffffff;
          font-size: 12px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
        }

        .pwshop-card-body {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 16px;
        }

        .pwshop-card-brand {
          font-size: 13px;
          font-weight: 600;
          color: #2563eb;
        }

        .pwshop-card-name {
          margin: 0;
          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
        }

        .pwshop-card-price-row {
          margin-top: 2px;
          display: flex;
          align-items: baseline;
          gap: 8px;
        }

        .pwshop-card-price {
          font-size: 20px;
          font-weight: 800;
        }

        .pwshop-card-price-old {
          font-size: 14px;
          color: #94a3b8;
          text-decoration: line-through;
        }

        .pwshop-badge-off {
          display: inline-flex;
          width: fit-content;
          background: #dcfce7;
          color: #16a34a;
          font-size: 12px;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 999px;
        }

        .pwshop-stock-label {
          font-size: 13px;
          font-weight: 700;
          margin-top: 2px;
        }

        .pwshop-stock-in {
          color: #16a34a;
        }

        .pwshop-stock-low {
          color: #d97706;
        }

        .pwshop-stock-out {
          color: #dc2626;
        }

        .pwshop-btn-cart {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: none;
          border-radius: 10px;
          background: #2563eb;
          color: #ffffff;
          font-size: 14px;
          font-weight: 700;
          padding: 12px;
          cursor: pointer;
        }

        .pwshop-btn-cart:hover {
          background: #1d4ed8;
        }

        .pwshop-btn-spec {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid #2563eb;
          border-radius: 10px;
          background: #ffffff;
          color: #2563eb;
          font-size: 14px;
          font-weight: 700;
          padding: 11px;
          cursor: pointer;
        }

        .pwshop-btn-spec:hover {
          background: #eff6ff;
        }

        .pwshop-card-actions {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .pwshop-btn-cart-disabled {
          background: #cbd5e1;
          cursor: not-allowed;
        }

        /* TOAST */

        .pwshop-toast {
          position: fixed;
          top: 100px;
          right: 24px;
          z-index: 9999;
          width: min(
            380px,
            calc(100vw - 32px)
          );
          background: #ffffff;
          border: 1px solid #bbf7d0;
          border-left: 5px solid #22c55e;
          border-radius: 14px;
          padding: 15px 18px;
          box-shadow:
            0 12px 35px
            rgba(15, 23, 42, 0.16);
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pwshop-toast-icon {
          width: 34px;
          height: 34px;
          min-width: 34px;
          border-radius: 50%;
          background: #dcfce7;
          color: #16a34a;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          font-weight: 800;
        }

        .pwshop-toast-body {
          flex: 1;
          min-width: 0;
        }

        .pwshop-toast-title {
          font-size: 14px;
          font-weight: 700;
          color: #166534;
        }

        .pwshop-toast-text {
          font-size: 12px;
          color: #64748b;
          margin-top: 3px;
          overflow: hidden;
          text-overflow: ellMobileis;
          white-space: nowrap;
        }

        /* RESPONSIVE */

        @media (min-width: 640px) {

          .pwshop-product-grid {
            grid-template-columns:
              repeat(2, 1fr);
          }

        }

        @media (min-width: 768px) {

          .pwshop-product-grid {
            grid-template-columns:
              repeat(3, 1fr);
          }

        }

        @media (min-width: 1024px) {

          .pwshop-container {
            padding-left: 32px;
            padding-right: 32px;
          }

          .pwshop-grid {
            grid-template-columns:
              240px minmax(0, 1fr);
          }

        }

        @media (min-width: 1280px) {

          .pwshop-product-grid {
            grid-template-columns:
              repeat(4, 1fr);
          }

        }

      `}</style>

    </main>
  );
}