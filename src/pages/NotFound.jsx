import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Home,
  ArrowLeft,
  ArrowRight,
  MapPin,
  AlertTriangle,
} from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage } from "../contexts/LangContext";

const NotFound = () => {
  const { darkMode } = useTheme();
  const { isRTL } = useLanguage();
  const { t } = useTranslation();

  const dir = isRTL ? "rtl" : "ltr";

  return (
    <div
      dir={dir}
      className="nf-root"
      style={{
        minHeight: "100dvh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "clamp(0px, 2vw, 2rem)",
        transition: "background-color 0.5s ease",
        overflow: "hidden",
        padding: "clamp(12px, 3vw, 24px)",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      {/* Ambient Background Glows */}
      <div
        style={{
          position: "absolute",
          top: "-15%",
          left: "-15%",
          width: "clamp(260px, 55vw, 600px)",
          height: "clamp(260px, 55vw, 600px)",
          borderRadius: "50%",
          background: darkMode
            ? "radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(34,197,94,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-15%",
          right: "-15%",
          width: "clamp(220px, 48vw, 500px)",
          height: "clamp(220px, 48vw, 500px)",
          borderRadius: "50%",
          background: darkMode
            ? "radial-gradient(circle, rgba(239,68,68,0.04) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(239,68,68,0.03) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Main Container */}
      <div className="nf-container">
        <div className="nf-grid">
          {/* Illustration Side */}
          <div className="nf-illustration-col">
            <div className="nf-illustration-box">
              {/* Giant 404 Shadow Text */}
              <div
                className="nf-watermark"
                style={{
                  color: darkMode
                    ? "rgba(34,197,94,0.04)"
                    : "rgba(34,197,94,0.05)",
                }}
              >
                404
              </div>

              {/* Motorcycle Illustration */}
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  width: "85%",
                  maxWidth: "300px",
                }}
              >
                <svg
                  viewBox="0 0 220 160"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    filter: darkMode
                      ? "drop-shadow(0 16px 24px rgba(0,0,0,0.4))"
                      : "drop-shadow(0 16px 24px rgba(0,0,0,0.08))",
                  }}
                >
                  {/* Ground Shadow */}
                  <ellipse
                    cx="110"
                    cy="148"
                    rx="85"
                    ry="4"
                    fill={darkMode ? "rgba(0,0,0,0.4)" : "rgba(0,0,0,0.08)"}
                  />

                  {/* Kickstand */}
                  <path
                    d="M110 108 L102 148"
                    stroke="var(--text-secondary)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M96 148 L108 148"
                    stroke="var(--text-secondary)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Skid Marks */}
                  <path
                    d="M8 144 L58 144"
                    stroke={
                      darkMode ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"
                    }
                    strokeWidth="3"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 150 L54 150"
                    stroke={
                      darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)"
                    }
                    strokeWidth="2"
                    strokeDasharray="4 6"
                    strokeLinecap="round"
                  />

                  {/* Rear Wheel */}
                  <circle
                    cx="58"
                    cy="128"
                    r="18"
                    stroke="var(--text-primary)"
                    strokeWidth="2"
                    fill="none"
                    opacity="0.3"
                  />
                  <circle
                    cx="58"
                    cy="128"
                    r="16"
                    stroke="var(--text-secondary)"
                    strokeWidth="10"
                    fill="none"
                  />
                  <circle
                    cx="58"
                    cy="128"
                    r="9"
                    fill="var(--bg-secondary)"
                    stroke="var(--border-default)"
                    strokeWidth="1.5"
                  />
                  <circle cx="58" cy="128" r="3" fill="var(--text-secondary)" />

                  {/* Rear Swingarm */}
                  <line
                    x1="58"
                    y1="128"
                    x2="78"
                    y2="88"
                    stroke="var(--text-tertiary)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  {/* Front Wheel */}
                  <circle
                    cx="168"
                    cy="128"
                    r="18"
                    stroke="var(--text-primary)"
                    strokeWidth="2"
                    fill="none"
                    opacity="0.3"
                  />
                  <circle
                    cx="168"
                    cy="128"
                    r="16"
                    stroke="var(--text-secondary)"
                    strokeWidth="10"
                    fill="none"
                  />
                  <circle
                    cx="168"
                    cy="128"
                    r="9"
                    fill="var(--bg-secondary)"
                    stroke="var(--border-default)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="168"
                    cy="128"
                    r="3"
                    fill="var(--text-secondary)"
                  />

                  {/* Front Fork */}
                  <line
                    x1="168"
                    y1="128"
                    x2="154"
                    y2="62"
                    stroke="var(--text-tertiary)"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />

                  {/* Chassis - Lower Engine Casing */}
                  <path
                    d="M100 88 L115 104 L140 104 L154 72"
                    stroke="var(--text-tertiary)"
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />

                  {/* Chassis - Main Body */}
                  <path
                    d="M62 88 L100 88 L115 104 L140 104 L158 62"
                    stroke="var(--text-primary)"
                    strokeWidth="24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />

                  {/* Front Fender */}
                  <path
                    d="M148 104 Q168 90 184 114"
                    stroke="var(--text-primary)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Delivery Box Rack */}
                  <line
                    x1="40"
                    y1="88"
                    x2="68"
                    y2="88"
                    stroke="var(--text-tertiary)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  {/* Delivery Box */}
                  <rect
                    x="24"
                    y="30"
                    width="44"
                    height="48"
                    rx="6"
                    fill="var(--accent-500)"
                  />
                  <rect
                    x="24"
                    y="30"
                    width="44"
                    height="48"
                    rx="6"
                    fill="var(--accent-500)"
                    opacity="0.15"
                  />
                  <path
                    d="M22 40 L70 40"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <rect
                    x="36"
                    y="52"
                    width="20"
                    height="6"
                    rx="3"
                    fill="rgba(255,255,255,0.8)"
                  />

                  {/* Seat */}
                  <line
                    x1="68"
                    y1="70"
                    x2="104"
                    y2="70"
                    stroke="var(--text-primary)"
                    strokeWidth="14"
                    strokeLinecap="round"
                    opacity="0.8"
                  />

                  {/* Handlebars */}
                  <line
                    x1="158"
                    y1="62"
                    x2="148"
                    y2="52"
                    stroke="var(--text-primary)"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <circle cx="148" cy="52" r="6" fill="var(--accent-500)" />

                  {/* Tail Light */}
                  <circle cx="46" cy="88" r="5" fill="#ef4444" opacity="0.9" />

                  {/* Headlight Housing */}
                  <path
                    d="M156 62 L166 66 L164 76 L154 72 Z"
                    fill="var(--text-primary)"
                    strokeLinejoin="round"
                  />

                  {/* Headlight Bulb */}
                  <path
                    d="M164 64 Q170 70 162 74"
                    stroke="#fef08a"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.8"
                  />

                  {/* Headlight Beam */}
                  <path
                    d="M172 66 L192 62 L192 76 Z"
                    fill="#fef08a"
                    opacity="0.08"
                  />
                </svg>
              </div>

              {/* Floating Map Pins */}
              <div
                style={{
                  position: "absolute",
                  top: "2%",
                  left: "12%",
                  animation: "floatUpDown 4s ease-in-out infinite",
                  zIndex: 3,
                }}
              >
                <MapPin
                  size={22}
                  color="#ef4444"
                  fill="rgba(239,68,68,0.15)"
                  strokeWidth={2}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  top: "32%",
                  right: "10%",
                  animation: "floatUpDown 3.5s ease-in-out infinite",
                  animationDelay: "0.5s",
                  zIndex: 3,
                }}
              >
                <MapPin
                  size={18}
                  color="var(--accent-500)"
                  fill="rgba(34,197,94,0.15)"
                  strokeWidth={2}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "32%",
                  left: "6%",
                  animation: "floatUpDown 3s ease-in-out infinite",
                  animationDelay: "1s",
                  zIndex: 3,
                }}
              >
                <AlertTriangle
                  size={18}
                  color="#f59e0b"
                  fill="rgba(245,158,11,0.15)"
                  strokeWidth={2}
                />
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="nf-content-col">
            {/* Title */}
            <h1
              className="nf-title"
              style={{
                color: darkMode ? "#ffffff" : "#09090b",
                letterSpacing: isRTL ? "0" : "-0.03em",
              }}
            >
              {t("notFound.title")}
            </h1>

            {/* Subtitle */}
            <p
              className="nf-subtitle"
              style={{
                color: darkMode ? "#d4d4d8" : "#3f3f46",
              }}
            >
              {t("notFound.subtitle")}
            </p>

            {/* Description */}
            <p
              className="nf-description"
              style={{
                color: darkMode ? "#a1a1aa" : "#71717a",
              }}
            >
              {t("notFound.description")}
            </p>

            {/* Action Buttons */}
            <div className="nf-actions" style={{ direction: dir }}>
              <button
                type="button"
                className="nf-btn"
                onClick={() => window.history.back()}
                style={{
                  backgroundColor: darkMode
                    ? "rgba(255,255,255,0.05)"
                    : "#ffffff",
                  color: darkMode ? "#e4e4e7" : "#3f3f46",
                  border: darkMode
                    ? "1px solid rgba(255,255,255,0.1)"
                    : "1px solid rgba(0,0,0,0.08)",
                  boxShadow: darkMode ? "none" : "0 4px 12px rgba(0,0,0,0.03)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.backgroundColor = darkMode
                    ? "rgba(255,255,255,0.08)"
                    : "#fafafa";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.backgroundColor = darkMode
                    ? "rgba(255,255,255,0.05)"
                    : "#ffffff";
                }}
              >
                {isRTL ? (
                  <ArrowRight size={18} strokeWidth={2.5} />
                ) : (
                  <ArrowLeft size={18} strokeWidth={2.5} />
                )}
                <span>{t("notFound.goBack")}</span>
              </button>

              <Link
                to="/"
                className="nf-btn"
                style={{
                  backgroundColor: "var(--accent-500, #22c55e)",
                  color: "#ffffff",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = darkMode
                    ? "0 12px 24px -6px rgba(34,197,94,0.4)"
                    : "0 12px 24px -6px rgba(34,197,94,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Home size={18} style={{ flexShrink: 0 }} strokeWidth={2.5} />
                <span>{t("notFound.backHome")}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive & Ambient Styles */}
      <style>
        {`
          .nf-root *,
          .nf-root *::before,
          .nf-root *::after {
            box-sizing: border-box;
          }

          .nf-container {
            position: relative;
            width: 100%;
            max-width: 1100px;
            margin: 0 auto;
            padding: clamp(20px, 4vw, 48px) clamp(12px, 3vw, 24px);
            z-index: 10;
          }

          .nf-grid {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: clamp(28px, 5vw, 56px);
            align-items: center;
          }

          .nf-illustration-col {
            display: flex;
            justify-content: center;
            width: 100%;
            min-width: 0;
          }

          .nf-illustration-box {
            position: relative;
            width: 100%;
            max-width: clamp(230px, 72vw, 360px);
            aspect-ratio: 1 / 1;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .nf-watermark {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: clamp(96px, 22vw, 190px);
            font-weight: 900;
            line-height: 1;
            letter-spacing: -6px;
            user-select: none;
            pointer-events: none;
            font-family: system-ui, -apple-system, sans-serif;
            white-space: nowrap;
          }

          .nf-content-col {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            min-width: 0;
            width: 100%;
          }

          .nf-title {
            font-size: clamp(30px, 5.5vw, 64px);
            font-weight: 800;
            line-height: 1.1;
            margin: 0 0 clamp(10px, 2vw, 16px) 0;
            max-width: 100%;
            overflow-wrap: anywhere;
            word-break: break-word;
          }

          .nf-subtitle {
            font-size: clamp(16px, 2.2vw, 22px);
            font-weight: 700;
            line-height: 1.4;
            margin: 0 0 clamp(8px, 1.5vw, 12px) 0;
            max-width: 100%;
            overflow-wrap: break-word;
          }

          .nf-description {
            font-size: clamp(14px, 1.6vw, 15px);
            line-height: 1.7;
            margin: 0 0 clamp(24px, 4vw, 40px) 0;
            max-width: 440px;
            width: 100%;
            font-weight: 400;
            overflow-wrap: break-word;
          }

          .nf-actions {
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
            width: 100%;
            max-width: 440px;
            justify-content: center;
          }

          .nf-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: clamp(13px, 2.4vw, 16px) clamp(18px, 3vw, 32px);
            border-radius: 16px;
            font-size: clamp(14px, 1.5vw, 15px);
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
            flex: 1 1 160px;
            min-width: min(160px, 100%);
            white-space: nowrap;
          }

          @media (min-width: 768px) {
            .nf-grid {
              grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            }

            .nf-content-col {
              align-items: flex-start;
              text-align: start;
            }

            .nf-actions {
              justify-content: flex-start;
            }
          }

          @keyframes floatUpDown {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-16px) scale(1.05); }
          }

          @media (prefers-reduced-motion: reduce) {
            .nf-illustration-box div {
              animation: none !important;
            }
            .nf-btn {
              transition: none !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default NotFound;