import React from "react";
import {
  Sparkles,
  Zap,
  BatteryCharging,
  Sun,
  Clock3,
  ArrowLeft,
  CheckCircle2,
  RefreshCw,
  AlertTriangle,
  Home,
  Building2,
  Store,
  Factory,
  Package,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AIRecommendationResult() {
  const navigate = useNavigate();

  /* =========================================================
     GET DATA FROM AI VIEW
  ========================================================= */

  let data = {};

  try {
    const savedData = localStorage.getItem(
      "aiRecommendationData"
    );

    if (savedData) {
      data = JSON.parse(savedData);
    }
  } catch (error) {
    console.error(
      "Could not read AI recommendation data:",
      error
    );
  }

  /* =========================================================
     INPUT DATA
  ========================================================= */

  const totalLoad =
    Number(data.totalLoad) || 0;

  const estimatedEnergy =
    Number(data.estimatedEnergy) || 0;

  const backupHours =
    Number(data.backupHours) || 0;

  const systemType =
    data.systemType || "";

  const selectedPlace =
    data.place ||
    data.selectedPlace ||
    "";

  const savedAppliances =
    Array.isArray(data.appliances)
      ? data.appliances
      : [];

  /* =========================================================
     DATA CHECK
  ========================================================= */

  const hasData =
    totalLoad > 0 &&
    backupHours > 0 &&
    estimatedEnergy > 0 &&
    systemType;

  /* =========================================================
     ENGINEERING CONSTANTS
  ========================================================= */

  /*
   * Power factor:
   *
   * W / PF = VA
   *
   * 0.8 is used as a practical planning value.
   */

  const powerFactor = 0.8;

  /*
   * 25% load safety margin.
   */

  const loadSafetyMargin = 1.25;

  /*
   * Battery usable capacity.
   *
   * 80% depth-of-discharge planning assumption.
   */

  const batteryDoD = 0.8;

  /*
   * Inverter efficiency.
   */

  const inverterEfficiency = 0.9;

  /*
   * Solar peak sun hours.
   */

  const peakSunHours = 4.5;

  /*
   * Solar system efficiency.
   */

  const solarEfficiency = 0.8;

  /* =========================================================
     Mobile / INVERTER CALCULATION
  ========================================================= */

  const loadWithSafety =
    totalLoad * loadSafetyMargin;

  const requiredVA =
    hasData
      ? loadWithSafety / powerFactor
      : 0;

  const MobileSizes = [
    650,
    850,
    1000,
    1200,
    1500,
    2000,
    2500,
    3000,
    4000,
    5000,
    7500,
    10000,
  ];

  const recommendedMobile = hasData
    ? MobileSizes.find(
        (size) => size >= requiredVA
      ) ||
      Math.ceil(requiredVA / 500) * 500
    : 0;

  /* =========================================================
     BATTERY SYSTEM VOLTAGE
  ========================================================= */

  let batteryVoltage = 12;

  if (recommendedMobile >= 1500) {
    batteryVoltage = 24;
  }

  if (recommendedMobile >= 4000) {
    batteryVoltage = 48;
  }

  /* =========================================================
     BATTERY ENERGY
  ========================================================= */

  /*
   * Required battery energy:
   *
   * Load energy
   * ÷ inverter efficiency
   * ÷ usable battery fraction
   */

  const requiredBatteryEnergyWh =
    hasData
      ? estimatedEnergy /
        inverterEfficiency /
        batteryDoD
      : 0;

  /* =========================================================
     BATTERY Ah
  ========================================================= */

  const calculatedBatteryAh =
    hasData
      ? requiredBatteryEnergyWh /
        batteryVoltage
      : 0;

  /* =========================================================
     PRACTICAL BATTERY SIZE
  ========================================================= */

  const batterySizes = [
    100,
    120,
    150,
    180,
    200,
    220,
    250,
    300,
    400,
    500,
  ];

  const recommendedBattery =
    hasData
      ? batterySizes.find(
          (size) =>
            size >= calculatedBatteryAh
        ) ||
        Math.ceil(
          calculatedBatteryAh / 50
        ) * 50
      : 0;

  /* =========================================================
     BATTERY COUNT
  ========================================================= */

  /*
   * Battery count is calculated from
   * required Ah divided by one battery's Ah.
   */

  const batteryCount =
    hasData && recommendedBattery > 0
      ? Math.max(
          1,
          Math.ceil(
            calculatedBatteryAh /
              recommendedBattery
          )
        )
      : 0;

  /*
   * Actual bank Ah after rounding.
   */

  const actualBatteryBankAh =
    recommendedBattery *
    batteryCount;

  /*
   * Actual battery bank energy.
   */

  const actualBatteryBankWh =
    actualBatteryBankAh *
    batteryVoltage;

  /* =========================================================
     BATTERY CONFIGURATION
  ========================================================= */

  /*
   * For a multi-battery bank, determine
   * practical series / parallel arrangement.
   *
   * Example:
   *
   * 4 × 12V 200Ah
   * → 2S2P
   * → 24V 400Ah
   */

  const batteryNominalVoltage = 12;

  const seriesCount =
    batteryVoltage /
    batteryNominalVoltage;

  const parallelCount =
    seriesCount > 0
      ? Math.ceil(
          batteryCount /
            seriesCount
        )
      : 0;

  const actualBatteryCount =
    seriesCount *
    parallelCount;

  const actualBankAh =
    recommendedBattery *
    parallelCount;

  /* =========================================================
     SOLAR CALCULATION
  ========================================================= */

  let solarRequired = 0;
  let recommendedSolar = 0;

  if (
    hasData &&
    systemType === "solar"
  ) {
    /*
     * Solar required:
     *
     * Daily energy
     * ÷ sun hours
     * ÷ system efficiency
     */

    solarRequired =
      estimatedEnergy /
      peakSunHours /
      solarEfficiency;

    const solarSizes = [
      300,
      400,
      500,
      600,
      800,
      1000,
      1200,
      1500,
      2000,
      2500,
      3000,
      4000,
      5000,
      6000,
      8000,
      10000,
    ];

    recommendedSolar =
      solarSizes.find(
        (size) =>
          size >= solarRequired
      ) ||
      Math.ceil(
        solarRequired / 500
      ) * 500;
  }

  /* =========================================================
     SOLAR PANEL COUNT
  ========================================================= */

  const panelWatt = 550;

  const panelCount =
    recommendedSolar > 0
      ? Math.ceil(
          recommendedSolar /
            panelWatt
        )
      : 0;

  const actualSolarCapacity =
    panelCount *
    panelWatt;

  /* =========================================================
     MPPT / CHARGE CONTROLLER ESTIMATE
  ========================================================= */

  const estimatedChargeCurrent =
    recommendedSolar > 0 &&
    batteryVoltage > 0
      ? recommendedSolar /
        batteryVoltage
      : 0;

  const recommendedMPPT =
    estimatedChargeCurrent > 0
      ? Math.ceil(
          estimatedChargeCurrent /
            10
        ) * 10
      : 0;

  /* =========================================================
     PRICE RANGE
  ========================================================= */

  let priceLow = 0;
  let priceHigh = 0;

  if (hasData) {

    /* =======================================================
       Mobile PRICE
    ======================================================= */

    if (recommendedMobile <= 1000) {
      priceLow += 18000;
      priceHigh += 30000;
    } else if (recommendedMobile <= 1500) {
      priceLow += 28000;
      priceHigh += 45000;
    } else if (recommendedMobile <= 2000) {
      priceLow += 40000;
      priceHigh += 65000;
    } else if (recommendedMobile <= 3000) {
      priceLow += 60000;
      priceHigh += 95000;
    } else if (recommendedMobile <= 5000) {
      priceLow += 90000;
      priceHigh += 145000;
    } else if (recommendedMobile <= 7500) {
      priceLow += 140000;
      priceHigh += 210000;
    } else {
      priceLow += 190000;
      priceHigh += 300000;
    }

    /* =======================================================
       BATTERY PRICE
    ======================================================= */

    let batteryLow = 18000;
    let batteryHigh = 28000;

    if (recommendedBattery <= 100) {
      batteryLow = 18000;
      batteryHigh = 28000;
    } else if (recommendedBattery <= 150) {
      batteryLow = 24000;
      batteryHigh = 36000;
    } else if (recommendedBattery <= 200) {
      batteryLow = 32000;
      batteryHigh = 48000;
    } else if (recommendedBattery <= 300) {
      batteryLow = 45000;
      batteryHigh = 65000;
    } else if (recommendedBattery <= 500) {
      batteryLow = 65000;
      batteryHigh = 90000;
    } else {
      batteryLow = 85000;
      batteryHigh = 120000;
    }

    /*
     * Price according to actual batteries
     * required for the series/parallel bank.
     */

    priceLow +=
      batteryLow *
      actualBatteryCount;

    priceHigh +=
      batteryHigh *
      actualBatteryCount;

    /* =======================================================
       SOLAR PRICE
    ======================================================= */

    if (
      systemType === "solar" &&
      recommendedSolar > 0
    ) {
      priceLow +=
        panelCount *
        15000;

      priceHigh +=
        panelCount *
        22000;

      /*
       * Solar inverter / MPPT /
       * mounting / wiring / accessories.
       */

      priceLow += 25000;
      priceHigh += 60000;
    }
  }

  /* =========================================================
     HELPERS
  ========================================================= */

  const formatNumber = (value) => {
    return Number(
      value || 0
    ).toLocaleString("en-BD");
  };

  const formatCurrency = (value) => {
    return `৳${formatNumber(value)}`;
  };

  /* =========================================================
     PLACE LABELS
  ========================================================= */

  const placeLabels = {
    house: "House",
    office: "Office",
    market: "Market / Shop",
    factory: "Factory",
  };

  const placeIcons = {
    house: Home,
    office: Building2,
    market: Store,
    factory: Factory,
  };

  const PlaceIcon =
    placeIcons[selectedPlace] || Home;

  /* =========================================================
     SYSTEM LABEL
  ========================================================= */

  const systemLabel =
    systemType === "solar"
      ? "Solar + Battery"
      : systemType === "inverter"
      ? "Inverter + Battery"
      : "Not selected";

  /* =========================================================
     BATTERY CONFIG LABEL
  ========================================================= */

  const batteryConfiguration =
    hasData
      ? `${seriesCount}S × ${parallelCount}P`
      : "Not available";

  /* =========================================================
     UI
  ========================================================= */

  return (
    <div className="air-root">

      <style>{`

        .air-root {
          min-height: 100vh;
          background:
            radial-gradient(
              circle at top left,
              rgba(99, 102, 241, 0.10),
              transparent 35%
            ),
            radial-gradient(
              circle at bottom right,
              rgba(124, 58, 237, 0.08),
              transparent 30%
            ),
            #f8fafc;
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

        .air-root *,
        .air-root *::before,
        .air-root *::after {
          box-sizing: border-box;
        }

        .air-container {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .air-header {
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid #e2e8f0;
        }

        .air-header-inner {
          padding: 18px 0;
        }

        .air-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          color: #475569;
          border-radius: 10px;
          padding: 9px 14px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .air-back-btn:hover {
          background: #eef2ff;
          border-color: #c7d2fe;
          color: #4f46e5;
        }

        .air-hero {
          text-align: center;
          padding: 54px 0 38px;
        }

        .air-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 15px;
          border-radius: 999px;
          background: #eef2ff;
          color: #4f46e5;
          font-size: 13px;
          font-weight: 700;
        }

        .air-title {
          margin: 18px 0 0;
          font-size: 40px;
          line-height: 1.15;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .air-subtitle {
          max-width: 680px;
          margin: 15px auto 0;
          color: #64748b;
          font-size: 16px;
          line-height: 1.7;
        }

        .air-empty {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 24px;
          padding: 50px 30px;
          text-align: center;
          box-shadow:
            0 20px 50px rgba(15, 23, 42, 0.07);
        }

        .air-empty-icon {
          width: 58px;
          height: 58px;
          margin: 0 auto 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: #fff7ed;
          color: #ea580c;
        }

        .air-empty-title {
          margin: 0;
          font-size: 22px;
          font-weight: 800;
        }

        .air-empty-text {
          max-width: 500px;
          margin: 10px auto 22px;
          color: #64748b;
          line-height: 1.6;
          font-size: 14px;
        }

        .air-result-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 26px;
          overflow: hidden;
          box-shadow:
            0 25px 60px rgba(15, 23, 42, 0.09);
        }

        .air-result-head {
          padding: 30px;
          background:
            linear-gradient(
              120deg,
              #4f46e5,
              #6366f1,
              #7c3aed
            );
          color: #ffffff;
        }

        .air-result-head-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .air-result-heading {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .air-result-icon {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border-radius: 15px;
          background: rgba(255,255,255,0.16);
        }

        .air-result-title {
          margin: 0;
          font-size: 22px;
          font-weight: 800;
        }

        .air-result-small {
          margin-top: 5px;
          color: rgba(255,255,255,0.76);
          font-size: 13px;
        }

        .air-status {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 13px;
          border-radius: 999px;
          background: rgba(255,255,255,0.14);
          color: #ffffff;
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
        }

        .air-summary {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-bottom: 1px solid #e2e8f0;
        }

        .air-summary-item {
          padding: 23px 26px;
          border-right: 1px solid #e2e8f0;
        }

        .air-summary-item:last-child {
          border-right: none;
        }

        .air-summary-label {
          color: #64748b;
          font-size: 12px;
          font-weight: 600;
        }

        .air-summary-value {
          margin-top: 7px;
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
        }

        .air-content {
          padding: 32px;
        }

        .air-section-title {
          margin: 0;
          font-size: 20px;
          font-weight: 800;
        }

        .air-section-desc {
          margin: 7px 0 22px;
          color: #64748b;
          font-size: 14px;
        }

        .air-recommendation-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .air-rec-card {
          position: relative;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          padding: 21px;
          background: #ffffff;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease,
            border-color 0.2s ease;
        }

        .air-rec-card:hover {
          transform: translateY(-2px);
          border-color: #c7d2fe;
          box-shadow:
            0 10px 25px rgba(15, 23, 42, 0.06);
        }

        .air-rec-top {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .air-rec-icon {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          background: #eef2ff;
          color: #4f46e5;
          flex-shrink: 0;
        }

        .air-rec-label {
          color: #64748b;
          font-size: 12px;
          font-weight: 600;
        }

        .air-rec-value {
          margin-top: 4px;
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
        }

        .air-rec-desc {
          margin-top: 13px;
          color: #64748b;
          font-size: 12px;
          line-height: 1.6;
        }

        .air-solar {
          background: #fffbeb;
          border-color: #fde68a;
        }

        .air-solar .air-rec-icon {
          background: #fef3c7;
          color: #d97706;
        }

        .air-price {
          margin-top: 25px;
          border-radius: 20px;
          padding: 25px;
          background:
            linear-gradient(
              135deg,
              #f8fafc,
              #eef2ff
            );
          border: 1px solid #c7d2fe;
        }

        .air-price-label {
          color: #475569;
          font-size: 13px;
          font-weight: 600;
        }

        .air-price-value {
          margin-top: 7px;
          font-size: 30px;
          font-weight: 850;
          color: #4338ca;
        }

        .air-price-note {
          margin-top: 8px;
          color: #64748b;
          font-size: 12px;
          line-height: 1.55;
        }

        .air-details {
          margin-top: 20px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .air-detail {
          padding: 15px;
          border-radius: 14px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
        }

        .air-detail-label {
          color: #64748b;
          font-size: 11px;
          font-weight: 600;
        }

        .air-detail-value {
          margin-top: 5px;
          color: #0f172a;
          font-size: 14px;
          font-weight: 700;
        }

        .air-appliance-section {
          margin-top: 24px;
        }

        .air-appliance-section-title {
          margin: 0;
          font-size: 17px;
          font-weight: 800;
        }

        .air-appliance-grid {
          margin-top: 12px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }

        .air-appliance {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 13px 15px;
          border-radius: 13px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
        }

        .air-appliance-name {
          font-size: 13px;
          font-weight: 700;
        }

        .air-appliance-meta {
          margin-top: 3px;
          font-size: 11px;
          color: #64748b;
        }

        .air-appliance-total {
          font-size: 13px;
          font-weight: 800;
          color: #4f46e5;
          white-space: nowrap;
        }

        .air-checks {
          margin-top: 22px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }

        .air-check {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 12px 14px;
          border-radius: 12px;
          background: #f8fafc;
          color: #475569;
          font-size: 13px;
        }

        .air-check svg {
          color: #10b981;
          flex-shrink: 0;
        }

        .air-actions {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 28px;
          padding-top: 25px;
          border-top: 1px solid #e2e8f0;
        }

        .air-action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 11px;
          padding: 12px 18px;
          font-size: 14px;
          font-weight: 650;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .air-action-primary {
          border: none;
          background: #4f46e5;
          color: #ffffff;
        }

        .air-action-primary:hover {
          background: #4338ca;
          transform: translateY(-1px);
        }

        .air-action-secondary {
          border: 1px solid #e2e8f0;
          background: #ffffff;
          color: #475569;
        }

        .air-action-secondary:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        @media (max-width: 700px) {

          .air-title {
            font-size: 30px;
          }

          .air-hero {
            padding-top: 38px;
          }

          .air-result-head {
            padding: 23px;
          }

          .air-result-head-row {
            align-items: flex-start;
            flex-direction: column;
          }

          .air-summary {
            grid-template-columns: 1fr;
          }

          .air-summary-item {
            border-right: none;
            border-bottom: 1px solid #e2e8f0;
          }

          .air-summary-item:last-child {
            border-bottom: none;
          }

          .air-content {
            padding: 21px;
          }

          .air-recommendation-grid {
            grid-template-columns: 1fr;
          }

          .air-details {
            grid-template-columns: 1fr;
          }

          .air-appliance-grid {
            grid-template-columns: 1fr;
          }

          .air-checks {
            grid-template-columns: 1fr;
          }

          .air-actions {
            flex-direction: column;
          }

          .air-action {
            width: 100%;
          }
        }

      `}</style>

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="air-header">

        <div className="air-container air-header-inner">

          <button
            type="button"
            className="air-back-btn"
            onClick={() =>
              navigate("/ai-recommendation")
            }
          >
            <ArrowLeft size={16} />
            Back to AI View
          </button>

        </div>

      </header>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="air-hero">

        <div className="air-container">

          <div className="air-badge">
            <Sparkles size={15} />
            AI-Powered Recommendation
          </div>

          <h1 className="air-title">
            Your Recommended Power Solution
          </h1>

          <p className="air-subtitle">
            Based on your selected appliances, backup
            requirement, and preferred system, we calculated
            a practical starting configuration for your
            power system.
          </p>

        </div>

      </section>

      <main className="air-container">

        {!hasData ? (

          <section className="air-empty">

            <div className="air-empty-icon">
              <AlertTriangle size={27} />
            </div>

            <h2 className="air-empty-title">
              Calculation Data Not Found
            </h2>

            <p className="air-empty-text">
              We could not find your calculated load.
              Please go back to the AI Power Calculator,
              select your appliances and backup hours,
              then click Get AI Recommendation.
            </p>

            <button
              type="button"
              className="air-action air-action-primary"
              onClick={() =>
                navigate("/ai-recommendation")
              }
            >
              <ArrowLeft size={16} />
              Back to AI View
            </button>

          </section>

        ) : (

          <section className="air-result-card">

            {/* =================================================
                RESULT HEADER
            ================================================= */}

            <div className="air-result-head">

              <div className="air-result-head-row">

                <div className="air-result-heading">

                  <div className="air-result-icon">
                    <Sparkles size={24} />
                  </div>

                  <div>

                    <h2 className="air-result-title">
                      AI Analysis Complete
                    </h2>

                    <div className="air-result-small">
                      Practical starting configuration
                      based on your requirement
                    </div>

                  </div>

                </div>

                <div className="air-status">
                  <CheckCircle2 size={15} />
                  Calculation Ready
                </div>

              </div>

            </div>

            {/* =================================================
                SUMMARY
            ================================================= */}

            <div className="air-summary">

              <div className="air-summary-item">

                <div className="air-summary-label">
                  Estimated Load
                </div>

                <div className="air-summary-value">
                  {formatNumber(totalLoad)} W
                </div>

              </div>

              <div className="air-summary-item">

                <div className="air-summary-label">
                  Backup Requirement
                </div>

                <div className="air-summary-value">
                  {formatNumber(backupHours)} Hours
                </div>

              </div>

              <div className="air-summary-item">

                <div className="air-summary-label">
                  Required Backup Energy
                </div>

                <div className="air-summary-value">
                  {formatNumber(
                    estimatedEnergy
                  )} Wh
                </div>

              </div>

            </div>

            {/* =================================================
                CONTENT
            ================================================= */}

            <div className="air-content">

              <h2 className="air-section-title">
                Recommended System
              </h2>

              <p className="air-section-desc">
                These values are planning recommendations
                based on your selected load and backup time.
                Final equipment selection should be checked
                against the actual product specifications.
              </p>

              <div className="air-recommendation-grid">

                {/* =================================================
                    Mobile
                ================================================= */}

                <div className="air-rec-card">

                  <div className="air-rec-top">

                    <div className="air-rec-icon">
                      <Zap size={20} />
                    </div>

                    <div>

                      <div className="air-rec-label">
                        Recommended Mobile / Inverter
                      </div>

                      <div className="air-rec-value">
                        {formatNumber(
                          recommendedMobile
                        )} VA
                      </div>

                    </div>

                  </div>

                  <div className="air-rec-desc">

                    Your {formatNumber(totalLoad)}W
                    load receives a 25% safety margin
                    and is converted to VA using a
                    0.8 planning power factor.

                    <br /><br />

                    Calculated requirement:
                    <strong>
                      {" "}
                      {formatNumber(
                        Math.ceil(requiredVA)
                      )} VA
                    </strong>

                  </div>

                </div>

                {/* =================================================
                    BATTERY
                ================================================= */}

                <div className="air-rec-card">

                  <div className="air-rec-top">

                    <div className="air-rec-icon">
                      <BatteryCharging size={20} />
                    </div>

                    <div>

                      <div className="air-rec-label">
                        Recommended Battery Bank
                      </div>

                      <div className="air-rec-value">
                        {batteryVoltage}V{" "}
                        {formatNumber(
                          recommendedBattery
                        )}Ah
                      </div>

                    </div>

                  </div>

                  <div className="air-rec-desc">

                    Recommended configuration:

                    <strong>
                      {" "}
                      {formatNumber(
                        actualBatteryCount
                      )} × 12V{" "}
                      {formatNumber(
                        recommendedBattery
                      )}Ah
                    </strong>

                    <br /><br />

                    Bank configuration:

                    <strong>
                      {" "}
                      {batteryConfiguration}
                    </strong>

                  </div>

                </div>

                {/* =================================================
                    SOLAR
                ================================================= */}

                <div
                  className={
                    "air-rec-card " +
                    (
                      recommendedSolar > 0
                        ? "air-solar"
                        : ""
                    )
                  }
                >

                  <div className="air-rec-top">

                    <div className="air-rec-icon">
                      <Sun size={20} />
                    </div>

                    <div>

                      <div className="air-rec-label">
                        Solar Panel System
                      </div>

                      <div className="air-rec-value">

                        {recommendedSolar > 0
                          ? `${formatNumber(
                              recommendedSolar
                            )} W`
                          : "Optional"}

                      </div>

                    </div>

                  </div>

                  <div className="air-rec-desc">

                    {recommendedSolar > 0

                      ? (
                        <>
                          Estimated requirement:
                          <strong>
                            {" "}
                            {formatNumber(
                              Math.ceil(
                                solarRequired
                              )
                            )}W
                          </strong>

                          <br /><br />

                          Using approximately{" "}
                          <strong>
                            {panelCount} × 550W
                          </strong>{" "}
                          panels.

                          <br /><br />

                          Approx. MPPT current:
                          <strong>
                            {" "}
                            {formatNumber(
                              Math.ceil(
                                estimatedChargeCurrent
                              )
                            )}A
                          </strong>
                        </>
                      )

                      : (
                        "You selected Inverter + Battery, so solar is optional for this recommendation."
                      )

                    }

                  </div>

                </div>

                {/* =================================================
                    BACKUP ENERGY
                ================================================= */}

                <div className="air-rec-card">

                  <div className="air-rec-top">

                    <div className="air-rec-icon">
                      <Clock3 size={20} />
                    </div>

                    <div>

                      <div className="air-rec-label">
                        Backup Energy
                      </div>

                      <div className="air-rec-value">
                        {formatNumber(
                          estimatedEnergy
                        )} Wh
                      </div>

                    </div>

                  </div>

                  <div className="air-rec-desc">

                    Your estimated load is{" "}
                    <strong>
                      {formatNumber(totalLoad)}W
                    </strong>{" "}
                    for{" "}
                    <strong>
                      {formatNumber(backupHours)} hours
                    </strong>
                    .

                    <br /><br />

                    Estimated battery energy requirement:
                    <strong>
                      {" "}
                      {formatNumber(
                        Math.ceil(
                          requiredBatteryEnergyWh
                        )
                      )} Wh
                    </strong>

                  </div>

                </div>

              </div>

              {/* =================================================
                  DETAILS
              ================================================= */}

              <div className="air-details">

                <div className="air-detail">

                  <div className="air-detail-label">
                    Usage Location
                  </div>

                  <div className="air-detail-value">
                    <PlaceIcon
                      size={14}
                      style={{
                        verticalAlign: "middle",
                        marginRight: 5,
                      }}
                    />

                    {placeLabels[
                      selectedPlace
                    ] || "Not specified"}
                  </div>

                </div>

                <div className="air-detail">

                  <div className="air-detail-label">
                    Preferred System
                  </div>

                  <div className="air-detail-value">
                    {systemLabel}
                  </div>

                </div>

                <div className="air-detail">

                  <div className="air-detail-label">
                    Load Safety
                  </div>

                  <div className="air-detail-value">
                    {formatNumber(
                      Math.ceil(
                        loadWithSafety
                      )
                    )} W
                  </div>

                </div>

                <div className="air-detail">

                  <div className="air-detail-label">
                    Required VA
                  </div>

                  <div className="air-detail-value">
                    {formatNumber(
                      Math.ceil(requiredVA)
                    )} VA
                  </div>

                </div>

                <div className="air-detail">

                  <div className="air-detail-label">
                    Battery Bank
                  </div>

                  <div className="air-detail-value">
                    {batteryVoltage}V{" "}
                    {formatNumber(
                      actualBankAh
                    )}Ah
                  </div>

                </div>

                <div className="air-detail">

                  <div className="air-detail-label">
                    Actual Bank Energy
                  </div>

                  <div className="air-detail-value">
                    {formatNumber(
                      actualBatteryBankWh
                    )} Wh
                  </div>

                </div>

              </div>

              {/* =================================================
                  APPLIANCES
              ================================================= */}

              {savedAppliances.length > 0 && (

                <div className="air-appliance-section">

                  <h3 className="air-appliance-section-title">
                    Selected Appliances
                  </h3>

                  <div className="air-appliance-grid">

                    {savedAppliances.map(
                      (appliance) => (

                        <div
                          key={appliance.id}
                          className="air-appliance"
                        >

                          <div>

                            <div className="air-appliance-name">
                              <Package
                                size={13}
                                style={{
                                  verticalAlign:
                                    "middle",
                                  marginRight: 5,
                                }}
                              />

                              {appliance.name}
                            </div>

                            <div className="air-appliance-meta">
                              {appliance.quantity} ×{" "}
                              {appliance.watt}W
                            </div>

                          </div>

                          <div className="air-appliance-total">
                            {formatNumber(
                              appliance.totalWatt
                            )}W
                          </div>

                        </div>

                      )
                    )}

                  </div>

                </div>

              )}

              {/* =================================================
                  PRICE
              ================================================= */}

              <div className="air-price">

                <div className="air-price-label">
                  Estimated System Price Range
                </div>

                <div className="air-price-value">

                  {formatCurrency(
                    priceLow
                  )}

                  {" – "}

                  {formatCurrency(
                    priceHigh
                  )}

                </div>

                <div className="air-price-note">

                  Planning estimate only. Actual price can
                  vary based on brand, battery chemistry,
                  inverter technology, solar panel brand,
                  installation, mounting, wiring, warranty,
                  accessories, and current market prices.

                </div>

              </div>

              {/* =================================================
                  CHECKS
              ================================================= */}

              <div className="air-checks">

                <div className="air-check">
                  <CheckCircle2 size={16} />
                  25% load safety margin included
                </div>

                <div className="air-check">
                  <CheckCircle2 size={16} />
                  0.8 power factor used for VA planning
                </div>

                <div className="air-check">
                  <CheckCircle2 size={16} />
                  90% inverter efficiency considered
                </div>

                <div className="air-check">
                  <CheckCircle2 size={16} />
                  80% usable battery capacity considered
                </div>

                <div className="air-check">
                  <CheckCircle2 size={16} />
                  {systemType === "solar"
                    ? "Solar + battery system selected"
                    : "Inverter + battery system selected"}
                </div>

                <div className="air-check">
                  <CheckCircle2 size={16} />
                  Designed for{" "}
                  {placeLabels[
                    selectedPlace
                  ] || "selected location"}
                </div>

              </div>

              {/* =================================================
                  ACTIONS
              ================================================= */}

              <div className="air-actions">

                <button
                  type="button"
                  className="air-action air-action-secondary"
                  onClick={() =>
                    navigate(
                      "/ai-recommendation"
                    )
                  }
                >
                  <RefreshCw size={16} />
                  Modify Requirements
                </button>

                <button
                  type="button"
                  className="air-action air-action-primary"
                  onClick={() =>
                    navigate(
                      "/ai-recommendation"
                    )
                  }
                >
                  <ArrowLeft size={16} />
                  Back to AI View
                </button>

              </div>

            </div>

          </section>

        )}

      </main>

      <div style={{ height: "60px" }} />

    </div>
  );
}