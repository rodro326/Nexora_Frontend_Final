
import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  UploadCloud,
  X,
  Save,
  Package,
  Image as ImageIcon,
  DollarSign,
  Settings2,
  Info,
  CheckCircle2,
} from "lucide-react";
import axios from "axios";

const STATUS_OPTIONS = [
  { value: "active", label: "Active — Visible in shop" },
  { value: "draft", label: "Draft — Hidden from shop" },
  { value: "out_of_stock", label: "Out of Stock" },
];

const VISIBILITY_OPTIONS = [
  { value: "public", label: "Public" },
  { value: "private", label: "Private" },
];

const LABEL_OPTIONS = [
  "New Arrival",
  "Best Seller",
  "Featured",
  "Flash Sale",
];

const styles = {
  page: {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
    paddingBottom: "30px",
    color: "#1e293b",
  },

  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "15px",
  },

  headerTitle: {
    fontSize: "23px",
    fontWeight: 700,
    margin: 0,
    color: "#172554",
  },

  subtitle: {
    fontSize: "13px",
    color: "#94a3b8",
    margin: "6px 0 0",
  },

  backButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    padding: "10px 15px",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "9px",
    color: "#475569",
    fontSize: "13px",
    fontWeight: 600,
    textDecoration: "none",
  },

  layout: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "20px",
    alignItems: "start",
  },

  main: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    minWidth: 0,
  },

  sidebar: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  card: {
    background: "#ffffff",
    border: "1px solid #e8edf4",
    borderRadius: "13px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(15,23,42,0.025)",
  },

  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "17px 20px",
    borderBottom: "1px solid #f1f5f9",
  },

  iconBox: {
    width: "37px",
    height: "37px",
    borderRadius: "9px",
    background: "#eff6ff",
    color: "#2563eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  cardTitle: {
    fontSize: "14px",
    fontWeight: 650,
    color: "#1e293b",
    margin: 0,
  },

  cardDescription: {
    fontSize: "11px",
    color: "#94a3b8",
    margin: "4px 0 0",
  },

  cardBody: {
    padding: "21px",
  },

  gridTwo: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "17px",
  },

  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    color: "#475569",
    marginBottom: "8px",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "11px 13px",
    border: "1px solid #dfe6ef",
    borderRadius: "8px",
    outline: "none",
    fontSize: "13px",
    color: "#334155",
    background: "#fff",
  },

  textarea: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px 13px",
    border: "1px solid #dfe6ef",
    borderRadius: "8px",
    outline: "none",
    fontSize: "13px",
    color: "#334155",
    background: "#fff",
    resize: "vertical",
    fontFamily: "inherit",
  },

  select: {
    width: "100%",
    boxSizing: "border-box",
    padding: "11px 13px",
    border: "1px solid #dfe6ef",
    borderRadius: "8px",
    outline: "none",
    fontSize: "13px",
    color: "#334155",
    background: "#fff",
    cursor: "pointer",
  },

  uploadArea: {
    padding: "32px 15px",
    textAlign: "center",
    border: "2px dashed #cbdcf5",
    borderRadius: "11px",
    background: "#f8fbff",
    cursor: "pointer",
  },

  uploadIcon: {
    width: "48px",
    height: "48px",
    margin: "0 auto 12px",
    background: "#e8f1ff",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#2563eb",
  },

  imageGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "13px",
    marginTop: "18px",
  },

  imageBox: {
    width: "90px",
    height: "90px",
    position: "relative",
    borderRadius: "9px",
    border: "1px solid #e2e8f0",
    overflow: "hidden",
  },

  mainBadge: {
    position: "absolute",
    left: "5px",
    top: "5px",
    fontSize: "9px",
    padding: "3px 6px",
    borderRadius: "4px",
    background: "#2563eb",
    color: "#fff",
    fontWeight: 600,
  },

  removeButton: {
    position: "absolute",
    top: "5px",
    right: "5px",
    border: "none",
    borderRadius: "50%",
    width: "21px",
    height: "21px",
    background: "#ef4444",
    color: "#fff",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  sidebarBody: {
    padding: "19px",
  },

  primaryButton: {
    width: "100%",
    padding: "12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "9px",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "8px",
  },

  secondaryButton: {
    width: "100%",
    padding: "11px",
    background: "#fff",
    color: "#475569",
    border: "1px solid #dfe6ef",
    borderRadius: "9px",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
  },

  checkboxRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "13px",
    color: "#475569",
    cursor: "pointer",
  },
};

function Field({ label, required, children }) {
  return (
    <div>
      <label style={styles.label}>
        {label}
        {required && (
          <span style={{ color: "#ef4444" }}> *</span>
        )}
      </label>
      {children}
    </div>
  );
}

function SectionHeader({ icon: Icon, title, description }) {
  return (
    <div style={styles.cardHeader}>
      <div style={styles.iconBox}>
        <Icon size={18} />
      </div>
      <div>
        <h3 style={styles.cardTitle}>{title}</h3>
        <p style={styles.cardDescription}>{description}</p>
      </div>
    </div>
  );
}

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined"
      ? window.innerWidth >= 1024
      : true
  );

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const [basicInfo, setBasicInfo] = useState({
    name: "",
    category: "",
    brand: "",
    shortDescription: "",
    fullDescription: "",
    SKU: "",
    warranty: "",
  });

  const [pricing, setPricing] = useState({
    regularPrice: "",
    discountPrice: "",
    costPrice: "",
    stockQuantity: "",
    lowStockAlert: "",
    installationCost: "",
  });

  const [images, setImages] = useState([]);

  const [publishSettings, setPublishSettings] = useState({
    status: "active",
    visibility: "public",
  });

  const [labels, setLabels] = useState(
    LABEL_OPTIONS.reduce(
      (acc, label) => ({ ...acc, [label]: false }),
      {}
    )
  );

  // Responsive layout
  useEffect(() => {
    const onResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Fetch product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `http://127.0.0.1:8003/api/products/${id}`
        );

        const data = res.data.data;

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

        setBasicInfo({
          name: data.name || "",
          category: data.category_id || "",
          brand: data.brand_id || "",
          shortDescription: data.short_description || "",
          fullDescription: data.description || "",
          SKU: data.SKU || "",
          warranty: data.warranty || "",
        });
        setPricing({
          regularPrice: data.price || "",
          discountPrice: data.discount_price || "",
          costPrice: data.cost_price || "",
          stockQuantity: data.stock || "",
          lowStockAlert: data.low_stock_alert || "",
          installationCost: data.installation_cost || "",
        });

        setPublishSettings({
          status: data.status == 1 ? "active" : "draft",
          visibility: "public",
        });

        setLabels({
          "New Arrival": false,
          "Best Seller": false,
          Featured: data.is_featured == 1,
          "Flash Sale": false,
        });
      } catch (error) {
        console.error("Failed to load product:", error);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  // Fetch categories and brands
  useEffect(() => {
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

  const updateBasicInfo = (field, value) => {
    setBasicInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const updatePricing = (field, value) => {
    setPricing((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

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

  const removeImage = (imageId) => {
    setImages((prev) =>
      prev.filter((img) => img.id !== imageId)
    );
  };

  const toggleLabel = (label) => {
    setLabels((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  // Update product - specifications are not sent
  const handleUpdate = async () => {
    try {
      const formData = new FormData();

      formData.append("_method", "PUT");
      formData.append("category_id", basicInfo.category);
      formData.append("brand_id", basicInfo.brand);
      formData.append("name", basicInfo.name);
      formData.append("SKU", basicInfo.SKU);
      formData.append("price", pricing.regularPrice);
      formData.append("discount_price", pricing.discountPrice);
      formData.append("stock", pricing.stockQuantity);

      formData.append(
        "short_description",
        basicInfo.shortDescription
      );

      formData.append(
        "description",
        basicInfo.fullDescription
      );

      formData.append("warranty", basicInfo.warranty);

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
    const payload = {
      ...basicInfo,
      pricing,
      publish: {
        ...publishSettings,
        status: "draft",
      },
      labels: Object.keys(labels).filter(
        (label) => labels[label]
      ),
    };

    console.log("Save product as draft:", payload);
    navigate("/admin/products");
  };

  return (
    <div style={styles.page}>

      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.headerTitle}>Edit Product</h1>
          <p style={styles.subtitle}>
            Manage and update your product information
          </p>
        </div>

        <Link
          to="/admin/products"
          style={styles.backButton}
        >
          <ArrowLeft size={15} />
          Back to Products
        </Link>
      </div>

      {/* Main Layout */}
      <div
        style={{
          ...styles.layout,
          ...(isDesktop
            ? { gridTemplateColumns: "minmax(0, 1fr) 290px" }
            : {}),
        }}
      >

        {/* Main Content */}
        <div style={styles.main}>

          {/* Basic Information */}
          <div style={styles.card}>
            <SectionHeader
              icon={Package}
              title="Basic Information"
              description="Product name, category and details"
            />

            <div style={styles.cardBody}>
              <div style={styles.gridTwo}>
                <Field label="Product Name" required>
                  <input
                    type="text"
                    placeholder="Enter product name"
                    value={basicInfo.name}
                    onChange={(e) =>
                      updateBasicInfo("name", e.target.value)
                    }
                    style={styles.input}
                  />
                </Field>

                <div
                  style={{
                    ...styles.gridTwo,
                    ...(isDesktop
                      ? { gridTemplateColumns: "1fr 1fr" }
                      : {}),
                  }}
                >
                  <Field label="Category" required>
                    <select
                      value={basicInfo.category}
                      onChange={(e) =>
                        updateBasicInfo("category", e.target.value)
                      }
                      style={styles.select}
                    >
                      <option value="">Select category</option>

                      {categories.map((category) => (
                        <option
                          key={category.id}
                          value={category.id}
                        >
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Brand" required>
                    <select
                      value={basicInfo.brand}
                      onChange={(e) =>
                        updateBasicInfo("brand", e.target.value)
                      }
                      style={styles.select}
                    >
                      <option value="">Select brand</option>

                      {brands.map((brand) => (
                        <option
                          key={brand.id}
                          value={brand.id}
                        >
                          {brand.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Description">
                  <textarea
                    rows={5}
                    placeholder="Enter product description..."
                    value={basicInfo.fullDescription}
                    onChange={(e) =>
                      updateBasicInfo(
                        "fullDescription",
                        e.target.value
                      )
                    }
                    style={styles.textarea}
                  />
                </Field>

                <div
                  style={{
                    ...styles.gridTwo,
                    ...(isDesktop
                      ? { gridTemplateColumns: "1fr 1fr" }
                      : {}),
                  }}
                >
                  <Field label="SKU / Model Number">
                    <input
                      type="text"
                      placeholder="Enter SKU"
                      value={basicInfo.SKU}
                      onChange={(e) =>
                        updateBasicInfo("SKU", e.target.value)
                      }
                      style={styles.input}
                    />
                  </Field>

                  <Field label="Warranty">
                    <input
                      type="text"
                      placeholder="e.g. 2 Years"
                      value={basicInfo.warranty}
                      onChange={(e) =>
                        updateBasicInfo("warranty", e.target.value)
                      }
                      style={styles.input}
                    />
                  </Field>
                </div>
              </div>
            </div>
          </div>

          {/* Product Media */}
          <div style={styles.card}>
            <SectionHeader
              icon={ImageIcon}
              title="Product Media"
              description="Upload and manage product images"
            />

            <div style={styles.cardBody}>
              <div
                style={styles.uploadArea}
                onClick={() => fileInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
              >
                <div style={styles.uploadIcon}>
                  <UploadCloud size={24} />
                </div>

                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    margin: "0 0 6px",
                    color: "#334155",
                  }}
                >
                  Click to upload or drag and drop
                </p>

                <p
                  style={{
                    fontSize: "12px",
                    color: "#94a3b8",
                    margin: 0,
                  }}
                >
                  PNG, JPG or WEBP, up to 5MB each
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) =>
                    handleFilesSelected(e.target.files)
                  }
                  style={{ display: "none" }}
                />
              </div>

              {images.length > 0 && (
                <>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#64748b",
                      fontWeight: 600,
                      margin: "20px 0 0",
                    }}
                  >
                    Uploaded Images
                  </p>

                  <div style={styles.imageGrid}>
                    {images.map((img, index) => (
                      <div
                        key={img.id}
                        style={styles.imageBox}
                      >
                        <img
                          src={img.url}
                          alt={img.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />

                        {index === 0 && (
                          <span style={styles.mainBadge}>
                            Main
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => removeImage(img.id)}
                          style={styles.removeButton}
                          aria-label="Remove image"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Pricing */}
          <div style={styles.card}>
            <SectionHeader
              icon={DollarSign}
              title="Pricing & Inventory"
              description="Manage product price and available stock"
            />

            <div style={styles.cardBody}>
              <div
                style={{
                  ...styles.gridTwo,
                  ...(isDesktop
                    ? { gridTemplateColumns: "1fr 1fr" }
                    : {}),
                }}
              >
                <Field label="Regular Price" required>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={pricing.regularPrice}
                    onChange={(e) =>
                      updatePricing(
                        "regularPrice",
                        e.target.value
                      )
                    }
                    style={styles.input}
                  />
                </Field>

                <Field label="Discount Price">
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={pricing.discountPrice}
                    onChange={(e) =>
                      updatePricing(
                        "discountPrice",
                        e.target.value
                      )
                    }
                    style={styles.input}
                  />
                </Field>

                <Field label="Stock Quantity" required>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={pricing.stockQuantity}
                    onChange={(e) =>
                      updatePricing(
                        "stockQuantity",
                        e.target.value
                      )
                    }
                    style={styles.input}
                  />
                </Field>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div style={styles.sidebar}>

          {/* Publish Settings */}
          <div style={styles.card}>
            <SectionHeader
              icon={Settings2}
              title="Publish Settings"
              description="Control product visibility"
            />

            <div style={styles.sidebarBody}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "17px",
                }}
              >
                <Field label="Status">
                  <select
                    value={publishSettings.status}
                    onChange={(e) =>
                      setPublishSettings((prev) => ({
                        ...prev,
                        status: e.target.value,
                      }))
                    }
                    style={styles.select}
                  >
                    {STATUS_OPTIONS.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Visibility">
                  <select
                    value={publishSettings.visibility}
                    onChange={(e) =>
                      setPublishSettings((prev) => ({
                        ...prev,
                        visibility: e.target.value,
                      }))
                    }
                    style={styles.select}
                  >
                    {VISIBILITY_OPTIONS.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div
                style={{
                  height: "1px",
                  background: "#f1f5f9",
                  margin: "20px 0",
                }}
              />

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <button
                  type="button"
                  onClick={handleUpdate}
                  style={styles.primaryButton}
                >
                  <Save size={15} />
                  Update Product
                </button>

                <button
                  type="button"
                  onClick={handleSaveDraft}
                  style={styles.secondaryButton}
                >
                  Save as Draft
                </button>

                <Link
                  to="/admin/products"
                  style={{
                    textAlign: "center",
                    textDecoration: "none",
                    color: "#64748b",
                    fontSize: "12px",
                    padding: "5px",
                  }}
                >
                  Cancel
                </Link>
              </div>
            </div>
          </div>

          {/* Labels */}
          <div style={styles.card}>
            <SectionHeader
              icon={CheckCircle2}
              title="Labels & Badges"
              description="Select product labels"
            />

            <div style={styles.sidebarBody}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "15px",
                }}
              >
                {LABEL_OPTIONS.map((label) => (
                  <label
                    key={label}
                    style={{
                      ...styles.checkboxRow,
                      padding: "2px 0",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={labels[label]}
                      onChange={() => toggleLabel(label)}
                      style={{
                        width: "16px",
                        height: "16px",
                        accentColor: "#2563eb",
                      }}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Information */}
          <div
            style={{
              padding: "15px",
              background: "#eff6ff",
              border: "1px solid #dbeafe",
              borderRadius: "11px",
              display: "flex",
              alignItems: "flex-start",
              gap: "10px",
            }}
          >
            <Info
              size={17}
              color="#2563eb"
              style={{ flexShrink: 0, marginTop: "2px" }}
            />

            <p
              style={{
                fontSize: "11px",
                lineHeight: 1.6,
                color: "#475569",
                margin: 0,
              }}
            >
              Review your product information before updating.
              Changes will be reflected in your product listing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
