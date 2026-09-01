import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";

import {
  FiArrowLeft,
  FiSave,
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiTool,
  FiMapPin,
  FiToggleLeft,
  FiCamera,
  FiX,
  FiPlus,
  FiUserPlus,
} from "react-icons/fi";

// Raw CSS for the whole page
const styles = `
  .at-page {
    min-height: 100vh;
    background: #f8fafc;
    padding: 24px;
  }
  @media (min-width: 768px) {
    .at-page { padding: 32px; }
  }

  .at-back-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 500;
    color: #64748b;
    text-decoration: none;
    transition: color 0.15s ease;
  }
  .at-back-link:hover { color: #2563eb; }

  .at-header {
    margin-bottom: 32px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  @media (min-width: 768px) {
    .at-header {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  }
  .at-back-wrap { margin-bottom: 8px; }
  .at-eyebrow {
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #2563eb;
  }
  .at-title {
    margin-top: 4px;
    font-size: 30px;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: #0f172a;
  }
  .at-subtitle {
    margin-top: 6px;
    font-size: 14px;
    color: #64748b;
  }

  /* Card */
  .at-card {
    margin: 0 auto;
    max-width: 56rem;
    border-radius: 16px;
    border: 1px solid rgba(226, 232, 240, 0.7);
    background: #ffffff;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  .at-card-header {
    border-bottom: 1px solid #e2e8f0;
    padding: 20px 24px;
  }
  @media (min-width: 768px) {
    .at-card-header { padding: 20px 32px; }
  }
  .at-card-header-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .at-card-header-icon {
    display: flex;
    height: 44px;
    width: 44px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: #eff6ff;
    color: #2563eb;
  }
  .at-card-title {
    font-size: 18px;
    font-weight: 700;
    color: #0f172a;
  }
  .at-card-subtitle {
    margin-top: 2px;
    font-size: 12px;
    color: #64748b;
  }

  .at-card-body {
    padding: 28px 24px;
  }
  @media (min-width: 768px) {
    .at-card-body { padding: 28px 32px; }
  }

  .at-alert {
    margin-bottom: 24px;
    border-radius: 12px;
    padding: 12px 16px;
    font-size: 14px;
    font-weight: 500;
  }
  .at-alert--error {
    border: 1px solid #fecdd3;
    background: #fff1f2;
    color: #be123c;
  }
  .at-alert--success {
    border: 1px solid #a7f3d0;
    background: #ecfdf5;
    color: #047857;
  }

  /* Picture */
  .at-picture-section { margin-bottom: 28px; }
  .at-picture-label {
    display: block;
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 600;
    color: #334155;
  }
  .at-picture-row {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  @media (min-width: 640px) {
    .at-picture-row {
      flex-direction: row;
      align-items: center;
    }
  }
  .at-picture-preview {
    position: relative;
    display: flex;
    height: 112px;
    width: 112px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: 16px;
    border: 2px dashed #cbd5e1;
    background: #f8fafc;
  }
  .at-picture-preview img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
  .at-picture-placeholder-wrap {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .at-picture-placeholder-badge {
    position: absolute;
    bottom: -2px;
    right: -6px;
    display: flex;
    height: 20px;
    width: 20px;
    align-items: center;
    justify-content: center;
    border-radius: 9999px;
    background: #2563eb;
    color: #ffffff;
    border: 2px solid #f8fafc;
  }
  .at-picture-remove {
    position: absolute;
    right: 6px;
    top: 6px;
    display: flex;
    height: 28px;
    width: 28px;
    align-items: center;
    justify-content: center;
    border-radius: 9999px;
    border: none;
    background: #e11d48;
    color: #ffffff;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
    cursor: pointer;
    transition: background 0.15s ease;
  }
  .at-picture-remove:hover { background: #be123c; }
  .at-upload-btn {
    display: inline-flex;
    cursor: pointer;
    align-items: center;
    gap: 8px;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 600;
    color: #2563eb;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
    transition: border-color 0.15s ease, background 0.15s ease;
  }
  .at-upload-btn:hover { border-color: #93c5fd; background: #eff6ff; }
  .at-picture-hint {
    margin-top: 8px;
    font-size: 12px;
    color: #94a3b8;
  }
  .at-picture-selected {
    margin-top: 4px;
    font-size: 12px;
    font-weight: 500;
    color: #059669;
  }
  .at-hidden-input { display: none; }

  /* Fields */
  .at-fields-grid {
    display: grid;
    gap: 24px;
    grid-template-columns: 1fr;
  }
  @media (min-width: 768px) {
    .at-fields-grid { grid-template-columns: repeat(2, 1fr); }
  }
  .at-field-block--span2 { grid-column: 1 / -1; }
  .at-field-label {
    display: block;
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 600;
    color: #334155;
  }
  .at-required { margin-left: 4px; color: #f43f5e; }
  .at-field-row {
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }
  .at-field-icon {
    display: flex;
    height: 44px;
    width: 44px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
  }
  .at-field-icon--blue { background: #eff6ff; color: #2563eb; }
  .at-field-icon--green { background: #ecfdf5; color: #059669; }
  .at-field-icon--purple { background: #faf5ff; color: #9333ea; }
  .at-field-icon--amber { background: #fffbeb; color: #d97706; }
  .at-input,
  .at-textarea {
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    padding: 12px 16px;
    font-size: 14px;
    color: #334155;
    outline: none;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
    font-family: inherit;
  }
  .at-input::placeholder,
  .at-textarea::placeholder { color: #94a3b8; }
  .at-input:focus,
  .at-textarea:focus,
  .at-select:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
  }
  .at-select {
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    appearance: none;
    -webkit-appearance: none;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    padding: 12px 40px 12px 16px;
    font-size: 14px;
    color: #334155;
    outline: none;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }
  .at-select-wrap { position: relative; flex: 1 1 auto; min-width: 0; }
  .at-select-chevron {
    pointer-events: none;
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: #94a3b8;
  }
  .at-textarea { resize: none; }
  .at-field-hint {
    margin-top: 6px;
    margin-left: 56px;
    font-size: 12px;
    color: #94a3b8;
  }

  /* Footer */
  .at-footer {
    display: flex;
    flex-direction: column-reverse;
    gap: 12px;
    border-top: 1px solid #e2e8f0;
    padding: 20px 24px;
  }
  @media (min-width: 640px) {
    .at-footer {
      flex-direction: row;
      align-items: center;
      justify-content: flex-end;
    }
  }
  @media (min-width: 768px) {
    .at-footer { padding: 20px 32px; }
  }
  .at-btn-cancel {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 600;
    color: #475569;
    text-decoration: none;
    transition: background 0.15s ease;
  }
  .at-btn-cancel:hover { background: #f8fafc; }
  .at-btn-submit {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border-radius: 12px;
    border: none;
    background: #2563eb;
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 600;
    color: #ffffff;
    cursor: pointer;
    transition: background 0.15s ease;
  }
  .at-btn-submit:hover { background: #1d4ed8; }
  .at-btn-submit--loading {
    background: #94a3b8;
    cursor: not-allowed;
  }
  .at-btn-submit--loading:hover { background: #94a3b8; }
  .at-btn-spinner {
    height: 16px;
    width: 16px;
    border-radius: 9999px;
    border: 2px solid rgba(255, 255, 255, 0.6);
    border-top-color: transparent;
    animation: at-spin 0.7s linear infinite;
  }
  @keyframes at-spin {
    to { transform: rotate(360deg); }
  }
`;

export default function AddTechnician() {
  const navigate = useNavigate();

  // =====================================================
  // FORM DATA
  // =====================================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    specialization: "",
    address: "",
    status: "active",
  });

  // =====================================================
  // PICTURE
  // =====================================================

  const [picture, setPicture] = useState(null);
  const [picturePreview, setPicturePreview] = useState("");

  // =====================================================
  // STATES
  // =====================================================

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =====================================================
  // HANDLE TEXT INPUT
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    // Remove old error when user starts typing
    if (error) {
      setError("");
    }
  };

  // =====================================================
  // HANDLE PICTURE
  // =====================================================

  const handlePictureChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    // Check file type
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(
        "Please select a JPG, JPEG, PNG, or WEBP image."
      );

      e.target.value = "";
      return;
    }

    // Maximum 2MB
    if (file.size > 2 * 1024 * 1024) {
      setError("Picture size must be less than 2MB.");

      e.target.value = "";
      return;
    }

    // Clear old error
    setError("");

    // Store file
    setPicture(file);

    // Create preview
    const previewUrl = URL.createObjectURL(file);

    setPicturePreview(previewUrl);
  };

  // =====================================================
  // REMOVE PICTURE
  // =====================================================

  const removePicture = () => {
    setPicture(null);
    setPicturePreview("");

    const fileInput = document.getElementById(
      "technician-picture"
    );

    if (fileInput) {
      fileInput.value = "";
    }
  };

  // =====================================================
  // SUBMIT FORM
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // ===================================================
    // BASIC VALIDATION
    // ===================================================

    if (!formData.name.trim()) {
      setError("Please enter technician name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter technician email.");
      return;
    }

    if (!formData.password) {
      setError("Please enter a password.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      // =================================================
      // FORM DATA
      // =================================================

      const data = new FormData();

      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("password", formData.password);
      data.append(
        "specialization",
        formData.specialization
      );
      data.append("address", formData.address);
      data.append("status", formData.status);

      // Add picture only if selected
      if (picture) {
        data.append("picture", picture);
      }

      // =================================================
      // API REQUEST
      // =================================================

      const response = await fetch(
        "http://127.0.0.1:8003/api/technicians",
        {
          method: "POST",

          headers: {
            Accept: "application/json",
          },

          body: data,
        }
      );

      const result = await response.json();

      // =================================================
      // LARAVEL VALIDATION ERROR
      // =================================================

      if (!response.ok) {
        if (response.status === 422 && result.errors) {
          const firstError =
            Object.values(result.errors)[0]?.[0];

          setError(
            firstError ||
              "Please check the form fields."
          );
        } else {
          setError(
            result.message ||
              "Failed to create technician."
          );
        }

        return;
      }

      // =================================================
      // SUCCESS
      // =================================================

      setSuccess(
        result.message ||
          "Technician created successfully."
      );

      // Go back to technician list
      setTimeout(() => {
        navigate("/admin/technicians");
      }, 800);

    } catch (error) {
      console.error(
        "Create Technician Error:",
        error
      );

      setError(
        "Unable to connect to the server. Please make sure the Laravel backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="at-page">
      <style>{styles}</style>

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="at-header">

        <div>

          <div className="at-back-wrap">

            <NavLink
              to="/admin/technicians"
              className="at-back-link"
            >
              <FiArrowLeft size={16} />

              Back to Technicians
            </NavLink>

          </div>

          <p className="at-eyebrow">
            Workforce
          </p>

          <h1 className="at-title">
            Add Technician
          </h1>

          <p className="at-subtitle">
            Create a new technician account for Molla IPS & Solar House.
          </p>

        </div>

      </div>

      {/* =====================================================
          FORM CARD
      ====================================================== */}

      <div className="at-card">

        <form onSubmit={handleSubmit}>

          {/* =====================================================
              FORM HEADER
          ====================================================== */}

          <div className="at-card-header">

            <div className="at-card-header-row">

              <div className="at-card-header-icon">
                <FiUser size={20} />
              </div>

              <div>

                <h2 className="at-card-title">
                  Technician Information
                </h2>

                <p className="at-card-subtitle">
                  Enter the technician's account and contact information.
                </p>

              </div>

            </div>

          </div>

          {/* =====================================================
              FORM BODY
          ====================================================== */}

          <div className="at-card-body">

            {/* ERROR */}

            {error && (
              <div className="at-alert at-alert--error">
                {error}
              </div>
            )}

            {/* SUCCESS */}

            {success && (
              <div className="at-alert at-alert--success">
                {success}
              </div>
            )}

            {/* =================================================
                PICTURE UPLOAD
            ================================================== */}

            <div className="at-picture-section">

              <label className="at-picture-label">
                Technician Picture
              </label>

              <div className="at-picture-row">

                {/* PREVIEW */}

                <div className="at-picture-preview">

                  {picturePreview ? (
                    <>
                      <img
                        src={picturePreview}
                        alt="Technician Preview"
                      />

                      <button
                        type="button"
                        onClick={removePicture}
                        className="at-picture-remove"
                        title="Remove Picture"
                      >
                        <FiX size={14} />
                      </button>
                    </>
                  ) : (
                    <div className="at-picture-placeholder-wrap">
                      <FiUser
                        size={38}
                        color="#cbd5e1"
                      />

                      <span className="at-picture-placeholder-badge">
                        <FiPlus size={12} />
                      </span>
                    </div>
                  )}

                </div>

                {/* UPLOAD */}

                <div>

                  <label
                    htmlFor="technician-picture"
                    className="at-upload-btn"
                  >
                    <FiCamera size={17} />

                    Choose Picture
                  </label>

                  <input
                    id="technician-picture"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={handlePictureChange}
                    className="at-hidden-input"
                  />

                  <p className="at-picture-hint">
                    JPG, JPEG, PNG or WEBP. Maximum size 2MB.
                  </p>

                  {picture && (
                    <p className="at-picture-selected">
                      Selected: {picture.name}
                    </p>
                  )}

                </div>

              </div>

            </div>

            {/* =================================================
                FORM GRID
            ================================================== */}

            <div className="at-fields-grid">

              {/* =================================================
                  NAME
              ================================================== */}

              <div>

                <label className="at-field-label">
                  Full Name

                  <span className="at-required">
                    *
                  </span>
                </label>

                <div className="at-field-row">

                  <div className="at-field-icon at-field-icon--blue">
                    <FiUser size={18} />
                  </div>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter technician name"
                    className="at-input"
                  />

                </div>

              </div>

              {/* =================================================
                  EMAIL
              ================================================== */}

              <div>

                <label className="at-field-label">
                  Email Address

                  <span className="at-required">
                    *
                  </span>
                </label>

                <div className="at-field-row">

                  <div className="at-field-icon at-field-icon--blue">
                    <FiMail size={18} />
                  </div>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="technician@example.com"
                    className="at-input"
                  />

                </div>

              </div>

              {/* =================================================
                  PHONE
              ================================================== */}

              <div>

                <label className="at-field-label">
                  Phone Number
                </label>

                <div className="at-field-row">

                  <div className="at-field-icon at-field-icon--green">
                    <FiPhone size={18} />
                  </div>

                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+880 1XXXXXXXXX"
                    className="at-input"
                  />

                </div>

              </div>

              {/* =================================================
                  PASSWORD
              ================================================== */}

              <div>

                <label className="at-field-label">
                  Password

                  <span className="at-required">
                    *
                  </span>
                </label>

                <div className="at-field-row">

                  <div className="at-field-icon at-field-icon--purple">
                    <FiLock size={18} />
                  </div>

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
                    className="at-input"
                  />

                </div>

                <p className="at-field-hint">
                  This password will be used by the technician to log in.
                </p>

              </div>

              {/* =================================================
                  SPECIALIZATION
              ================================================== */}

              <div>

                <label className="at-field-label">
                  Specialization
                </label>

                <div className="at-field-row">

                  <div className="at-field-icon at-field-icon--purple">
                    <FiTool size={18} />
                  </div>

                  <input
                    type="text"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    placeholder="e.g. IPS & Solar System"
                    className="at-input"
                  />

                </div>

              </div>

              {/* =================================================
                  STATUS
              ================================================== */}

              <div>

                <label className="at-field-label">
                  Account Status
                </label>

                <div className="at-field-row">

                  <div className="at-field-icon at-field-icon--green">
                    <FiToggleLeft size={18} />
                  </div>

                  <div className="at-select-wrap">

                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="at-select"
                    >
                      <option value="active">
                        Active
                      </option>

                      <option value="inactive">
                        Inactive
                      </option>
                    </select>

                  </div>

                </div>

              </div>

              {/* =================================================
                  ADDRESS
              ================================================== */}

              <div className="at-field-block--span2">

                <label className="at-field-label">
                  Address
                </label>

                <div className="at-field-row">

                  <div className="at-field-icon at-field-icon--amber">
                    <FiMapPin size={18} />
                  </div>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Enter technician address"
                    className="at-textarea"
                  />

                </div>

              </div>

            </div>

          </div>

          {/* =====================================================
              FORM FOOTER
          ====================================================== */}

          <div className="at-footer">

            <NavLink
              to="/admin/technicians"
              className="at-btn-cancel"
            >
              <FiX size={16} />
              Cancel
            </NavLink>

            <button
              type="submit"
              disabled={loading}
              className={`at-btn-submit ${
                loading ? "at-btn-submit--loading" : ""
              }`}
            >

              {loading ? (
                <>
                  <span className="at-btn-spinner" />

                  Creating...
                </>
              ) : (
                <>
                  <FiUserPlus size={17} />

                  Create Technician
                </>
              )}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}