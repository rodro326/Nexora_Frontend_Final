import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, Info, X, Plus, UploadCloud } from "lucide-react";
import axios from "axios";

/* -------------------------------------------------------------------------
   NOTE ON STYLING
   All spacing (margin / padding / gap) below is applied via inline `style`
   objects instead of Tailwind spacing utilities (p-*, m-*, gap-*, space-y-*),
   consistent with the existing Admin Dashboard design. Tailwind classes are
   still used for colors and typography.
------------------------------------------------------------------------- */

const API_BASE = "http://127.0.0.1:8003";

const STATUS_OPTIONS = [
  { value: "active", label: "Active — Visible in shop" },
  { value: "draft", label: "Draft — Hidden from shop" },
  { value: "out_of_stock", label: "Out of Stock" },
];

/* ---------------------------------------------------------------------- */
/* Shared inline style tokens (unchanged from existing Admin design)      */
/* ---------------------------------------------------------------------- */
const s = {
  page: { display: "flex", flexDirection: "column", gap: "24px" },

  header: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    paddingBottom: "24px",
    borderBottom: "1px solid #e2e8f0",
  },
  headerRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "16px",
  },
  backLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
  },

  form: { display: "flex", flexDirection: "column", gap: "24px", maxWidth: "820px" },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
    padding: "24px",
    boxSizing: "border-box",
  },
  cardTitle: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#1e293b",
    margin: "0 0 20px",
  },

  fieldStack: { display: "flex", flexDirection: "column", gap: "18px" },
  fieldGridTwo: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "16px",
  },
  fieldGridTwoDesktop: { gridTemplateColumns: "1fr 1fr" },
  fieldGridThree: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "16px",
  },
  fieldGridThreeDesktop: { gridTemplateColumns: "1fr 1fr 1fr" },

  label: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "14px",
    fontWeight: 500,
    color: "#334155",
    marginBottom: "6px",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    padding: "10px 16px",
    fontSize: "14px",
    color: "#334155",
    outline: "none",
  },
  inputError: {
    border: "1px solid #ef4444",
  },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    padding: "10px 16px",
    fontSize: "14px",
    color: "#334155",
    outline: "none",
    resize: "none",
  },
  select: {
    width: "100%",
    boxSizing: "border-box",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    padding: "10px 16px",
    fontSize: "14px",
    color: "#334155",
    outline: "none",
    backgroundColor: "#ffffff",
    appearance: "none",
    backgroundImage:
      "url(\"data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%2394a3b8%22%20d%3D%22M6%208.825L1.175%204%202.238%202.938%206%206.7l3.763-3.763L10.825%204z%22%2F%3E%3C%2Fsvg%3E\")",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 16px center",
    backgroundSize: "12px",
    paddingRight: "40px",
  },

  errorText: {
    fontSize: "12px",
    color: "#ef4444",
    marginTop: "6px",
  },

  specRow: { display: "flex", alignItems: "center", gap: "12px" },
  specStack: { display: "flex", flexDirection: "column", gap: "12px" },
  iconButton: {
    flexShrink: 0,
    cursor: "pointer",
    borderRadius: "8px",
    padding: "10px",
    border: "none",
    background: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  },
  addSpecButton: {
    marginTop: "16px",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    background: "none",
    border: "none",
    padding: 0,
  },

  dropzone: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    borderRadius: "16px",
    border: "2px dashed #e2e8f0",
    padding: "28px",
    cursor: "pointer",
  },
  dropzoneIconWrap: {
    width: "48px",
    height: "48px",
    borderRadius: "14px",
    backgroundColor: "#f1f5f9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  thumbRow: {
    marginTop: "16px",
    display: "flex",
    gap: "16px",
  },
  thumb: {
    position: "relative",
    width: "80px",
    height: "80px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    overflow: "hidden",
  },
  removeImgBtn: {
    position: "absolute",
    top: "-6px",
    right: "-6px",
    width: "20px",
    height: "20px",
    borderRadius: "9999px",
    backgroundColor: "#ef4444",
    color: "#ffffff",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
  },

  checkboxRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "14px",
    color: "#475569",
    cursor: "pointer",
  },
  checkbox: { width: "16px", height: "16px", cursor: "pointer" },

  publishRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "16px",
  },
  publishLeft: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
    flexWrap: "wrap",
  },
  statusField: { minWidth: "220px" },

  actionRow: {
    display: "flex",
    gap: "10px",
  },
  primaryButton: {
    cursor: "pointer",
    borderRadius: "10px",
    border: "none",
    padding: "10px 24px",
    fontSize: "14px",
    fontWeight: 600,
    color: "#ffffff",
    backgroundColor: "#2563eb",
  },
  primaryButtonDisabled: {
    backgroundColor: "#93c5fd",
    cursor: "not-allowed",
  },
  secondaryButton: {
    cursor: "pointer",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    padding: "10px 24px",
    fontSize: "14px",
    fontWeight: 500,
    color: "#334155",
    backgroundColor: "#ffffff",
  },

  banner: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "13.5px",
    fontWeight: 500,
  },
  bannerSuccess: {
    backgroundColor: "#ecfdf5",
    color: "#16a34a",
    border: "1px solid #bbf7d0",
  },
  bannerError: {
    backgroundColor: "#fef2f2",
    color: "#dc2626",
    border: "1px solid #fecaca",
  },
};

/* ---------------------------------------------------------------------- */
/* Reusable field label                                                   */
/* ---------------------------------------------------------------------- */
function FormField({ label, required, info, error, children }) {
  return (
    <div>
      <label style={s.label}>
        {label}
        {required && <span style={{ color: "#ef4444" }}>*</span>}
        {info && (
          <span title={info}>
            <Info size={13} color="#cbd5e1" />
          </span>
        )}
      </label>
      {children}
      {error && <p style={s.errorText}>{error}</p>}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* Main page component                                                    */
/* ---------------------------------------------------------------------- */
export default function AddProduct() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Loads category & brand dropdown options only — does NOT fetch a
  // product by id on this page.
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoryRes, brandRes] = await Promise.all([
          axios.get(`${API_BASE}/api/categories`),
          axios.get(`${API_BASE}/api/brands`),
        ]);

        setCategories(categoryRes.data?.data || categoryRes.data || []);
        setBrands(brandRes.data?.data || brandRes.data || []);
      } catch (error) {
        console.error("Failed to load categories and brands:", error);
      }
    };

    fetchData();
  }, []);

  const [basicInfo, setBasicInfo] = useState({
    name: "",
    sku: "",
    category: "",
    brand: "",
    warranty: "",
    shortDescription: "",
    fullDescription: "",
  });

  const [specifications, setSpecifications] = useState([
    { id: crypto.randomUUID(), key: "", value: "" },
  ]);

  const [image, setImage] = useState(null);

  const [pricing, setPricing] = useState({
    regularPrice: "",
    discountPrice: "",
    stockQuantity: "",
  });

  const [status, setStatus] = useState("active");
  const [isFeatured, setIsFeatured] = useState(false);

  /* ---------------------------- handlers ---------------------------- */
  const updateBasicInfo = (field, value) =>
    setBasicInfo((prev) => ({ ...prev, [field]: value }));

  const updatePricing = (field, value) =>
    setPricing((prev) => ({ ...prev, [field]: value }));

  const addSpecificationRow = () =>
    setSpecifications((prev) => [
      ...prev,
      { id: crypto.randomUUID(), key: "", value: "" },
    ]);

  const removeSpecificationRow = (id) =>
    setSpecifications((prev) => prev.filter((row) => row.id !== id));

  const updateSpecificationRow = (id, field, value) =>
    setSpecifications((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );

  const handleFileSelected = (fileList) => {
    const file = fileList?.[0];
    if (!file) return;
    setImage({ file, url: URL.createObjectURL(file), name: file.name });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files?.length) {
      handleFileSelected(e.dataTransfer.files);
    }
  };

  const removeImage = () => setImage(null);

  const validate = () => {
    const errors = {};

    if (!basicInfo.name.trim()) errors.name = "Product name is required.";
    if (!basicInfo.category) errors.category = "Category is required.";
    if (!basicInfo.brand) errors.brand = "Brand is required.";
    if (!pricing.regularPrice) errors.regularPrice = "Regular price is required.";
    if (pricing.stockQuantity === "") errors.stockQuantity = "Stock quantity is required.";

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const buildFormData = () => {
    const formData = new FormData();

    formData.append("name", basicInfo.name);
    formData.append("sku", basicInfo.sku);
    formData.append("category_id", basicInfo.category);
    formData.append("brand_id", basicInfo.brand);
    formData.append("warranty", basicInfo.warranty);
    formData.append("short_description", basicInfo.shortDescription);
    formData.append("description", basicInfo.fullDescription);

    formData.append("price", pricing.regularPrice);
    formData.append("discount_price", pricing.discountPrice);
    formData.append("stock", pricing.stockQuantity);

    formData.append(
      "specification",
      JSON.stringify(
        specifications
          .filter((row) => row.key.trim() && row.value.trim())
          .reduce((acc, row) => {
            acc[row.key.trim()] = row.value.trim();
            return acc;
          }, {})
      )
    );

    formData.append("status", status === "active" ? 1 : 0);
    formData.append("is_featured", isFeatured ? 1 : 0);

    if (image) {
      formData.append("image", image.file);
    }

    return formData;
  };

  const applyBackendValidationErrors = (errorsFromApi) => {
    // Laravel validation error shape: { field: ["message"] }
    const mapped = {};
    Object.entries(errorsFromApi || {}).forEach(([key, messages]) => {
      mapped[key] = Array.isArray(messages) ? messages[0] : String(messages);
    });
    setFieldErrors((prev) => ({ ...prev, ...mapped }));
  };

  const handleSubmit = async () => {
    setSubmitError("");
    setSubmitSuccess("");

    if (!validate()) {
      setSubmitError("Please fix the errors below and try again.");
      return;
    }

    setSubmitting(true);

    try {
      const formData = buildFormData();

      await axios.post(`${API_BASE}/api/products`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSubmitSuccess("Product added successfully!");

      setTimeout(() => {
        navigate("/admin/products");
      }, 800);
    } catch (error) {
      const status = error.response?.status;
      const data = error.response?.data;

      if (status === 422 && data?.errors) {
        applyBackendValidationErrors(data.errors);
        setSubmitError("Please fix the errors below and try again.");
      } else {
        setSubmitError(
          data?.message || "Failed to add product. Please try again."
        );
      }

      console.error(data || error);
    } finally {
      setSubmitting(false);
    }
  };

  /* ------------------------------ render ----------------------------- */
  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.headerRow}>
          <div>
            <h1 className="text-2xl font-bold text-slate-800" style={{ margin: 0 }}>
              Add New Product
            </h1>
            <p
              className="text-sm text-slate-500"
              style={{ margin: 0, marginTop: "6px" }}
            >
              Fill in the details to list a new product
            </p>
          </div>
          <Link
            to="/admin/products"
            className="text-sm font-medium text-slate-600 hover:text-slate-800"
            style={s.backLink}
          >
            <ChevronLeft size={16} />
            Back to Products
          </Link>
        </div>

        {submitSuccess && (
          <div style={{ ...s.banner, ...s.bannerSuccess }}>{submitSuccess}</div>
        )}
        {submitError && (
          <div style={{ ...s.banner, ...s.bannerError }}>{submitError}</div>
        )}
      </div>

      {/* Form */}
      <div style={s.form}>
        {/* 1. Product Information */}
        <div style={s.card}>
          <h2 style={s.cardTitle}>Product Information</h2>
          <div style={s.fieldStack}>
            <FormField label="Product Name" required error={fieldErrors.name}>
              <input
                type="text"
                placeholder="e.g. Rahimafrooz IPS 800VA Smart Series"
                value={basicInfo.name}
                onChange={(e) => updateBasicInfo("name", e.target.value)}
                style={{ ...s.input, ...(fieldErrors.name ? s.inputError : {}) }}
              />
            </FormField>

            <div style={{ ...s.fieldGridTwo, ...(isDesktop ? s.fieldGridTwoDesktop : {}) }}>
              <FormField label="SKU" error={fieldErrors.sku}>
                <input
                  type="text"
                  placeholder="e.g. RF-IPS-800VA"
                  value={basicInfo.sku}
                  onChange={(e) => updateBasicInfo("sku", e.target.value)}
                  style={{ ...s.input, ...(fieldErrors.sku ? s.inputError : {}) }}
                />
              </FormField>

              <FormField label="Warranty" error={fieldErrors.warranty}>
                <input
                  type="text"
                  placeholder="e.g. 2 Years"
                  value={basicInfo.warranty}
                  onChange={(e) => updateBasicInfo("warranty", e.target.value)}
                  style={{ ...s.input, ...(fieldErrors.warranty ? s.inputError : {}) }}
                />
              </FormField>
            </div>

            <div style={{ ...s.fieldGridTwo, ...(isDesktop ? s.fieldGridTwoDesktop : {}) }}>
              <FormField label="Category" required error={fieldErrors.category_id || fieldErrors.category}>
                <select
                  value={basicInfo.category}
                  onChange={(e) => updateBasicInfo("category", e.target.value)}
                  style={{
                    ...s.select,
                    ...(fieldErrors.category_id || fieldErrors.category ? s.inputError : {}),
                  }}
                >
                  <option value="">Select category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Brand" required error={fieldErrors.brand_id || fieldErrors.brand}>
                <select
                  value={basicInfo.brand}
                  onChange={(e) => updateBasicInfo("brand", e.target.value)}
                  style={{
                    ...s.select,
                    ...(fieldErrors.brand_id || fieldErrors.brand ? s.inputError : {}),
                  }}
                >
                  <option value="">Select brand</option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <FormField label="Product Image" error={fieldErrors.image}>
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileInputRef.current?.click()}
                style={s.dropzone}
              >
                <div style={s.dropzoneIconWrap}>
                  <UploadCloud size={20} color="#64748b" />
                </div>
                <p
                  className="text-sm font-semibold text-slate-700"
                  style={{ margin: 0, marginTop: "10px" }}
                >
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-slate-400" style={{ margin: 0, marginTop: "4px" }}>
                  PNG, JPG or WEBP, up to 5MB
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileSelected(e.target.files)}
                  style={{ display: "none" }}
                />
              </div>

              {image && (
                <div style={s.thumbRow}>
                  <div style={s.thumb}>
                    <img
                      src={image.url}
                      alt={image.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      aria-label="Remove image"
                      style={s.removeImgBtn}
                    >
                      <X size={10} />
                    </button>
                  </div>
                </div>
              )}
            </FormField>
          </div>
        </div>

        {/* 2. Description */}
        <div style={s.card}>
          <h2 style={s.cardTitle}>Description</h2>
          <div style={s.fieldStack}>
            <FormField label="Short Description" error={fieldErrors.short_description}>
              <input
                type="text"
                placeholder="Brief product summary (shown in cards)"
                value={basicInfo.shortDescription}
                onChange={(e) => updateBasicInfo("shortDescription", e.target.value)}
                style={s.input}
              />
            </FormField>

            <FormField label="Full Description" error={fieldErrors.description}>
              <textarea
                rows={5}
                placeholder="Detailed product description, features, and benefits..."
                value={basicInfo.fullDescription}
                onChange={(e) => updateBasicInfo("fullDescription", e.target.value)}
                style={s.textarea}
              />
            </FormField>
          </div>
        </div>

        {/* 3. Pricing & Stock */}
        <div style={s.card}>
          <h2 style={s.cardTitle}>Pricing &amp; Stock</h2>
          <div style={{ ...s.fieldGridThree, ...(isDesktop ? s.fieldGridThreeDesktop : {}) }}>
            <FormField label="Regular Price" required error={fieldErrors.price || fieldErrors.regularPrice}>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={pricing.regularPrice}
                onChange={(e) => updatePricing("regularPrice", e.target.value)}
                style={{
                  ...s.input,
                  ...(fieldErrors.price || fieldErrors.regularPrice ? s.inputError : {}),
                }}
              />
            </FormField>

            <FormField label="Discount Price" error={fieldErrors.discount_price}>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={pricing.discountPrice}
                onChange={(e) => updatePricing("discountPrice", e.target.value)}
                style={s.input}
              />
            </FormField>

            <FormField label="Stock Quantity" required error={fieldErrors.stock || fieldErrors.stockQuantity}>
              <input
                type="number"
                min="0"
                placeholder="0"
                value={pricing.stockQuantity}
                onChange={(e) => updatePricing("stockQuantity", e.target.value)}
                style={{
                  ...s.input,
                  ...(fieldErrors.stock || fieldErrors.stockQuantity ? s.inputError : {}),
                }}
              />
            </FormField>
          </div>
        </div>

        {/* 4. Specifications */}
        {/* <div style={s.card}>
          <h2 style={s.cardTitle}>Specifications</h2>

          {specifications.length === 0 ? (
            <p className="text-sm text-slate-400" style={{ textAlign: "center", padding: "16px 0" }}>
              No specifications added yet.
            </p>
          ) : (
            <div style={s.specStack}>
              {specifications.map((row) => (
                <div key={row.id} style={s.specRow}>
                  <input
                    type="text"
                    placeholder="Specification Name (e.g. Capacity)"
                    value={row.key}
                    onChange={(e) => updateSpecificationRow(row.id, "key", e.target.value)}
                    style={{ ...s.input, flex: 1 }}
                  />
                  <input
                    type="text"
                    placeholder="Specification Value (e.g. 200Ah)"
                    value={row.value}
                    onChange={(e) => updateSpecificationRow(row.id, "value", e.target.value)}
                    style={{ ...s.input, flex: 1 }}
                  />
                  <button
                    type="button"
                    onClick={() => removeSpecificationRow(row.id)}
                    aria-label="Remove specification"
                    style={{ ...s.iconButton, color: "#94a3b8" }}
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={addSpecificationRow}
            style={{ ...s.addSpecButton, color: "#2563eb" }}
          >
            <Plus size={15} />
            Add Specification
          </button>
          {fieldErrors.specification && <p style={s.errorText}>{fieldErrors.specification}</p>}
        </div> */}

        {/* 5. Publish */}
        <div style={s.card}>
          <h2 style={s.cardTitle}>Publish</h2>

          <div style={s.publishRow}>
            <div style={s.publishLeft}>
              <div style={s.statusField}>
                <label
                  className="text-sm font-medium text-slate-700"
                  style={{ display: "block", marginBottom: "6px" }}
                >
                  Status
                </label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} style={s.select}>
                  {STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <label style={s.checkboxRow}>
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={() => setIsFeatured((prev) => !prev)}
                  style={s.checkbox}
                />
                Featured Product
              </label>
            </div>

            <div style={s.actionRow}>
              <button
                type="button"
                onClick={() => navigate("/admin/products")}
                disabled={submitting}
                style={s.secondaryButton}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                style={{ ...s.primaryButton, ...(submitting ? s.primaryButtonDisabled : {}) }}
              >
                {submitting ? "Adding..." : "Add Product"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}