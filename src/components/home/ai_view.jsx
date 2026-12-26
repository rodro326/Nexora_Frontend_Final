import React, { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Send,
  Home,
  Building2,
  Store,
  Factory,
  Lightbulb,
  Fan,
  Tv,
  Refrigerator,
  Monitor,
  Wind,
  WashingMachine,
  Droplets,
  Wifi,
  Clock3,
  Sun,
  BatteryCharging,
  Zap,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

/* =========================================================
   API CONFIG
========================================================= */

// If your Laravel backend runs on another URL/port,
// change this value.
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8003/api";

/* =========================================================
   PLACE TYPES
========================================================= */

const placeTypes = [
  {
    id: "house",
    label: "House",
    icon: Home,
  },
  {
    id: "office",
    label: "Office",
    icon: Building2,
  },
  {
    id: "market",
    label: "Market / Shop",
    icon: Store,
  },
  {
    id: "factory",
    label: "Factory",
    icon: Factory,
  },
];

/* =========================================================
   APPLIANCES
========================================================= */

const appliances = [
  {
    id: "fan",
    label: "Fan",
    icon: Fan,
    watt: 75,
  },
  {
    id: "light",
    label: "Light",
    icon: Lightbulb,
    watt: 15,
  },
  {
    id: "tv",
    label: "TV",
    icon: Tv,
    watt: 120,
  },
  {
    id: "fridge",
    label: "Refrigerator",
    icon: Refrigerator,
    watt: 180,
  },
  {
    id: "computer",
    label: "Computer",
    icon: Monitor,
    watt: 200,
  },
  {
    id: "ac",
    label: "Air Conditioner",
    icon: Wind,
    watt: 1200,
  },
  {
    id: "washing",
    label: "Washing Machine",
    icon: WashingMachine,
    watt: 500,
  },
  {
    id: "pump",
    label: "Water Pump",
    icon: Droplets,
    watt: 750,
  },
  {
    id: "router",
    label: "Wi-Fi Router",
    icon: Wifi,
    watt: 15,
  },
];

/* =========================================================
   INITIAL APPLIANCE COUNTS
========================================================= */

const initialAppliances = appliances.reduce(
  (acc, appliance) => {
    acc[appliance.id] = 0;
    return acc;
  },
  {}
);

/* =========================================================
   COMPONENT
========================================================= */

export default function AiView() {
  const [selectedPlace, setSelectedPlace] = useState("");
  const [applianceCounts, setApplianceCounts] =
    useState(initialAppliances);

  const [backupHours, setBackupHours] = useState("");
  const [systemType, setSystemType] = useState("");
  const [message, setMessage] = useState("");

  // NEW: AI loading state
  const [isSending, setIsSending] = useState(false);

  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text:
        "Hello! 👋 Tell me about your power requirements and I'll help you find a suitable Mobile, inverter, battery, or solar solution.",
    },
  ]);

  // NEW: Chat body reference for automatic scrolling
  const chatBodyRef = useRef(null);

  // NEW: Automatically scroll to the latest message
  useEffect(() => {
    if (!chatBodyRef.current) {
      return;
    }

    chatBodyRef.current.scrollTo({
      top: chatBodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [chatMessages, isSending]);

  /* =========================================================
     POWER CALCULATION
  ========================================================= */

  const totalLoad = appliances.reduce((total, appliance) => {
    const quantity =
      Number(applianceCounts[appliance.id]) || 0;

    return total + appliance.watt * quantity;
  }, 0);

  /* =========================================================
     SELECTED APPLIANCES
  ========================================================= */

  const selectedAppliances = appliances
    .filter((appliance) => {
      return Number(applianceCounts[appliance.id]) > 0;
    })
    .map((appliance) => {
      const quantity =
        Number(applianceCounts[appliance.id]) || 0;

      return {
        id: appliance.id,
        name: appliance.label,
        watt: appliance.watt,
        quantity,
        totalWatt: appliance.watt * quantity,
      };
    });

  /* =========================================================
     ESTIMATED ENERGY
  ========================================================= */

  const estimatedEnergy =
    totalLoad * (Number(backupHours) || 0);

  /* =========================================================
     UPDATE APPLIANCE COUNT
  ========================================================= */

  const updateApplianceCount = (id, value) => {
    const numericValue = Math.max(
      0,
      Math.floor(Number(value) || 0)
    );

    setApplianceCounts((previous) => ({
      ...previous,
      [id]: numericValue,
    }));
  };

  /* =========================================================
     SEND CHAT MESSAGE

     THIS IS CONNECTED TO:

     POST /api/ai/chat
  ========================================================= */

  const sendMessage = async () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || isSending) {
      return;
    }

    const userId = Date.now();

    // Show user message immediately
    setChatMessages((previous) => [
      ...previous,
      {
        id: userId,
        sender: "user",
        text: trimmedMessage,
      },
    ]);

    // Clear input
    setMessage("");

    // Start loading
    setIsSending(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/ai/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            message: trimmedMessage,
          }),
        }
      );

      /*
       * Try to read JSON response.
       */
      let data = {};

      try {
        data = await response.json();
      } catch (jsonError) {
        console.error(
          "AI response is not valid JSON:",
          jsonError
        );
      }

      /*
       * Laravel returned an error.
       */
      if (!response.ok) {
        console.error(
          "AI Chat API Error:",
          response.status,
          data
        );

        throw new Error(
          data?.message ||
            data?.error ||
            `AI request failed with status ${response.status}`
        );
      }

      /*
       * Support different possible Laravel response formats.
       *
       * Example 1:
       * {
       *   "reply": "..."
       * }
       *
       * Example 2:
       * {
       *   "message": "..."
       * }
       *
       * Example 3:
       * {
       *   "data": {
       *      "reply": "..."
       *   }
       * }
       */
      const aiReply =
        data?.reply ||
        data?.response ||
        data?.message ||
        data?.data?.reply ||
        data?.data?.response ||
        data?.data?.message;

      if (!aiReply) {
        console.error(
          "Unexpected AI API response:",
          data
        );

        throw new Error(
          "AI response was empty."
        );
      }

      // Show actual backend AI response
      setChatMessages((previous) => [
        ...previous,
        {
          id: Date.now(),
          sender: "ai",
          text: aiReply,
        },
      ]);
    } catch (error) {
      console.error(
        "AI Chat Error:",
        error
      );

      // Show error inside chat
      setChatMessages((previous) => [
        ...previous,
        {
          id: Date.now(),
          sender: "ai",
          text:
            "Sorry! I couldn't connect to the AI service right now. Please check that the Laravel backend is running and try again.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  /* =========================================================
     GET AI RECOMMENDATION
  ========================================================= */

  const getRecommendation = () => {
    if (!selectedPlace) {
      alert(
        "Please select where you will use the system."
      );
      return;
    }

    if (totalLoad <= 0) {
      alert(
        "Please enter at least one appliance."
      );
      return;
    }

    if (
      !backupHours ||
      Number(backupHours) <= 0
    ) {
      alert(
        "Please select your required backup time."
      );
      return;
    }

    if (!systemType) {
      alert(
        "Please select your preferred system."
      );
      return;
    }

    const recommendationData = {
      place: selectedPlace,
      appliances: selectedAppliances,
      applianceCounts,
      backupHours: Number(backupHours),
      systemType,
      totalLoad,
      estimatedEnergy,
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        "aiRecommendationData",
        JSON.stringify(recommendationData)
      );

      window.location.href =
        "/ai-recommendation/result";
    } catch (error) {
      console.error(
        "Could not save recommendation data:",
        error
      );

      alert(
        "Could not save your recommendation. Please try again."
      );
    }
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <div className="pw-root">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="pw-hero">
        <div className="pw-container">

          <a
            href="/"
            className="pw-back-btn"
          >
            <ArrowLeft size={16} />
            Back to Home
          </a>

          <div className="pw-hero-inner">

            <div className="pw-badge">
              <Sparkles size={16} />
              AI-Powered Recommendation
            </div>

            <h1 className="pw-title">
              Find the Right Power Solution
            </h1>

            <p className="pw-subtitle">
              Calculate your power requirement and find a
              suitable Mobile, inverter, battery, and solar
              solution.
            </p>

          </div>
        </div>
      </section>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="pw-container pw-main">

        <div className="pw-grid">

          {/* =================================================
              CHAT
          ================================================= */}

          <section
            className="pw-card pw-chat"
            aria-label="AI Power Assistant"
          >

            {/* CHAT HEADER */}

            <div className="pw-chat-head">

              <div className="pw-chat-head-inner">

                <div className="pw-chat-icon">
                  <Sparkles
                    color="#fff"
                    size={22}
                  />
                </div>

                <div>

                  <h2 className="pw-chat-title">
                    AI Power Assistant
                  </h2>

                  <p className="pw-chat-subtitle">
                    Ask anything about your power requirements
                  </p>

                </div>

              </div>

            </div>

            {/* CHAT BODY */}

            <div
              className="pw-chat-body"
              ref={chatBodyRef}
            >

              {chatMessages.map((chat) => (

                <div
                  key={chat.id}
                  className={
                    "pw-msg-row " +
                    (chat.sender === "user"
                      ? "pw-msg-row-user"
                      : "pw-msg-row-ai")
                  }
                >

                  <div
                    className={
                      "pw-msg-bubble " +
                      (chat.sender === "user"
                        ? "pw-msg-bubble-user"
                        : "pw-msg-bubble-ai")
                    }
                  >
                    {chat.text}
                  </div>

                </div>

              ))}

              {/* AI TYPING / LOADING */}

              {isSending && (
                <div className="pw-msg-row pw-msg-row-ai">

                  <div className="pw-msg-bubble pw-msg-bubble-ai">

                    <div className="pw-typing">

                      <span></span>
                      <span></span>
                      <span></span>

                      <span className="pw-typing-text">
                        AI is thinking...
                      </span>

                    </div>

                  </div>

                </div>
              )}

            </div>

            {/* CHAT INPUT */}

            <div className="pw-chat-input-wrap">

              <div className="pw-chat-input-box">

                <input
                  type="text"
                  value={message}
                  onChange={(event) =>
                    setMessage(event.target.value)
                  }
                  onKeyDown={(event) => {

                    if (
                      event.key === "Enter"
                    ) {
                      event.preventDefault();
                      sendMessage();
                    }

                  }}
                  placeholder={
                    isSending
                      ? "AI is thinking..."
                      : "Example: I need 5 hours backup for my home..."
                  }
                  className="pw-chat-input"
                  aria-label="Ask AI about power requirements"
                  disabled={isSending}
                />

                <button
                  type="button"
                  onClick={sendMessage}
                  className={
                    "pw-send-btn " +
                    (isSending
                      ? "pw-send-btn-disabled"
                      : "")
                  }
                  aria-label="Send message"
                  disabled={isSending}
                >

                  {isSending ? (
                    <div className="pw-spinner"></div>
                  ) : (
                    <Send size={18} />
                  )}

                </button>

              </div>

            </div>

          </section>

          {/* =================================================
              CALCULATOR
          ================================================= */}

          <section className="pw-card pw-calc">

            {/* =================================================
                CALCULATOR HEADER
            ================================================= */}

            <div className="pw-calc-head">

              <div className="pw-calc-head-left">

                <div className="pw-calc-icon">
                  <Zap size={21} />
                </div>

                <div>

                  <h2 className="pw-calc-title">
                    Smart Energy Calculator
                  </h2>

                  <p className="pw-calc-subtitle">
                    Build your requirement step by step
                  </p>

                </div>

              </div>

              <div className="pw-load-pill">
                {totalLoad.toLocaleString("en-BD")}W Load
              </div>

            </div>

            {/* =================================================
                STEP 1
            ================================================= */}

            <div className="pw-step">

              <div className="pw-step-head">

                <div className="pw-step-eyebrow">
                  Step 01
                </div>

                <h3 className="pw-step-title">
                  Where will you use the system?
                </h3>

                <p className="pw-step-desc">
                  Choose the type of place you want to power.
                </p>

              </div>

              <div className="pw-place-grid">

                {placeTypes.map((place) => {

                  const Icon = place.icon;

                  const active =
                    selectedPlace === place.id;

                  return (
                    <button
                      key={place.id}
                      type="button"
                      onClick={() =>
                        setSelectedPlace(place.id)
                      }
                      className={
                        "pw-place-card " +
                        (active
                          ? "pw-place-card-active"
                          : "")
                      }
                      aria-pressed={active}
                    >

                      <div
                        className={
                          "pw-place-icon " +
                          (active
                            ? "pw-place-icon-active"
                            : "")
                        }
                      >
                        <Icon size={19} />
                      </div>

                      <div className="pw-place-label">
                        {place.label}
                      </div>

                      {active && (
                        <CheckCircle2
                          size={17}
                          className="pw-place-check"
                        />
                      )}

                    </button>
                  );
                })}

              </div>

            </div>

            {/* =================================================
                STEP 2
            ================================================= */}

            <div className="pw-step">

              <div className="pw-step-head">

                <div className="pw-step-eyebrow">
                  Step 02
                </div>

                <h3 className="pw-step-title">
                  What appliances do you use?
                </h3>

                <p className="pw-step-desc">
                  Enter the number of appliances you want to
                  run during backup.
                </p>

              </div>

              <div className="pw-appliance-grid">

                {appliances.map((appliance) => {

                  const Icon = appliance.icon;

                  return (
                    <div
                      key={appliance.id}
                      className="pw-appliance-card"
                    >

                      <div className="pw-appliance-row">

                        <div className="pw-appliance-left">

                          <div className="pw-appliance-icon">
                            <Icon size={18} />
                          </div>

                          <div className="pw-appliance-text">

                            <div className="pw-appliance-name">
                              {appliance.label}
                            </div>

                            <div className="pw-appliance-watt">
                              Approx. {appliance.watt}W each
                            </div>

                          </div>

                        </div>

                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={
                            applianceCounts[
                              appliance.id
                            ]
                          }
                          onChange={(event) =>
                            updateApplianceCount(
                              appliance.id,
                              event.target.value
                            )
                          }
                          className="pw-appliance-input"
                          aria-label={`Number of ${appliance.label}`}
                        />

                      </div>

                    </div>
                  );
                })}

              </div>

            </div>

            {/* =================================================
                STEP 3
            ================================================= */}

            <div className="pw-step">

              <div className="pw-step-head pw-step-head-icon">

                <div className="pw-step-icon-badge">
                  <Clock3 size={19} />
                </div>

                <div>

                  <div className="pw-step-eyebrow">
                    Step 03
                  </div>

                  <h3 className="pw-step-title">
                    How much backup do you need?
                  </h3>

                </div>

              </div>

              <div className="pw-backup-grid">

                {[2, 4, 6, 8].map((hours) => {

                  const active =
                    Number(backupHours) === hours;

                  return (
                    <button
                      key={hours}
                      type="button"
                      onClick={() =>
                        setBackupHours(String(hours))
                      }
                      className={
                        "pw-backup-card " +
                        (active
                          ? "pw-backup-card-active"
                          : "")
                      }
                      aria-pressed={active}
                    >

                      <div className="pw-backup-hours">
                        {hours}h
                      </div>

                      <div className="pw-backup-label">
                        Backup
                      </div>

                    </button>
                  );
                })}

              </div>

            </div>

            {/* =================================================
                STEP 4
            ================================================= */}

            <div className="pw-step">

              <div className="pw-step-head pw-step-head-icon">

                <div className="pw-step-icon-badge pw-step-icon-badge-green">
                  <Sun size={19} />
                </div>

                <div>

                  <div className="pw-step-eyebrow">
                    Step 04
                  </div>

                  <h3 className="pw-step-title">
                    Which system do you prefer?
                  </h3>

                </div>

              </div>

              <div className="pw-system-grid">

                <button
                  type="button"
                  onClick={() =>
                    setSystemType("solar")
                  }
                  className={
                    "pw-system-card " +
                    (systemType === "solar"
                      ? "pw-system-card-green"
                      : "")
                  }
                  aria-pressed={
                    systemType === "solar"
                  }
                >

                  <div className="pw-system-row">

                    <div className="pw-system-icon pw-system-icon-amber">
                      <Sun size={20} />
                    </div>

                    <div>

                      <div className="pw-system-name">
                        Solar + Battery
                      </div>

                      <div className="pw-system-desc">
                        Solar panel with battery backup
                      </div>

                    </div>

                  </div>

                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSystemType("inverter")
                  }
                  className={
                    "pw-system-card " +
                    (systemType === "inverter"
                      ? "pw-system-card-indigo"
                      : "")
                  }
                  aria-pressed={
                    systemType === "inverter"
                  }
                >

                  <div className="pw-system-row">

                    <div className="pw-system-icon pw-system-icon-indigo">
                      <BatteryCharging size={20} />
                    </div>

                    <div>

                      <div className="pw-system-name">
                        Inverter + Battery
                      </div>

                      <div className="pw-system-desc">
                        Inverter system with battery backup
                      </div>

                    </div>

                  </div>

                </button>

              </div>

            </div>

            {/* =================================================
                SUMMARY
            ================================================= */}

            <div className="pw-summary">

              <div className="pw-summary-inner">

                <div>

                  <div className="pw-summary-label">
                    Current Requirement
                  </div>

                  <div className="pw-summary-stats">

                    <span>
                      Total Load:{" "}
                      <strong>
                        {totalLoad}W
                      </strong>
                    </span>

                    <span>
                      Backup:{" "}
                      <strong>
                        {backupHours
                          ? `${backupHours} hours`
                          : "Not selected"}
                      </strong>
                    </span>

                    <span>
                      Energy:{" "}
                      <strong>
                        {estimatedEnergy} Wh
                      </strong>
                    </span>

                  </div>

                </div>

                <button
                  type="button"
                  className="pw-cta-btn"
                  onClick={getRecommendation}
                >

                  Get AI Recommendation

                  <ArrowRight size={17} />

                </button>

              </div>

            </div>

            {/* =================================================
                RESULT INFO
            ================================================= */}

            <div className="pw-result">

              <div className="pw-result-row">

                <div className="pw-result-icon">
                  <Sparkles size={20} />
                </div>

                <div>

                  <h3 className="pw-result-title">
                    AI Final Recommendation
                  </h3>

                  <p className="pw-result-desc">
                    Complete the calculator and click
                    "Get AI Recommendation" to see your
                    recommended Mobile, battery, solar system,
                    and estimated price range.
                  </p>

                </div>

              </div>

            </div>

          </section>

        </div>

      </main>

      {/* =====================================================
          STYLES
      ===================================================== */}

      <style>{`

        .pw-root {
          min-height: 100vh;
          background: #f8fafc;
          color: #0f172a;
          font-family:
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            Roboto,
            Helvetica,
            Arial,
            sans-serif;
        }

        .pw-root *,
        .pw-root *::before,
        .pw-root *::after {
          box-sizing: border-box;
        }

        .pw-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding-left: 16px;
          padding-right: 16px;
        }

        /* =====================================================
           HERO
        ===================================================== */

        .pw-hero {
          border-bottom: 1px solid #e2e8f0;
          background: #ffffff;
          padding-top: 20px;
        }

        .pw-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 600;
          color: #4f46e5;
          text-decoration: none;
          padding: 8px 14px;
          border-radius: 10px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          transition: 0.2s ease;
        }

        .pw-back-btn:hover {
          background: #eef2ff;
          border-color: #c7d2fe;
        }

        .pw-hero-inner {
          max-width: 720px;
          margin: 0 auto;
          text-align: center;
          padding: 56px 0;
        }

        .pw-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #eef2ff;
          color: #4f46e5;
          font-size: 14px;
          font-weight: 600;
          padding: 8px 16px;
          border-radius: 999px;
        }

        .pw-title {
          margin: 20px 0 0;
          font-size: 32px;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.02em;
        }

        .pw-subtitle {
          margin: 20px 0 0;
          font-size: 16px;
          line-height: 1.6;
          color: #475569;
        }

        /* =====================================================
           MAIN
        ===================================================== */

        .pw-main {
          padding-top: 40px;
          padding-bottom: 56px;
        }

        .pw-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
        }

        .pw-card {
          border-radius: 24px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          box-shadow:
            0 1px 2px rgba(15, 23, 42, 0.04);
        }

        /* =====================================================
           CHAT
        ===================================================== */

        .pw-chat {
          display: flex;
          flex-direction: column;
          height: 640px;
          max-height: 640px;
          overflow: hidden;
        }

        .pw-chat-head {
          background:
            linear-gradient(
              to right,
              #4f46e5,
              #7c3aed
            );
          padding: 24px;
        }

        .pw-chat-head-inner {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .pw-chat-icon {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.15);
        }

        .pw-chat-title {
          margin: 0;
          font-size: 18px;
          color: #ffffff;
        }

        .pw-chat-subtitle {
          margin: 4px 0 0;
          font-size: 14px;
          color: #e0e7ff;
        }

        .pw-chat-body {
          flex: 1;
          overflow-y: auto;
          background: #f8fafc;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .pw-msg-row {
          display: flex;
        }

        .pw-msg-row-user {
          justify-content: flex-end;
        }

        .pw-msg-row-ai {
          justify-content: flex-start;
        }

        .pw-msg-bubble {
          max-width: 85%;
          border-radius: 16px;
          padding: 12px 16px;
          font-size: 14px;
          line-height: 1.6;
          word-break: break-word;
        }

        .pw-msg-bubble-user {
          border-bottom-right-radius: 6px;
          background: #4f46e5;
          color: #ffffff;
        }

        .pw-msg-bubble-ai {
          border-bottom-left-radius: 6px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          color: #334155;
        }

        /* =====================================================
           TYPING
        ===================================================== */

        .pw-typing {
          display: flex;
          align-items: center;
          gap: 5px;
          min-height: 22px;
        }

        .pw-typing span:not(.pw-typing-text) {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #6366f1;
          animation: pwTyping 1.2s infinite ease-in-out;
        }

        .pw-typing span:nth-child(2) {
          animation-delay: 0.15s;
        }

        .pw-typing span:nth-child(3) {
          animation-delay: 0.3s;
        }

        .pw-typing-text {
          margin-left: 5px;
          color: #64748b;
          font-size: 13px;
        }

        @keyframes pwTyping {

          0%,
          60%,
          100% {
            transform: translateY(0);
            opacity: 0.5;
          }

          30% {
            transform: translateY(-4px);
            opacity: 1;
          }
        }

        /* =====================================================
           CHAT INPUT
        ===================================================== */

        .pw-chat-input-wrap {
          border-top: 1px solid #e2e8f0;
          padding: 16px;
          background: #ffffff;
        }

        .pw-chat-input-box {
          display: flex;
          align-items: center;
          gap: 12px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          padding: 8px;
        }

        .pw-chat-input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          padding: 8px 12px;
          font-size: 14px;
          color: #0f172a;
        }

        .pw-chat-input::placeholder {
          color: #94a3b8;
        }

        .pw-chat-input:disabled {
          cursor: not-allowed;
          opacity: 0.7;
        }

        .pw-send-btn {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          background: #4f46e5;
          color: #ffffff;
          transition: 0.2s ease;
        }

        .pw-send-btn:hover {
          background: #4338ca;
        }

        .pw-send-btn-disabled {
          cursor: not-allowed;
          opacity: 0.7;
        }

        /* =====================================================
           SPINNER
        ===================================================== */

        .pw-spinner {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.4);
          border-top-color: #ffffff;
          animation: pwSpin 0.7s linear infinite;
        }

        @keyframes pwSpin {
          to {
            transform: rotate(360deg);
          }
        }

        /* =====================================================
           CALCULATOR
        ===================================================== */

        .pw-calc {
          padding: 24px;
        }

        .pw-calc-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .pw-calc-head-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pw-calc-icon {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #fffbeb;
          color: #d97706;
        }

        .pw-calc-title {
          margin: 0;
          font-size: 20px;
          line-height: 1.3;
        }

        .pw-calc-subtitle {
          margin: 4px 0 0;
          font-size: 14px;
          color: #64748b;
        }

        .pw-load-pill {
          border-radius: 999px;
          background: #f1f5f9;
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
        }

        /* =====================================================
           STEPS
        ===================================================== */

        .pw-step {
          margin-top: 40px;
        }

        .pw-step-head {
          margin-bottom: 16px;
        }

        .pw-step-head-icon {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pw-step-eyebrow {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: #4f46e5;
        }

        .pw-step-title {
          margin: 4px 0 0;
          font-size: 18px;
          line-height: 1.35;
        }

        .pw-step-desc {
          margin: 4px 0 0;
          font-size: 14px;
          color: #64748b;
          line-height: 1.5;
        }

        .pw-step-icon-badge {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #eef2ff;
          color: #4f46e5;
        }

        .pw-step-icon-badge-green {
          background: #ecfdf5;
          color: #059669;
        }

        /* =====================================================
           PLACE
        ===================================================== */

        .pw-place-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .pw-place-card {
          position: relative;
          cursor: pointer;
          text-align: left;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          padding: 16px;
          transition: 0.2s ease;
        }

        .pw-place-card:hover {
          border-color: #a5b4fc;
          transform: translateY(-1px);
        }

        .pw-place-card-active {
          border-color: #6366f1;
          background: #eef2ff;
          box-shadow:
            0 0 0 3px rgba(99, 102, 241, 0.15);
        }

        .pw-place-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #f1f5f9;
          color: #64748b;
        }

        .pw-place-icon-active {
          background: #4f46e5;
          color: #ffffff;
        }

        .pw-place-label {
          margin-top: 12px;
          font-size: 14px;
          font-weight: 600;
        }

        .pw-place-check {
          margin-top: 8px;
          color: #4f46e5;
        }

        /* =====================================================
           APPLIANCES
        ===================================================== */

        .pw-appliance-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
        }

        .pw-appliance-card {
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          padding: 16px;
          transition: 0.2s ease;
        }

        .pw-appliance-card:hover {
          border-color: #cbd5e1;
        }

        .pw-appliance-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .pw-appliance-left {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .pw-appliance-icon {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #ffffff;
          color: #64748b;
        }

        .pw-appliance-text {
          min-width: 0;
        }

        .pw-appliance-name {
          font-size: 14px;
          font-weight: 600;
        }

        .pw-appliance-watt {
          margin-top: 2px;
          font-size: 12px;
          color: #64748b;
        }

        .pw-appliance-input {
          width: 80px;
          flex-shrink: 0;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          padding: 10px 12px;
          text-align: center;
          font-size: 14px;
          font-weight: 600;
          outline: none;
          color: #0f172a;
        }

        .pw-appliance-input:focus {
          border-color: #6366f1;
          box-shadow:
            0 0 0 3px rgba(99, 102, 241, 0.12);
        }

        /* =====================================================
           BACKUP
        ===================================================== */

        .pw-backup-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .pw-backup-card {
          cursor: pointer;
          text-align: center;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          padding: 16px;
          transition: 0.2s ease;
        }

        .pw-backup-card:hover {
          border-color: #a5b4fc;
        }

        .pw-backup-card-active {
          border-color: #6366f1;
          background: #eef2ff;
          color: #4338ca;
          box-shadow:
            0 0 0 3px rgba(99, 102, 241, 0.15);
        }

        .pw-backup-hours {
          font-size: 18px;
          font-weight: 700;
        }

        .pw-backup-label {
          margin-top: 4px;
          font-size: 12px;
          color: #64748b;
        }

        /* =====================================================
           SYSTEM TYPE
        ===================================================== */

        .pw-system-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
        }

        .pw-system-card {
          cursor: pointer;
          text-align: left;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          padding: 20px;
          transition: 0.2s ease;
        }

        .pw-system-card:hover {
          border-color: #a5b4fc;
        }

        .pw-system-card-green {
          border-color: #10b981;
          background: #ecfdf5;
          box-shadow:
            0 0 0 3px rgba(16, 185, 129, 0.15);
        }

        .pw-system-card-indigo {
          border-color: #6366f1;
          background: #eef2ff;
          box-shadow:
            0 0 0 3px rgba(99, 102, 241, 0.15);
        }

        .pw-system-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pw-system-icon {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
        }

        .pw-system-icon-amber {
          background: #fffbeb;
          color: #d97706;
        }

        .pw-system-icon-indigo {
          background: #eef2ff;
          color: #4f46e5;
        }

        .pw-system-name {
          font-weight: 700;
        }

        .pw-system-desc {
          margin-top: 4px;
          font-size: 12px;
          color: #64748b;
          line-height: 1.5;
        }

        /* =====================================================
           SUMMARY
        ===================================================== */

        .pw-summary {
          margin-top: 40px;
          border-radius: 16px;
          border: 1px solid #c7d2fe;
          background: #eef2ff;
          padding: 20px;
        }

        .pw-summary-inner {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .pw-summary-label {
          font-size: 14px;
          font-weight: 600;
          color: #4338ca;
        }

        .pw-summary-stats {
          margin-top: 8px;
          display: flex;
          flex-wrap: wrap;
          gap: 8px 20px;
          font-size: 14px;
          color: #334155;
        }

        .pw-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          background: #4f46e5;
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          padding: 12px 20px;
          width: 100%;
          transition: 0.2s ease;
        }

        .pw-cta-btn:hover {
          background: #4338ca;
        }

        /* =====================================================
           RESULT
        ===================================================== */

        .pw-result {
          margin-top: 24px;
          border-radius: 16px;
          border: 1px dashed #cbd5e1;
          background: #f8fafc;
          padding: 24px;
        }

        .pw-result-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pw-result-icon {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #ffffff;
          color: #4f46e5;
        }

        .pw-result-title {
          margin: 0;
          font-weight: 700;
        }

        .pw-result-desc {
          margin: 4px 0 0;
          font-size: 14px;
          color: #64748b;
          line-height: 1.6;
        }

        /* =====================================================
           TABLET
        ===================================================== */

        @media (min-width: 640px) {

          .pw-title {
            font-size: 40px;
          }

          .pw-appliance-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .pw-backup-grid {
            grid-template-columns: repeat(4, 1fr);
          }

          .pw-system-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .pw-summary-inner {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }

          .pw-cta-btn {
            width: auto;
          }

        }

        /* =====================================================
           DESKTOP
        ===================================================== */

        @media (min-width: 1280px) {

          .pw-grid {
            grid-template-columns: 0.9fr 1.1fr;
            align-items: start;
          }

          .pw-chat {
            position: sticky;
            top: 24px;
          }

        }

        /* =====================================================
           MOBILE
        ===================================================== */

        @media (max-width: 639px) {

          .pw-load-pill {
            display: none;
          }

          .pw-calc {
            padding: 18px;
          }

          .pw-title {
            font-size: 30px;
          }

          .pw-hero-inner {
            padding: 40px 0;
          }

          .pw-chat {
            height: 560px;
            max-height: 560px;
          }

          .pw-appliance-row {
            align-items: flex-start;
          }

          .pw-appliance-input {
            width: 68px;
          }

          .pw-result-row {
            align-items: flex-start;
          }

        }

      `}</style>

    </div>
  );
}