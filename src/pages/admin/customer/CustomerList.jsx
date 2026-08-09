import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Eye, Trash2, ImageOff, Search } from "lucide-react";

function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 900 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 900);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
  fetchCustomers();
}, []);

const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this customer?"
  );

  if (!confirmDelete) return;

  try {
    await axios.delete(
      `http://127.0.0.1:8003/api/users/${id}`
    );

    alert("Customer deleted successfully!");

    fetchCustomers();

  } catch (error) {
    console.log(error.response);
    console.log(error.response?.data);

    alert("Failed to update customer status!");
}
};

const handleToggleStatus = async (customer) => {
  const isActive = customer.status === "active";

  const confirmToggle = window.confirm(
    isActive
      ? "Are you sure you want to block this customer?"
      : "Activate this customer?"
  );

  if (!confirmToggle) return;

  try {
    await axios.patch(
      `http://127.0.0.1:8003/api/users/${customer.id}/status`
    );

    alert(
      isActive
        ? "Customer blocked successfully."
        : "Customer activated successfully."
    );

    fetchCustomers();

  } catch (error) {
    console.error(error);
    alert("Failed to update customer status!");
  }
};

  const fetchCustomers = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8003/api/users"
      );

      setCustomers(response.data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter((customer) => {
    const term = searchTerm.toLowerCase();
    const customerName = customer.name?.toLowerCase() || "";
    const customerEmail = customer.email?.toLowerCase() || "";
    const customerId = String(customer.id);
    return (
      customerName.includes(term) ||
      customerEmail.includes(term) ||
      customerId.includes(term)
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

    searchWrap: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      width: "100%",
      maxWidth: "340px",
    },
    searchIcon: {
      position: "absolute",
      left: "12px",
      color: "#94a3b8",
      pointerEvents: "none",
    },
    searchInput: {
      width: "100%",
      padding: "10px 12px 10px 36px",
      borderRadius: "10px",
      border: "1px solid #e2e8f0",
      fontSize: "14px",
      color: "#334155",
      backgroundColor: "#ffffff",
      outline: "none",
    },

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
    idBadge: { fontWeight: 700, color: "#2563eb", fontSize: "13px" },
    nameText: { fontWeight: 600, color: "#0f172a" },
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
          Loading Customers...
        </div>
      </div>
    );
  }

  return (
    <div style={st.page}>
      {/* Header */}
      <div style={st.header}>
        <div>
          <h1 style={st.title}>Customer List</h1>
          <p style={st.subtitle}>Manage Customers from here.</p>
        </div>
      </div>

      {/* Search */}
      <div style={st.searchWrap}>
        <Search size={16} style={st.searchIcon} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by Customer Name or Email..."
          style={st.searchInput}
        />
      </div>

      {/* Desktop table */}
      {isDesktop ? (
        <div style={st.tableCard}>
          {filteredCustomers.length === 0 ? (
            <div style={st.emptyWrap}>
              <ImageOff size={28} color="#cbd5e1" />
              <p style={st.emptyTitle}>No customers found</p>
              <p style={st.emptyText}>Add your first customer to get started.</p>
            </div>
          ) : (
            <table style={st.table}>
              <thead>
                <tr>
                  <th style={st.th}>SL</th>
                  <th style={st.th}>Customer ID</th>
                  <th style={st.th}>Customer Name</th>
                  <th style={st.th}>Email</th>
                  <th style={st.th}>Account Status</th>
                  <th style={{ ...st.th, textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer, index) => {
                  const isActive = customer.status === "active";
                  return (
                  <tr key={customer.id}>
                    <td style={st.td}>{index + 1}</td>
                    <td style={{ ...st.td, ...st.idBadge }}>
                      #{customer.id}
                    </td>
                    <td style={{ ...st.td, ...st.nameText }}>
                      {customer.name}
                    </td>
                    <td style={st.td}>{customer.email || "-"}</td>
                    <td style={st.td}>
                      <span
                        onClick={() => handleToggleStatus(customer)}
                        style={{ ...st.statusBadge(isActive), cursor: "pointer" }}
                        role="button"
                        title={isActive ? "Click to block" : "Click to activate"}
                      >
                        <span style={st.dot(isActive)} />
                        {isActive ? "Active" : "Blocked"}
                      </span>
                    </td>
                    <td style={st.td}>
                      <div style={st.actionsRow}>
                        <Link
                          to={`/admin/customers/view/${customer.id}`}
                          style={{ ...st.actionBtnBase, ...st.viewBtn }}
                          aria-label="View customer"
                          title="View"
                        >
                          <Eye size={14} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleDelete(customer.id)}
                          style={{ ...st.actionBtnBase, ...st.deleteBtn }}
                          aria-label="Delete customer"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      ) : (
        /* Mobile stacked cards */
        <div style={st.mobileList}>
          {filteredCustomers.length === 0 ? (
            <div style={{ ...st.tableCard, ...st.emptyWrap }}>
              <ImageOff size={28} color="#cbd5e1" />
              <p style={st.emptyTitle}>No customers found</p>
              <p style={st.emptyText}>Add your first customer to get started.</p>
            </div>
          ) : (
            filteredCustomers.map((customer) => {
              const isActive = customer.status === "active";
              return (
              <div key={customer.id} style={st.mobileCard}>
                <div style={st.mobileTop}>
                  <div style={st.mobileBody}>
                    <p style={st.mobileName}>{customer.name}</p>
                    <p style={st.mobileMeta}>
                      {customer.email || "-"}
                    </p>
                  </div>
                  <span
                    onClick={() => handleToggleStatus(customer)}
                    style={{ ...st.statusBadge(isActive), cursor: "pointer" }}
                    role="button"
                    title={isActive ? "Click to block" : "Click to activate"}
                  >
                    <span style={st.dot(isActive)} />
                    {isActive ? "Active" : "Blocked"}
                  </span>
                </div>

                <div style={st.mobileFooter}>
                  <div>
                    <span style={st.idBadge}>#{customer.id}</span>
                  </div>
                  <div style={st.actionsRow}>
                    <Link
                      to={`/admin/customers/view/${customer.id}`}
                      style={{ ...st.actionBtnBase, ...st.viewBtn }}
                      aria-label="View customer"
                      title="View"
                    >
                      <Eye size={14} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(customer.id)}
                      style={{ ...st.actionBtnBase, ...st.deleteBtn }}
                      aria-label="Delete customer"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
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

export default CustomerList;