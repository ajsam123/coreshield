"use client";

import { useState, useEffect } from "react";
import { UserLogin } from "@/components/user-login";
import { AdminLogin } from "@/components/admin-login";
import { UserDashboard } from "@/components/user-dashboard";
import { AdminDashboard } from "@/components/admin-dashboard";
import { AlertsPage } from "@/components/alerts-page";
import { OTPModal } from "@/components/otp-modal";
import { BlockedScreen } from "@/components/blocked-screen";

export default function CoreshieldApp() {
  const [currentView, setCurrentView] = useState("user-login");
  const [userType, setUserType] = useState(null);
  const [showOTP, setShowOTP] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [riskScore, setRiskScore] = useState(0);
  const [otpData, setOtpData] = useState({
    email: "",
    correlationId: "",
    isSignup: false,
  });
  const [blockedData, setBlockedData] = useState({
    correlationId: "",
    riskScore: 100,
    email: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (token) {
      setCurrentView("user-dashboard");
      setUserType("user");
    }
  }, []);

  const handleAuthentication = (risk, type, status = "success") => {
    setRiskScore(risk);
    setUserType(type);

    if (status === "signup_complete") {
      setShowOTP(false);
      setCurrentView("user-dashboard");
    } else if (risk >= 61) {
      setIsBlocked(true);
    } else if (risk >= 31) {
      setShowOTP(true);
    } else {
      setCurrentView(type === "admin" ? "admin-dashboard" : "user-dashboard");
    }
  };

  const handleShowOTP = (email, correlationId, isSignup = false) => {
    setOtpData({ email, correlationId, isSignup });
    setShowOTP(true);
  };

  const handleShowBlocked = (correlationId, riskScore = 100, email = "") => {
    setBlockedData({ correlationId, riskScore, email });
    setIsBlocked(true);
  };

  const handleOTPSuccess = (status) => {
    if (status === "signup_complete") {
      handleAuthentication(0, "user", "signup_complete");
    } else {
      setShowOTP(false);
      setCurrentView(
        userType === "admin" ? "admin-dashboard" : "user-dashboard"
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("jwt");

    setCurrentView("user-login");
    setUserType(null);
    setRiskScore(0);
    setIsBlocked(false);
    setShowOTP(false);
    setOtpData({ email: "", correlationId: "", isSignup: false });
    setBlockedData({ correlationId: "", riskScore: 100, email: "" });
  };

  if (isBlocked) {
    return (
      <BlockedScreen
        onRetry={() => setIsBlocked(false)}
        correlationId={blockedData.correlationId}
        riskScore={blockedData.riskScore}
        email={blockedData.email}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {currentView === "user-login" && (
        <UserLogin
          onAuthenticate={(risk) => handleAuthentication(risk, "user")}
          onSwitchToAdmin={() => setCurrentView("admin-login")}
          onShowOTP={handleShowOTP}
          onShowBlocked={handleShowBlocked}
        />
      )}

      {currentView === "admin-login" && (
        <AdminLogin
          onAuthenticate={(risk) => handleAuthentication(risk, "admin")}
          onSwitchToUser={() => setCurrentView("user-login")}
        />
      )}

      {currentView === "user-dashboard" && (
        <UserDashboard
          onLogout={handleLogout}
          riskScore={riskScore}
          email={otpData.email}
        />
      )}

      {currentView === "admin-dashboard" && (
        <AdminDashboard
          onLogout={handleLogout}
          onViewAlerts={() => setCurrentView("alerts")}
        />
      )}

      {currentView === "alerts" && (
        <AlertsPage
          onBack={() => setCurrentView("admin-dashboard")}
          onLogout={handleLogout}
        />
      )}

      {showOTP && (
        <OTPModal
          onSuccess={handleOTPSuccess}
          onCancel={() => setShowOTP(false)}
          riskScore={riskScore}
          email={otpData.email}
          correlationId={otpData.correlationId}
          isSignup={otpData.isSignup}
        />
      )}
    </div>
  );
}
