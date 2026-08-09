import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import { ChevronLeft } from "lucide-react";

function EditInventory() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [currentStock, setCurrentStock] = useState("");
  const [minimumStock, setMinimumStock] = useState("");
  const [maximumStock, setMaximumStock] = useState("");
  const [status, setStatus] = useState(1);

 useEffect(() => {
  fetchInventory();
  fetchProducts();
}, [id]);

  const fetchInventory = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8003/api/inventories/${id}`
      );

      const data = response.data.data;

      setProductId(data.product_id);
      setCurrentStock(data.current_stock);
      setMinimumStock(data.minimum_stock);
      setMaximumStock(data.maximum_stock ?? "");
      setStatus(data.status);
    } catch (error) {
      console.error(error);
      alert("Failed to load inventory.");
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8003/api/products"
      );

      setProducts(response.data.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("product_id", productId);
      formData.append("current_stock", currentStock);
      formData.append("minimum_stock", minimumStock);
      formData.append("maximum_stock", maximumStock);
      formData.append("status", status);

      formData.append("_method", "PUT");

      await axios.post(
        `http://127.0.0.1:8003/api/inventories/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Inventory updated successfully!");
      navigate("/admin/inventories");
    } catch (error) {
      console.error(error.response?.data || error);
      alert("Failed to update inventory.");
    }
  };

  /* -------------------------- inline style tokens -------------------------- */
  const st = {
    page: { maxWidth: "720px", margin: "0 auto" },
    card: {
      backgroundColor: "#ffffff",
      borderRadius: "20px",
      border: "1px solid #e2e8f0",
      boxShadow:
        "0 1px 3px rgba(15,23,42,0.06), 0 10px 30px -18px rgba(15,23,42,0.18)",
      padding: "32px",
    },
    header: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "16px",
      marginBottom: "28px",
      paddingBottom: "24px",
      borderBottom: "1px solid #f1f5f9",
    },
    title: {
      fontSize: "24px",
      fontWeight: 800,
      color: "#0f172a",
      letterSpacing: "-0.01em",
      margin: 0,
    },
    subtitle: {
      fontSize: "13px",
      color: "#94a3b8",
      margin: 0,
      marginTop: "4px",
    },
    backBtn: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "10px 18px",
      borderRadius: "10px",
      backgroundColor: "#f1f5f9",
      color: "#334155",
      fontSize: "14px",
      fontWeight: 600,
      textDecoration: "none",
      flexShrink: 0,
    },

    form: { display: "flex", flexDirection: "column", gap: "22px" },
    label: {
      display: "block",
      marginBottom: "8px",
      fontSize: "14px",
      fontWeight: 600,
      color: "#334155",
    },
    input: {
      width: "100%",
      boxSizing: "border-box",
      padding: "11px 16px",
      borderRadius: "10px",
      border: "1px solid #e2e8f0",
      fontSize: "14px",
      color: "#334155",
      outline: "none",
    },
    select: {
      width: "100%",
      boxSizing: "border-box",
      padding: "11px 16px",
      borderRadius: "10px",
      border: "1px solid #e2e8f0",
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

    btnRow: { display: "flex", gap: "12px", flexWrap: "wrap" },
    submitBtn: {
      padding: "12px 28px",
      borderRadius: "10px",
      border: "none",
      backgroundColor: "#2563eb",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: 700,
      cursor: "pointer",
      boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
    },
    cancelBtn: {
      padding: "12px 28px",
      borderRadius: "10px",
      border: "1px solid #e2e8f0",
      backgroundColor: "#f8fafc",
      color: "#334155",
      fontSize: "14px",
      fontWeight: 600,
      cursor: "pointer",
    },
  };

  return (
    <div style={st.page}>
      <div style={st.card}>
        <div style={st.header}>
          <div>
            <h1 style={st.title}>Edit Inventory</h1>
            <p style={st.subtitle}>Update this inventory record.</p>
          </div>

          <Link to="/admin/inventories" style={st.backBtn}>
            <ChevronLeft size={16} />
            Back
          </Link>
        </div>

        <form onSubmit={handleUpdate} style={st.form}>
          <div>
            <label style={st.label}>Product</label>
            <select
              value={productId}
              onChange={(e) => setProductId(Number(e.target.value))}
              style={st.select}
              required
            >
              <option value="">Select a product</option>

{products.length > 0 ? (
  products.map((product) => (
    <option key={product.id} value={product.id}>
      {product.name}
    </option>
  ))
) : (
  <option disabled>No products available</option>
)}
            </select>
          </div>

          <div>
            <label style={st.label}>Current Stock</label>
            <input
              type="number"
              value={currentStock}
              onChange={(e) => setCurrentStock(e.target.value)}
              style={st.input}
              required
            />
          </div>

          <div>
            <label style={st.label}>Minimum Stock</label>
            <input
              type="number"
              value={minimumStock}
              onChange={(e) => setMinimumStock(e.target.value)}
              style={st.input}
              required
            />
          </div>

          <div>
            <label style={st.label}>Maximum Stock</label>
            <input
              type="number"
              value={maximumStock}
              onChange={(e) => setMaximumStock(e.target.value)}
              style={st.input}
            />
          </div>

          <div>
            <label style={st.label}>Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(Number(e.target.value))}
              style={st.select}
            >
              <option value={1}>Active</option>
              <option value={0}>Inactive</option>
            </select>
          </div>

          <div style={st.btnRow}>
            <button type="submit" style={st.submitBtn}>
              Update Inventory
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/inventories")}
              style={st.cancelBtn}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditInventory;