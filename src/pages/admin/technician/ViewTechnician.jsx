import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";

import {
  FiArrowLeft,
  FiEdit,
  FiUser,
  FiMail,
  FiPhone,
  FiTool,
  FiMapPin,
  FiCalendar,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";

export default function ViewTechnician() {
  const { id } = useParams();

  const [technician, setTechnician] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // GET SINGLE TECHNICIAN
  // =====================================================

  useEffect(() => {
    fetch(`http://localhost:8000/api/technicians/${id}`, {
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
        setTechnician(result.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("View Technician Error:", error);

        setError("Unable to load technician information.");
        setLoading(false);
      });
  }, [id]);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
        <div className="mb-6">
          <NavLink
            to="/admin/technicians"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            <FiArrowLeft size={16} />
            Back to Technicians
          </NavLink>
        </div>

        <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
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

  if (error || !technician) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
        <NavLink
          to="/admin/technicians"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          <FiArrowLeft size={16} />
          Back to Technicians
        </NavLink>

        <div className="mt-6 rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
            <FiXCircle size={22} />
          </div>

          <h2 className="text-lg font-bold text-slate-900">
            Technician Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error || "The requested technician could not be found."}
          </p>

          <NavLink
            to="/admin/technicians"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            <FiArrowLeft size={15} />
            Back to Technicians
          </NavLink>
        </div>
      </div>
    );
  }

  // =====================================================
  // STATUS
  // =====================================================

  const isActive = technician.status === "active";

  // =====================================================
  // PICTURE URL
  // =====================================================

  const pictureUrl = technician.picture
    ? technician.picture.startsWith("http://") ||
      technician.picture.startsWith("https://")
      ? technician.picture
      : `http://localhost:8000/storage/${technician.picture}`
    : null;

  // =====================================================
  // CREATED DATE
  // =====================================================

  const createdDate = technician.created_at
    ? new Date(technician.created_at).toLocaleDateString("en-GB")
    : "Not available";

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* =====================================================
          PAGE HEADER
      ====================================================== */}

      <div className="mb-6">

        <NavLink
          to="/admin/technicians"
          className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          <FiArrowLeft size={16} />
          Back to Technicians
        </NavLink>

        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
          Workforce
        </p>

        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Technician Details
        </h1>

        <p className="mt-1.5 text-sm leading-6 text-slate-500">
          View technician account and professional information.
        </p>

      </div>

      {/* =====================================================
          PROFILE CARD
      ====================================================== */}

      <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Clean Small Header */}

        <div className="h-6 border-b border-slate-100 bg-slate-50" />

        {/* PROFILE CONTENT */}

        <div className="px-5 py-6 sm:px-7 sm:py-7">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            {/* LEFT SIDE */}

            <div className="flex min-w-0 items-center gap-4 sm:gap-5">

              {/* PROFILE PICTURE */}

              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm sm:h-24 sm:w-24">

                {pictureUrl ? (
                  <img
                    src={pictureUrl}
                    alt={technician.name || "Technician"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-blue-600 text-2xl font-bold text-white sm:text-3xl">
                    {technician.name
                      ? technician.name.charAt(0).toUpperCase()
                      : "T"}
                  </div>
                )}

              </div>

              {/* NAME */}

              <div className="min-w-0">

                <h2 className="truncate text-xl font-bold text-slate-900 sm:text-2xl">
                  {technician.name}
                </h2>

                <p className="mt-1 text-sm font-medium text-slate-500">
                  TECH-
                  {String(technician.id).padStart(3, "0")}
                </p>

                {technician.specialization && (
                  <p className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                    <FiTool size={12} />

                    <span className="truncate">
                      {technician.specialization}
                    </span>
                  </p>
                )}

              </div>

            </div>

            {/* STATUS */}

            <div className="shrink-0">

              <span
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-rose-50 text-rose-700"
                }`}
              >

                <span
                  className={`h-2 w-2 rounded-full ${
                    isActive
                      ? "bg-emerald-500"
                      : "bg-rose-500"
                  }`}
                />

                {isActive ? "Active" : "Inactive"}

              </span>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          INFORMATION GRID
      ====================================================== */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* =====================================================
            CONTACT INFORMATION
        ====================================================== */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* CARD HEADER */}

          <div className="border-b border-slate-200 px-5 py-4 sm:px-6">

            <h3 className="text-base font-bold text-slate-900">
              Contact Information
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Technician contact details.
            </p>

          </div>

          {/* CARD BODY */}

          <div className="divide-y divide-slate-100">

            {/* EMAIL */}

            <div className="flex items-start gap-4 px-5 py-4 sm:px-6">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FiMail size={17} />
              </div>

              <div className="min-w-0">

                <p className="text-xs font-medium text-slate-500">
                  Email Address
                </p>

                <p className="mt-1 break-all text-sm font-semibold text-slate-900">
                  {technician.email}
                </p>

              </div>

            </div>

            {/* PHONE */}

            <div className="flex items-start gap-4 px-5 py-4 sm:px-6">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FiPhone size={17} />
              </div>

              <div className="min-w-0">

                <p className="text-xs font-medium text-slate-500">
                  Phone Number
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {technician.phone || "Not provided"}
                </p>

              </div>

            </div>

            {/* ADDRESS */}

            <div className="flex items-start gap-4 px-5 py-4 sm:px-6">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <FiMapPin size={17} />
              </div>

              <div className="min-w-0">

                <p className="text-xs font-medium text-slate-500">
                  Address
                </p>

                <p className="mt-1 text-sm font-semibold leading-6 text-slate-900">
                  {technician.address || "Not provided"}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* =====================================================
            PROFESSIONAL INFORMATION
        ====================================================== */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* CARD HEADER */}

          <div className="border-b border-slate-200 px-5 py-4 sm:px-6">

            <h3 className="text-base font-bold text-slate-900">
              Professional Information
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Technician work-related information.
            </p>

          </div>

          {/* CARD BODY */}

          <div className="divide-y divide-slate-100">

            {/* SPECIALIZATION */}

            <div className="flex items-start gap-4 px-5 py-4 sm:px-6">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <FiTool size={17} />
              </div>

              <div className="min-w-0">

                <p className="text-xs font-medium text-slate-500">
                  Specialization
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {technician.specialization || "Not provided"}
                </p>

              </div>

            </div>

            {/* ACCOUNT STATUS */}

            <div className="flex items-start gap-4 px-5 py-4 sm:px-6">

              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  isActive
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-rose-50 text-rose-600"
                }`}
              >
                {isActive ? (
                  <FiCheckCircle size={17} />
                ) : (
                  <FiXCircle size={17} />
                )}
              </div>

              <div className="min-w-0">

                <p className="text-xs font-medium text-slate-500">
                  Account Status
                </p>

                <p
                  className={`mt-1 text-sm font-semibold ${
                    isActive
                      ? "text-emerald-600"
                      : "text-rose-600"
                  }`}
                >
                  {isActive ? "Active" : "Inactive"}
                </p>

              </div>

            </div>

            {/* CREATED DATE */}

            <div className="flex items-start gap-4 px-5 py-4 sm:px-6">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                <FiCalendar size={17} />
              </div>

              <div className="min-w-0">

                <p className="text-xs font-medium text-slate-500">
                  Created At
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {createdDate}
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          BOTTOM ACTIONS
      ====================================================== */}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

        <NavLink
          to="/admin/technicians"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
        >
          <FiArrowLeft size={15} />
          Back to List
        </NavLink>

        <NavLink
          to={`/admin/technicians/edit/${technician.id}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          <FiEdit size={15} />
          Edit Technician
        </NavLink>

      </div>

    </div>
  );
}