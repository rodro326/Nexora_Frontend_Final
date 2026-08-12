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
} from "react-icons/fi";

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
        "http://localhost:8000/api/technicians",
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
    <div className="min-h-screen bg-slate-50 p-6 md:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>

          <div className="mb-2">

            <NavLink
              to="/admin/technicians"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
            >
              <FiArrowLeft size={16} />

              Back to Technicians
            </NavLink>

          </div>

          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Workforce
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Add Technician
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            Create a new technician account for Molla IPS & Solar House.
          </p>

        </div>

      </div>

      {/* =====================================================
          FORM CARD
      ====================================================== */}

      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200/70 bg-white shadow-sm">

        <form onSubmit={handleSubmit}>

          {/* =====================================================
              FORM HEADER
          ====================================================== */}

          <div className="border-b border-slate-200 px-6 py-5 md:px-8">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FiUser size={20} />
              </div>

              <div>

                <h2 className="text-lg font-bold text-slate-900">
                  Technician Information
                </h2>

                <p className="mt-0.5 text-xs text-slate-500">
                  Enter the technician's account and contact information.
                </p>

              </div>

            </div>

          </div>

          {/* =====================================================
              FORM BODY
          ====================================================== */}

          <div className="px-6 py-7 md:px-8">

            {/* ERROR */}

            {error && (
              <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {error}
              </div>
            )}

            {/* SUCCESS */}

            {success && (
              <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                {success}
              </div>
            )}

            {/* =================================================
                PICTURE UPLOAD
            ================================================== */}

            <div className="mb-7">

              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Technician Picture
              </label>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                {/* PREVIEW */}

                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50">

                  {picturePreview ? (
                    <>
                      <img
                        src={picturePreview}
                        alt="Technician Preview"
                        className="h-full w-full object-cover"
                      />

                      <button
                        type="button"
                        onClick={removePicture}
                        className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-rose-600 text-white shadow-sm transition hover:bg-rose-700"
                        title="Remove Picture"
                      >
                        <FiX size={14} />
                      </button>
                    </>
                  ) : (
                    <FiUser
                      size={38}
                      className="text-slate-300"
                    />
                  )}

                </div>

                {/* UPLOAD */}

                <div>

                  <label
                    htmlFor="technician-picture"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <FiCamera size={17} />

                    Choose Picture
                  </label>

                  <input
                    id="technician-picture"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={handlePictureChange}
                    className="hidden"
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    JPG, JPEG, PNG or WEBP. Maximum size 2MB.
                  </p>

                  {picture && (
                    <p className="mt-1 text-xs font-medium text-emerald-600">
                      Selected: {picture.name}
                    </p>
                  )}

                </div>

              </div>

            </div>

            {/* =================================================
                FORM GRID
            ================================================== */}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              {/* =================================================
                  NAME
              ================================================== */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name

                  <span className="ml-1 text-rose-500">
                    *
                  </span>
                </label>

                <div className="relative">

                  <FiUser
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={17}
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter technician name"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                </div>

              </div>

              {/* =================================================
                  EMAIL
              ================================================== */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address

                  <span className="ml-1 text-rose-500">
                    *
                  </span>
                </label>

                <div className="relative">

                  <FiMail
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={17}
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="technician@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                </div>

              </div>

              {/* =================================================
                  PHONE
              ================================================== */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Phone Number
                </label>

                <div className="relative">

                  <FiPhone
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={17}
                  />

                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+880 1XXXXXXXXX"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                </div>

              </div>

              {/* =================================================
                  PASSWORD
              ================================================== */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password

                  <span className="ml-1 text-rose-500">
                    *
                  </span>
                </label>

                <div className="relative">

                  <FiLock
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={17}
                  />

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                </div>

                <p className="mt-1.5 text-xs text-slate-400">
                  This password will be used by the technician to log in.
                </p>

              </div>

              {/* =================================================
                  SPECIALIZATION
              ================================================== */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Specialization
                </label>

                <div className="relative">

                  <FiTool
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={17}
                  />

                  <input
                    type="text"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    placeholder="IPS & Solar System"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                </div>

              </div>

              {/* =================================================
                  STATUS
              ================================================== */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Account Status
                </label>

                <div className="relative">

                  <FiToggleLeft
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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

              {/* =================================================
                  ADDRESS
              ================================================== */}

              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Address
                </label>

                <div className="relative">

                  <FiMapPin
                    className="absolute left-3 top-3.5 text-slate-400"
                    size={17}
                  />

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Enter technician address"
                    className="w-full resize-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                </div>

              </div>

            </div>

          </div>

          {/* =====================================================
              FORM FOOTER
          ====================================================== */}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-end md:px-8">

            <NavLink
              to="/admin/technicians"
              className="flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </NavLink>

            <button
              type="submit"
              disabled={loading}
              className={`flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition ${
                loading
                  ? "cursor-not-allowed bg-slate-400"
                  : "bg-slate-900 hover:bg-blue-600"
              }`}
            >

              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />

                  Creating...
                </>
              ) : (
                <>
                  <FiSave size={17} />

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