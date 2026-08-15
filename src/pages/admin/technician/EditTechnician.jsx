import { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";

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

export default function EditTechnician() {
  const { id } = useParams();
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

  const [technician, setTechnician] = useState(null);

  const [selectedPicture, setSelectedPicture] = useState(null);
  const [picturePreview, setPicturePreview] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =====================================================
  // GET TECHNICIAN
  // =====================================================

  useEffect(() => {
    fetch(`http://127.0.0.1:8003/api/technicians/${id}`, {
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Technician not found.");
        }

        return response.json();
      })
      .then((result) => {
        const technicianData = result.data;

        setTechnician(technicianData);

        setFormData({
          name: technicianData.name || "",
          email: technicianData.email || "",
          phone: technicianData.phone || "",
          password: "",
          specialization: technicianData.specialization || "",
          address: technicianData.address || "",
          status: technicianData.status || "active",
        });

        // Existing picture
        if (technicianData.picture) {
          const existingPicture =
            technicianData.picture.startsWith("http://") ||
            technicianData.picture.startsWith("https://")
              ? technicianData.picture
              : `http://127.0.0.1:8003/storage/${technicianData.picture}`;

          setPicturePreview(existingPicture);
        }

        setLoading(false);
      })
      .catch((error) => {
        console.error("Get Technician Error:", error);

        setError("Unable to load technician information.");
        setLoading(false);
      });
  }, [id]);

  // =====================================================
  // HANDLE INPUT
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (error) {
      setError("");
    }

    if (success) {
      setSuccess("");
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

    // Check image type
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    // Check image size - 2MB
    if (file.size > 2 * 1024 * 1024) {
      setError("Image size must be less than 2MB.");
      return;
    }

    setError("");
    setSuccess("");

    setSelectedPicture(file);

    const previewUrl = URL.createObjectURL(file);

    setPicturePreview(previewUrl);
  };

  // =====================================================
  // REMOVE SELECTED PICTURE
  // =====================================================

  const handleRemovePicture = () => {
    setSelectedPicture(null);

    if (technician?.picture) {
      const existingPicture =
        technician.picture.startsWith("http://") ||
        technician.picture.startsWith("https://")
          ? technician.picture
          : `http://127.0.0.1:8003/storage/${technician.picture}`;

      setPicturePreview(existingPicture);
    } else {
      setPicturePreview(null);
    }
  };

  // =====================================================
  // UPDATE TECHNICIAN
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Validation
    if (!formData.name.trim()) {
      setError("Please enter technician name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter technician email.");
      return;
    }

    if (
      formData.password &&
      formData.password.length < 6
    ) {
      setError("New password must be at least 6 characters.");
      return;
    }

    try {
      setSaving(true);

      // =================================================
      // FORM DATA
      // =================================================

      const data = new FormData();

      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append(
        "specialization",
        formData.specialization
      );
      data.append("address", formData.address);
      data.append("status", formData.status);

      // Only send password if entered
      if (formData.password.trim() !== "") {
        data.append("password", formData.password);
      }

      // Picture only if a new picture is selected
      if (selectedPicture) {
        data.append("picture", selectedPicture);
      }

      // Laravel method spoofing
      data.append("_method", "PUT");

      // =================================================
      // API REQUEST
      // =================================================

      const response = await fetch(
        `http://127.0.0.1:8003/api/technicians/${id}`,
        {
          method: "POST",

          headers: {
            Accept: "application/json",
          },

          body: data,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 422 && result.errors) {
          const firstError =
            Object.values(result.errors)[0]?.[0];

          throw new Error(
            firstError || "Please check your input."
          );
        }

        throw new Error(
          result.message || "Failed to update technician."
        );
      }

      // =================================================
      // SUCCESS
      // =================================================

      setSuccess(
        "Technician updated successfully."
      );

      setTechnician(result.data);

      // Update picture preview if backend returns new picture
      if (result.data?.picture) {
        const updatedPicture =
          result.data.picture.startsWith("http://") ||
          result.data.picture.startsWith("https://")
            ? result.data.picture
            : `http://127.0.0.1:8003/storage/${result.data.picture}`;

        setPicturePreview(updatedPicture);
      }

      setSelectedPicture(null);

      // Clear password
      setFormData((current) => ({
        ...current,
        password: "",
      }));

      // Go to View page after short delay
      setTimeout(() => {
        navigate(`/admin/technicians/view/${id}`);
      }, 800);
    } catch (error) {
      console.error("Update Technician Error:", error);

      setError(
        error.message ||
          "Unable to update technician."
      );
    } finally {
      setSaving(false);
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

        <NavLink
          to={`/admin/technicians/view/${id}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          <FiArrowLeft size={16} />
          Back to Technician Details
        </NavLink>

        <div className="mt-6 flex min-h-[350px] items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="text-center">

            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

            <p className="text-sm font-medium text-slate-600">
              Loading technician...
            </p>

          </div>

        </div>

      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (!technician && error) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

        <NavLink
          to="/admin/technicians"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          <FiArrowLeft size={16} />
          Back to Technicians
        </NavLink>

        <div className="mt-6 rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">

          <h2 className="text-lg font-bold text-slate-900">
            Unable to Load Technician
          </h2>

          <p className="mt-2 text-sm text-rose-600">
            {error}
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-6">

        <NavLink
          to={`/admin/technicians/view/${id}`}
          className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          <FiArrowLeft size={16} />
          Back to Technician Details
        </NavLink>

        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
          Workforce
        </p>

        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Edit Technician
        </h1>

        <p className="mt-1.5 text-sm leading-6 text-slate-500">
          Update technician account and professional information.
        </p>

      </div>

      {/* =====================================================
          FORM CARD
      ====================================================== */}

      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <form onSubmit={handleSubmit}>

          {/* =================================================
              FORM HEADER
          ================================================== */}

          <div className="border-b border-slate-200 bg-slate-50 px-5 py-5 sm:px-7">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FiUser size={20} />
              </div>

              <div>

                <h2 className="text-lg font-bold text-slate-900">
                  Technician Information
                </h2>

                <p className="mt-0.5 text-xs text-slate-500">
                  Update the technician's information below.
                </p>

              </div>

            </div>

          </div>

          {/* =================================================
              FORM BODY
          ================================================== */}

          <div className="px-5 py-6 sm:px-7 sm:py-7">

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
                PICTURE SECTION
            ================================================== */}

            <div className="mb-7 rounded-2xl border border-slate-200 bg-slate-50 p-5">

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                {/* IMAGE */}

                <div className="relative h-24 w-24 shrink-0">

                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    {picturePreview ? (
                      <img
                        src={picturePreview}
                        alt={formData.name || "Technician"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-blue-600 text-3xl font-bold text-white">
                        {formData.name
                          ? formData.name
                              .charAt(0)
                              .toUpperCase()
                          : "T"}
                      </div>
                    )}

                  </div>

                  {selectedPicture && (
                    <button
                      type="button"
                      onClick={handleRemovePicture}
                      className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-rose-500 text-white shadow-sm transition hover:bg-rose-600"
                      title="Remove new picture"
                    >
                      <FiX size={14} />
                    </button>
                  )}

                </div>

                {/* UPLOAD */}

                <div className="min-w-0">

                  <h3 className="text-sm font-bold text-slate-900">
                    Technician Picture
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Upload a new profile picture if you want to
                    change the current one.
                  </p>

                  <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600">

                    <FiCamera size={16} />

                    {selectedPicture
                      ? "Change Picture"
                      : "Choose Picture"}

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePictureChange}
                      className="hidden"
                    />

                  </label>

                  <p className="mt-2 text-[11px] text-slate-400">
                    JPG, JPEG, PNG • Maximum 2MB
                  </p>

                </div>

              </div>

            </div>

            {/* =================================================
                FORM FIELDS
            ================================================== */}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* NAME */}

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

              {/* EMAIL */}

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

              {/* PHONE */}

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

              {/* PASSWORD */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  New Password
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
                    placeholder="Leave blank to keep current password"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                </div>

                <p className="mt-1.5 text-xs text-slate-400">
                  Only enter a password if you want to change it.
                </p>

              </div>

              {/* SPECIALIZATION */}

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

              {/* STATUS */}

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

              {/* ADDRESS */}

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

          {/* =================================================
              FOOTER
          ================================================== */}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-end sm:px-7">

            <NavLink
              to={`/admin/technicians/view/${id}`}
              className="flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </NavLink>

            <button
              type="submit"
              disabled={saving}
              className={`flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition ${
                saving
                  ? "cursor-not-allowed bg-slate-400"
                  : "bg-slate-900 hover:bg-blue-600"
              }`}
            >

              {saving ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Saving...
                </>
              ) : (
                <>
                  <FiSave size={17} />
                  Save Changes
                </>
              )}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}