import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, Info, X, Plus, UploadCloud } from "lucide-react";
import axios from "axios";

/* -------------------------------------------------------------------------
   NOTE ON STYLING
   All spacing (margin / padding / gap) below is applied via inline `style`
   objects instead of Tailwind spacing utilities (p-*, m-*, gap-*, space-y-*).
   This makes the layout render correctly regardless of whether the host
   project's Tailwind config generates spacing utilities. Tailwind classes
   are still used for colors, borders, radius, shadows and typography.
------------------------------------------------------------------------- */

const TABS = [
  { id: "basic", label: "Basic" },
  { id: "specifications", label: "Specifications" },
  { id: "media", label: "Media" },
  { id: "pricing", label: "Pricing" },
];

const CATEGORY_OPTIONS = [
  "IPS & UPS",
  "Solar Panel",
  "Battery",
  "Inverter",
  "Stabilizer",
  "Accessories",
];

const BRAND_OPTIONS = ["Rahimafrooz", "Volvo", "Hamko", "Navana", "Global", "Rays"];

const STATUS_OPTIONS = [
  { value: "active", label: "Active — Visible in shop" },
  { value: "draft", label: "Draft — Hidden from shop" },
  { value: "out_of_stock", label: "Out of Stock" },
];

const VISIBILITY_OPTIONS = [
  { value: "public", label: "Public" },
  { value: "private", label: "Private" },
];

const LABEL_OPTIONS = ["New Arrival", "Best Seller", "Featured", "Flash Sale"];

/* ---------------------------------------------------------------------- */
/* Shared inline style tokens                                             */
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

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "24px",
  },
  gridDesktop: {
    gridTemplateColumns: "2fr 1fr",
  },

  leftCol: { display: "flex", flexDirection: "column", gap: "24px" },
  rightCol: { display: "flex", flexDirection: "column", gap: "24px" },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
    overflow: "hidden",
  },
  sideCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
    padding: "20px",
  },

  tabBar: {
    display: "flex",
    gap: "4px",
    borderBottom: "1px solid #e2e8f0",
    padding: "0 8px",
    overflowX: "auto",
  },
  tabButton: {
    whiteSpace: "nowrap",
    padding: "14px 20px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    background: "none",
    border: "none",
    borderBottom: "2px solid transparent",
  },

  tabContent: { padding: "24px" },
  fieldStack: { display: "flex", flexDirection: "column", gap: "20px" },
  fieldGridTwo: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "16px",
  },
  fieldGridTwoDesktop: { gridTemplateColumns: "1fr 1fr" },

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
    marginTop: "20px",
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
    padding: "40px",
    cursor: "pointer",
  },
  dropzoneIconWrap: {
    width: "56px",
    height: "56px",
    borderRadius: "16px",
    backgroundColor: "#f1f5f9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  thumbGrid: {
    marginTop: "24px",
    display: "flex",
    flexWrap: "wrap",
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
  mainBadge: {
    position: "absolute",
    top: 0,
    left: 0,
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontSize: "9px",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.03em",
    padding: "2px 6px",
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

  sideTitle: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#1e293b",
    marginBottom: "16px",
  },
  sideFieldStack: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    marginBottom: "20px",
  },
  sideButtonStack: { display: "flex", flexDirection: "column", gap: "10px" },
  primaryButton: {
    width: "100%",
    cursor: "pointer",
    borderRadius: "10px",
    border: "none",
    padding: "10px 0",
    fontSize: "14px",
    fontWeight: 600,
    color: "#ffffff",
    backgroundColor: "#2563eb",
  },
  secondaryButton: {
    width: "100%",
    cursor: "pointer",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    padding: "10px 0",
    fontSize: "14px",
    fontWeight: 500,
    color: "#334155",
    backgroundColor: "#ffffff",
  },

  checkboxStack: { display: "flex", flexDirection: "column", gap: "14px" },
  checkboxRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "14px",
    color: "#475569",
    cursor: "pointer",
  },
  checkbox: { width: "16px", height: "16px", cursor: "pointer" },
};

/* ---------------------------------------------------------------------- */
/* Reusable field label                                                   */
/* ---------------------------------------------------------------------- */
function FormField({ label, required, info, children }) {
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
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* Main page component                                                    */
/* ---------------------------------------------------------------------- */
export default function EditProduct() {
  const { id } = useParams();
 useEffect(() => {
  const fetchProduct = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8003/api/products/${id}`
      );

      const data = res.data.data;
      console.log(data.image);
      if (data.image) {
  setImages([
    {
      id: data.id,
    url: `http://127.0.0.1:8003/uploads/products/${data.image}`,
      name: data.name,
      file: null,
    },
  ]);
}

      // Basic Info
      setBasicInfo({
        name: data.name || "",
        category: data.category_id || "",
        brand: data.brand_id || "",
        shortDescription: data.short_description || "",
        fullDescription: data.description || "",
        sku: data.sku || "",
        warranty: data.warranty || "",
      });

      // Pricing
      setPricing({
        regularPrice: data.price || "",
        discountPrice: data.discount_price || "",
        costPrice: data.cost_price || "",
        stockQuantity: data.stock || "",
        lowStockAlert: data.low_stock_alert || "",
        installationCost: data.installation_cost || "",
      });

      // Publish Settings
      setPublishSettings({
        status: data.status == 1 ? "active" : "draft",
        visibility: "public",
      });

      // Labels
      setLabels({
        "New Arrival": false,
        "Best Seller": false,
        "Featured": data.is_featured == 1,
        "Flash Sale": false,
      });

    } catch (error) {
      console.error("Failed to load product:", error);
    }
  };

  if (id) {
    fetchProduct();
  }
}, [id]);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState("basic");
  const [categories, setCategories] = useState([]);
const [brands, setBrands] = useState([]);

  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );

  React.useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);

  }, []);
  React.useEffect(() => {
  const fetchData = async () => {
    try {
      const [categoryRes, brandRes] = await Promise.all([
        axios.get("http://127.0.0.1:8003/api/categories"),
        axios.get("http://127.0.0.1:8003/api/brands"),
      ]);

      setCategories(categoryRes.data.data);
      setBrands(brandRes.data.data);
    } catch (error) {
      console.error("Failed to load categories and brands:", error);
    }
  };

  fetchData();
}, []);

  const [basicInfo, setBasicInfo] = useState({
    name: "",
    category: "",
    brand: "",
    shortDescription: "",
    fullDescription: "",
    sku: "",
    warranty: "",
  });

  const [specifications, setSpecifications] = useState([
    { id: crypto.randomUUID(), key: "", value: "" },
  ]);

  const [images, setImages] = useState([]);

  const [pricing, setPricing] = useState({
    regularPrice: "",
    discountPrice: "",
    costPrice: "",
    stockQuantity: "",
    lowStockAlert: "",
    installationCost: "",
  });

  const [publishSettings, setPublishSettings] = useState({
    status: "active",
    visibility: "public",
  });

  const [labels, setLabels] = useState(
    LABEL_OPTIONS.reduce((acc, label) => ({ ...acc, [label]: false }), {})
  );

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

  const handleFilesSelected = (fileList) => {
    const newImages = Array.from(fileList).map((file) => ({
      id: crypto.randomUUID(),
      file,
      url: URL.createObjectURL(file),
      name: file.name,
    }));
    setImages((prev) => [...prev, ...newImages]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files?.length) {
      handleFilesSelected(e.dataTransfer.files);
    }
  };

  const removeImage = (id) =>
    setImages((prev) => prev.filter((img) => img.id !== id));

  const toggleLabel = (label) =>
    setLabels((prev) => ({ ...prev, [label]: !prev[label] }));

  const buildPayload = (status) => ({
    ...basicInfo,
    specifications: specifications
      .filter((row) => row.key.trim() && row.value.trim())
      .map(({ key, value }) => ({ key, value })),
    images: images.map((img) => img.file),
    pricing,
    publish: { ...publishSettings, status },
    labels: Object.keys(labels).filter((label) => labels[label]),
  });

const handleUpdate = async () => {
  console.log(id);

  try {
    const formData = new FormData();

    formData.append("_method", "PUT");

    formData.append("category_id", basicInfo.category);
    formData.append("brand_id", basicInfo.brand);
    formData.append("name", basicInfo.name);
    formData.append("price", pricing.regularPrice);
    formData.append("discount_price", pricing.discountPrice);
    formData.append("stock", pricing.stockQuantity);
    formData.append("short_description", basicInfo.shortDescription);
    formData.append("description", basicInfo.fullDescription);

    formData.append(
      "specification",
      JSON.stringify(
        specifications.filter(
          (item) => item.key.trim() && item.value.trim()
        )
      )
    );

    formData.append(
      "status",
      publishSettings.status === "active" ? 1 : 0
    );

    formData.append(
      "is_featured",
      labels["Featured"] ? 1 : 0
    );

    if (images.length > 0 && images[0].file) {
      formData.append("image", images[0].file);
    }

    const response = await axios.post(
      `http://127.0.0.1:8003/api/products/${id}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log(response.data);

    alert("Product updated successfully!");

    navigate("/admin/products");

  } catch (error) {
    console.error(error.response?.data || error);
    console.log(error.response?.data?.errors);
    alert("Failed to update product.");
  }
};

  const handleSaveDraft = () => {
    const payload = buildPayload("draft");
    console.log("Save product as draft:", payload);
    navigate("/admin/products");
  };

  const twoColGrid = {
    ...s.fieldGridTwo,
    ...(isDesktop ? {} : {}),
  };

  /* ------------------------------ render ----------------------------- */
  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.headerRow}>
          <div>
            <h1 className="text-2xl font-bold text-slate-800" style={{ margin: 0 }}>
        Edit Product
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
      </div>

      {/* Main layout */}
      <div style={{ ...s.grid, ...(isDesktop ? s.gridDesktop : {}) }}>
        {/* LEFT — product form */}
        <div style={s.leftCol}>
          <div style={s.card}>
            {/* Tab bar */}
            <div style={s.tabBar}>
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    ...s.tabButton,
                    color: activeTab === tab.id ? "#2563eb" : "#64748b",
                    borderBottomColor:
                      activeTab === tab.id ? "#2563eb" : "transparent",
                    backgroundColor:
                      activeTab === tab.id ? "rgba(239,246,255,0.6)" : "transparent",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div style={s.tabContent}>
              {/* ---------------- Basic tab ---------------- */}
              {activeTab === "basic" && (
                <div style={s.fieldStack}>
                  <FormField label="Product Name" required>
                    <input
                      type="text"
                      placeholder="e.g. Rahimafrooz IPS 800VA Smart Series"
                      value={basicInfo.name}
                      onChange={(e) => updateBasicInfo("name", e.target.value)}
                      style={s.input}
                    />
                  </FormField>

                  <div style={{ ...s.fieldGridTwo, ...(isDesktop ? s.fieldGridTwoDesktop : {}) }}>
                    <FormField label="Category" required>
                      <select
                        value={basicInfo.category}
                        onChange={(e) => updateBasicInfo("category", e.target.value)}
                        style={s.select}
                      >
                        <option value="">Select category</option>
                       {categories.map((category) => (
  <option key={category.id} value={category.id}>
    {category.name}
  </option>
))}
                      </select>
                    </FormField>

                    <FormField label="Brand" required>
                      <select
                        value={basicInfo.brand}
                        onChange={(e) => updateBasicInfo("brand", e.target.value)}
                        style={s.select}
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

                  <FormField label="Short Description">
                    <input
                      type="text"
                      placeholder="Brief product summary (shown in cards)"
                      value={basicInfo.shortDescription}
                      onChange={(e) =>
                        updateBasicInfo("shortDescription", e.target.value)
                      }
                      style={s.input}
                    />
                  </FormField>

                  <FormField label="Full Description">
                    <textarea
                      rows={5}
                      placeholder="Detailed product description, features, and benefits..."
                      value={basicInfo.fullDescription}
                      onChange={(e) =>
                        updateBasicInfo("fullDescription", e.target.value)
                      }
                      style={s.textarea}
                    />
                  </FormField>

                  <div style={{ ...s.fieldGridTwo, ...(isDesktop ? s.fieldGridTwoDesktop : {}) }}>
                    <FormField label="SKU / Model Number">
                      <input
                        type="text"
                        placeholder="e.g. RF-IPS-800VA"
                        value={basicInfo.sku}
                        onChange={(e) => updateBasicInfo("sku", e.target.value)}
                        style={s.input}
                      />
                    </FormField>
                    <FormField label="Warranty">
                      <input
                        type="text"
                        placeholder="e.g. 2 Years"
                        value={basicInfo.warranty}
                        onChange={(e) => updateBasicInfo("warranty", e.target.value)}
                        style={s.input}
                      />
                    </FormField>
                  </div>
                </div>
              )}

              {/* ---------------- Specifications tab ---------------- */}
              {activeTab === "specifications" && (
                <div>
                  {specifications.length === 0 ? (
                    <p
                      className="text-sm text-slate-400"
                      style={{ textAlign: "center", padding: "24px 0" }}
                    >
                      No specifications added yet.
                    </p>
                  ) : (
                    <div style={s.specStack}>
                      {specifications.map((row) => (
                        <div key={row.id} style={s.specRow}>
                          <input
                            type="text"
                            placeholder="Key (e.g. Capacity)"
                            value={row.key}
                            onChange={(e) =>
                              updateSpecificationRow(row.id, "key", e.target.value)
                            }
                            style={{ ...s.input, flex: 1 }}
                          />
                          <input
                            type="text"
                            placeholder="Value (e.g. 800VA)"
                            value={row.value}
                            onChange={(e) =>
                              updateSpecificationRow(row.id, "value", e.target.value)
                            }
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
                </div>
              )}

              {/* ---------------- Media tab ---------------- */}
              {activeTab === "media" && (
                <div>
                  <div
                    onDrop={handleDrop}
                    onDragOver={(e) => e.preventDefault()}
                    onClick={() => fileInputRef.current?.click()}
                    style={s.dropzone}
                  >
                    <div style={s.dropzoneIconWrap}>
                      <UploadCloud size={24} color="#64748b" />
                    </div>
                    <p
                      className="text-sm font-semibold text-slate-700"
                      style={{ margin: 0, marginTop: "12px" }}
                    >
                      Click to upload or drag and drop
                    </p>
                    <p
                      className="text-xs text-slate-400"
                      style={{ margin: 0, marginTop: "4px" }}
                    >
                      PNG, JPG or WEBP, up to 5MB each
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={(e) => handleFilesSelected(e.target.files)}
                      style={{ display: "none" }}
                    />
                  </div>

                  {images.length > 0 && (
                    <div style={s.thumbGrid}>
                      {images.map((img, index) => (
                        <div key={img.id} style={s.thumb}>
                          <img
                            src={img.url}
                            alt={img.name}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              display: "block",
                            }}
                          />
                          {index === 0 && <span style={s.mainBadge}>Main</span>}
                          <button
                            type="button"
                            onClick={() => removeImage(img.id)}
                            aria-label="Remove image"
                            style={s.removeImgBtn}
                          >
                            <X size={10} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ---------------- Pricing tab ---------------- */}
              {activeTab === "pricing" && (
                <div style={{ ...s.fieldGridTwo, ...(isDesktop ? s.fieldGridTwoDesktop : {}) }}>
                  <FormField label="Regular Price" required>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={pricing.regularPrice}
                      onChange={(e) => updatePricing("regularPrice", e.target.value)}
                      style={s.input}
                    />
                  </FormField>
                  <FormField label="Discount Price">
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
                  <FormField label="Cost Price">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={pricing.costPrice}
                      onChange={(e) => updatePricing("costPrice", e.target.value)}
                      style={s.input}
                    />
                  </FormField>
                  <FormField label="Stock Quantity" required>
                    <input
                      type="number"
                      min="0"
                      placeholder="0"
                      value={pricing.stockQuantity}
                      onChange={(e) => updatePricing("stockQuantity", e.target.value)}
                      style={s.input}
                    />
                  </FormField>
                  <FormField label="Low Stock Alert">
                    <input
                      type="number"
                      min="0"
                      placeholder="0"
                      value={pricing.lowStockAlert}
                      onChange={(e) => updatePricing("lowStockAlert", e.target.value)}
                      style={s.input}
                    />
                  </FormField>
                  <FormField label="Installation Cost">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={pricing.installationCost}
                      onChange={(e) =>
                        updatePricing("installationCost", e.target.value)
                      }
                      style={s.input}
                    />
                  </FormField>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT — sidebar */}
        <div style={s.rightCol}>
          {/* update card */}
          <div style={s.sideCard}>
            <h3 style={s.sideTitle}>Publish</h3>

            <div style={s.sideFieldStack}>
              <div>
                <label
                  className="text-sm font-medium text-slate-700"
                  style={{ display: "block", marginBottom: "6px" }}
                >
                  Status
                </label>
                <select
                  value={publishSettings.status}
                  onChange={(e) =>
                    setPublishSettings((prev) => ({
                      ...prev,
                      status: e.target.value,
                    }))
                  }
                  style={s.select}
                >
                  {STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className="text-sm font-medium text-slate-700"
                  style={{ display: "block", marginBottom: "6px" }}
                >
                  Visibility
                </label>
                <select
                  value={publishSettings.visibility}
                  onChange={(e) =>
                    setPublishSettings((prev) => ({
                      ...prev,
                      visibility: e.target.value,
                    }))
                  }
                  style={s.select}
                >
                  {VISIBILITY_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={s.sideButtonStack}>
              <button type="button" onClick={handleUpdate} style={s.primaryButton}>
                Update Product
              </button>
              <button
                type="button"
                onClick={handleSaveDraft}
                style={s.secondaryButton}
              >
                Save as Draft
              </button>
            </div>
          </div>

          {/* Labels card */}
          <div style={s.sideCard}>
            <h3 style={s.sideTitle}>Labels &amp; Badges</h3>
            <div style={s.checkboxStack}>
              {LABEL_OPTIONS.map((label) => (
                <label key={label} style={s.checkboxRow}>
                  <input
                    type="checkbox"
                    checked={labels[label]}
                    onChange={() => toggleLabel(label)}
                    style={s.checkbox}
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}