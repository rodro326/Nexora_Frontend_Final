function ConfirmModal({ open, onClose, onConfirm }) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
      style={{
        backgroundColor: "rgba(15, 23, 42, 0.65)",
        backdropFilter: "blur(5px)",
        WebkitBackdropFilter: "blur(5px)",
      }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ==============================
            MODAL CONTENT
        =============================== */}

        <div className="px-6 py-7 sm:px-8 sm:py-8">

          {/* Logout Icon */}

          <div className="flex justify-center">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full"
              style={{
                backgroundColor: "#fef2f2",
              }}
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 8V12"
                  stroke="#dc2626"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <path
                  d="M12 16H12.01"
                  stroke="#dc2626"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="#dc2626"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          {/* Title */}

          <h2
            className="mt-5 text-center text-2xl font-bold sm:text-3xl"
            style={{
              color: "#0f172a",
            }}
          >
            Confirm Logout
          </h2>

          {/* Message */}

          <p
            className="mx-auto mt-3 max-w-sm text-center text-sm leading-6 sm:text-base"
            style={{
              color: "#64748b",
            }}
          >
            Are you sure you want to logout from your account?
          </p>

          {/* Buttons */}

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">

            {/* Cancel Button */}

            <button
              type="button"
              onClick={onClose}
              className="w-full cursor-pointer rounded-xl border px-5 py-3 text-sm font-semibold transition duration-200 sm:w-auto sm:min-w-[120px]"
              style={{
                borderColor: "#e2e8f0",
                backgroundColor: "#ffffff",
                color: "#475569",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#f8fafc";
                e.currentTarget.style.borderColor = "#cbd5e1";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#ffffff";
                e.currentTarget.style.borderColor = "#e2e8f0";
              }}
            >
              Cancel
            </button>

            {/* Logout Button */}

            <button
              type="button"
              onClick={onConfirm}
              className="w-full cursor-pointer rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-md transition duration-200 active:scale-[0.98] sm:w-auto sm:min-w-[120px]"
              style={{
                backgroundColor: "#dc2626",
                boxShadow: "0 6px 16px rgba(220, 38, 38, 0.20)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#b91c1c";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(220, 38, 38, 0.28)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#dc2626";
                e.currentTarget.style.boxShadow =
                  "0 6px 16px rgba(220, 38, 38, 0.20)";
              }}
            >
              Logout
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;