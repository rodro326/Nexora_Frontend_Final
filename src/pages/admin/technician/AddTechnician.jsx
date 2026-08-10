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
} from "react-icons/fi";

export default function AddTechnician() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    specialization: "",
    address: "",
    status: "active",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =====================================================
  // HANDLE INPUT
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
  // SUBMIT FORM
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Basic frontend validation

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

      const response = await fetch(
        "http://localhost:8000/api/technicians",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      // Laravel validation error

      if (!response.ok) {
        if (response.status === 422 && result.errors) {
          const firstError =
            Object.values(result.errors)[0]?.[0];

          setError(
            firstError || "Please check the form fields."
          );
        } else {
          setError(
            result.message ||
              "Failed to create technician."
          );
        }

        return;
      }

      // Success

      setSuccess(
        result.message ||
          "Technician created successfully."
      );

      // Go back to technician list after short delay

      setTimeout(() => {
        navigate("/admin/technicians");
      }, 800);
    } catch (error) {
      console.error("Create Technician Error:", error);

      setError(
        "Unable to connect to the server. Please make sure the Laravel backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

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

            {/* Error */}

            {error && (
              <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {error}
              </div>
            )}


            {/* Success */}

            {success && (
              <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                {success}
              </div>
            )}


            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              {/* =====================================================
                  NAME
              ====================================================== */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name
                  <span className="ml-1 text-rose-500">*</span>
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


              {/* =====================================================
                  EMAIL
              ====================================================== */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                  <span className="ml-1 text-rose-500">*</span>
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


              {/* =====================================================
                  PHONE
              ====================================================== */}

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


              {/* =====================================================
                  PASSWORD
              ====================================================== */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                  <span className="ml-1 text-rose-500">*</span>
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


              {/* =====================================================
                  SPECIALIZATION
              ====================================================== */}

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


              {/* =====================================================
                  STATUS
              ====================================================== */}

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


              {/* =====================================================
                  ADDRESS
              ====================================================== */}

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