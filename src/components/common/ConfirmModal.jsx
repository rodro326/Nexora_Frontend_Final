function ConfirmModal({ open, onClose, onConfirm }) {
  if (!open) {
    return null;
  }

  return (
    <div className="cm-overlay" onClick={onClose}>
      <Styles />

      <div className="cm-modal" onClick={(e) => e.stopPropagation()}>
        {/* ==============================
            CLOSE BUTTON
        =============================== */}

        <button type="button" onClick={onClose} className="cm-closebtn" aria-label="Close">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 6L18 18M6 18L18 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* ==============================
            MODAL CONTENT
        =============================== */}

        <div className="cm-content">
          {/* Logout Icon */}
          <div className="cm-iconrow">
            <div className="cm-iconglow">
              <div className="cm-iconglow__inner">
                <div className="cm-iconbadge">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 8V12" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
                    <path
                      d="M12 16H12.01"
                      stroke="#dc2626"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="12" cy="12" r="9" stroke="#dc2626" strokeWidth="2" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Title */}
          <h2 className="cm-title">Confirm Logout</h2>

          {/* Message */}
          <p className="cm-message">
            Are you sure you want to logout from your account?
          </p>

          {/* Buttons */}
          <div className="cm-actions">
            {/* Cancel Button */}
            <button type="button" onClick={onClose} className="cm-btn cm-btn--cancel">
              Cancel
            </button>

            {/* Logout Button */}
            <button type="button" onClick={onConfirm} className="cm-btn cm-btn--logout">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14 7V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 12h10m0 0-3.5-3.5M20 12l-3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;

// =====================================================
// RAW CSS
// =====================================================

function Styles() {
  return (
    <style>{`
      * { box-sizing: border-box; }

      .cm-overlay {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background-color: rgba(15, 23, 42, 0.65);
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      }

      .cm-modal {
        position: relative;
        width: 100%;
        max-width: 460px;
        overflow: hidden;
        border-radius: 28px;
        background: #fff;
        box-shadow: 0 25px 50px -12px rgba(0,0,0,0.35);
      }

      .cm-closebtn {
        position: absolute;
        top: 18px;
        right: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 40px; height: 40px;
        border-radius: 999px;
        border: none;
        background: #f1f5f9;
        color: #475569;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .cm-closebtn:hover { background: #e2e8f0; color: #0f172a; }

      .cm-content {
        padding: 40px 32px 32px;
        text-align: center;
      }
      @media (min-width: 640px) { .cm-content { padding: 44px 40px 36px; } }

      .cm-iconrow { display: flex; justify-content: center; margin-bottom: 20px; }
      .cm-iconglow {
        width: 100px; height: 100px;
        border-radius: 999px;
        background: rgba(254, 226, 226, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .cm-iconglow__inner {
        width: 76px; height: 76px;
        border-radius: 999px;
        background: rgba(254, 202, 202, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .cm-iconbadge {
        width: 56px; height: 56px;
        border-radius: 999px;
        background: #fef2f2;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .cm-title {
        margin: 0;
        font-size: 28px;
        font-weight: 800;
        letter-spacing: -0.01em;
        color: #0f172a;
      }
      @media (min-width: 640px) { .cm-title { font-size: 32px; } }

      .cm-message {
        margin: 12px auto 0;
        max-width: 340px;
        font-size: 15px;
        line-height: 1.6;
        color: #64748b;
      }
      @media (min-width: 640px) { .cm-message { font-size: 16px; } }

      .cm-actions {
        margin-top: 28px;
        display: flex;
        flex-direction: column-reverse;
        gap: 12px;
      }
      @media (min-width: 640px) {
        .cm-actions { flex-direction: row; justify-content: center; }
      }

      .cm-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        border-radius: 999px;
        padding: 14px 28px;
        font-size: 15px;
        font-weight: 700;
        transition: all 0.2s ease;
      }
      @media (min-width: 640px) { .cm-btn { min-width: 150px; width: auto; } }
      .cm-btn { width: 100%; }

      .cm-btn--cancel {
        border: 1px solid #e2e8f0;
        background: #fff;
        color: #334155;
      }
      .cm-btn--cancel:hover {
        background: #f8fafc;
        border-color: #cbd5e1;
      }

      .cm-btn--logout {
        border: none;
        background: linear-gradient(to bottom, #ef4444, #dc2626);
        color: #fff;
        box-shadow: 0 10px 20px rgba(220,38,38,0.28);
      }
      .cm-btn--logout:hover {
        background: linear-gradient(to bottom, #dc2626, #b91c1c);
        box-shadow: 0 12px 24px rgba(220,38,38,0.35);
      }
      .cm-btn--logout:active { transform: scale(0.98); }
    `}</style>
  );
}