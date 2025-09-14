"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Fingerprint, Smartphone, Key, AlertCircle, Lock } from "lucide-react";
import { authAPI, generateKeyPair } from "@/utils/api";

const trackAuthEvent = (type, email, riskScore = 0, success = true) => {
  const events = JSON.parse(localStorage.getItem("authEvents") || "[]");
  const newEvent = {
    type,
    email,
    riskScore,
    success,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    location: "Lagos, Nigeria", // Default location
  };

  events.push(newEvent);
  // Keep only last 50 events to prevent localStorage bloat
  if (events.length > 50) {
    events.splice(0, events.length - 50);
  }

  localStorage.setItem("authEvents", JSON.stringify(events));
  console.log("[v0] Tracked auth event:", newEvent);
};

export function UserLogin({
  onAuthenticate,
  onSwitchToAdmin,
  onShowOTP,
  onShowBlocked,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [usePasswordless, setUsePasswordless] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      console.log("[v0] Starting login process for:", email);

      const deviceId =
        localStorage.getItem(`device_${email}`) || "web_device_" + Date.now();

      const keyPairData = localStorage.getItem(`keyPair_${email}`);
      if (!keyPairData) {
        setError("No key pair found. Please sign up first.");
        setIsLoading(false);
        return;
      }

      const keyPair = JSON.parse(keyPairData);

      const response = await authAPI.loginWithPassword(
        email,
        password,
        deviceId,
        keyPair.privateKeyJwk
      );
      console.log("[v0] Login response:", response.data);

      if (response.data.success) {
        trackAuthEvent("login", email, response.data.risk_score || 15, true);

        localStorage.setItem("jwt", response.data.jwt);
        localStorage.setItem("userEmail", email);
        onAuthenticate(response.data.risk_score || 15, "success");
      } else if (response.data.stepup_required) {
        trackAuthEvent("login", email, response.data.risk_score || 45, false);
        onShowOTP(email, response.data.correlation_id);
      }
    } catch (error) {
      console.error("[v0] Login error:", error);

      if (error.response?.status === 403) {
        trackAuthEvent("blocked", email, 85, false);
        onShowBlocked(error.response.data.detail?.correlation_id);
      } else {
        trackAuthEvent("login", email, 0, false);

        let errorMessage = "Login failed. Please try again.";

        if (error.response?.data?.detail) {
          if (typeof error.response.data.detail === "string") {
            errorMessage = error.response.data.detail;
          } else if (error.response.data.detail.message) {
            errorMessage = error.response.data.detail.message;
          }
        }

        setError(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordlessLogin = async () => {
    if (!email) return;

    setIsLoading(true);
    setError("");

    try {
      const deviceId = localStorage.getItem(`device_${email}`);
      const keyPairData = localStorage.getItem(`keyPair_${email}`);

      if (!deviceId || !keyPairData) {
        setError(
          "Device not registered. Please sign up first or use password login."
        );
        setIsLoading(false);
        return;
      }

      const keyPair = JSON.parse(keyPairData);

      const response = await authAPI.loginWithKey(
        email,
        deviceId,
        keyPair.privateKeyJwk
      );

      if (response.data.success) {
        trackAuthEvent("login", email, response.data.risk_score, true);

        localStorage.setItem("jwt", response.data.jwt);
        localStorage.setItem("userEmail", email);
        onAuthenticate(response.data.risk_score, "success");
      } else if (response.data.stepup_required) {
        trackAuthEvent("login", email, response.data.risk_score || 45, false);
        onShowOTP(email, response.data.correlation_id);
      }
    } catch (error) {
      console.error("Login error:", error);

      if (error.response?.status === 403) {
        trackAuthEvent("blocked", email, 85, false);
        onShowBlocked(error.response.data.detail?.correlation_id);
      } else {
        trackAuthEvent("login", email, 0, false);
        setError(
          error.response?.data?.detail?.message ||
            "Login failed. Please try again."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!email || !password) return;

    setIsLoading(true);
    setError("");

    try {
      console.log("[v0] Starting signup process for:", email);

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setError("Please enter a valid email address");
        setIsLoading(false);
        return;
      }

      if (password.length < 6) {
        setError("Password must be at least 6 characters long");
        setIsLoading(false);
        return;
      }

      console.log("[v0] Sending signup request...");
      const response = await authAPI.signup(email, password);
      console.log("[v0] Signup response:", response.data);

      if (response.data.success) {
        trackAuthEvent("signup", email, 20, true);

        console.log("[v0] Signup successful, generating key pair...");
        const { publicKeyPem, privateKeyJwk } = await generateKeyPair();

        localStorage.setItem(
          `keyPair_${email}`,
          JSON.stringify({ privateKeyJwk, publicKeyPem })
        );
        localStorage.setItem(`publicKey_${email}`, publicKeyPem);
        localStorage.setItem(
          `enrollToken_${email}`,
          response.data.enroll_token
        );

        console.log("[v0] Key pair generated and stored, showing OTP modal...");
        onShowOTP(email, response.data.correlation_id, true);
      }
    } catch (error) {
      console.error("[v0] Signup error:", error);
      console.error("[v0] Error response:", error.response?.data);
      console.error("[v0] Error status:", error.response?.status);
      console.error("[v0] Error headers:", error.response?.headers);

      trackAuthEvent("signup", email, 0, false);

      let errorMessage = "Signup failed. Please try again.";

      if (error.response?.data?.detail) {
        if (typeof error.response.data.detail === "string") {
          errorMessage = error.response.data.detail;
        } else if (error.response.data.detail.message) {
          errorMessage = error.response.data.detail.message;
        } else if (error.response.data.detail.code) {
          switch (error.response.data.detail.code) {
            case "duplicate_email":
              errorMessage =
                "Email already registered. Please try logging in instead.";
              break;
            case "missing_fields":
              errorMessage = "Please fill in all required fields.";
              break;
            default:
              errorMessage = `Error: ${error.response.data.detail.code}`;
          }
        }
      } else if (error.response?.status === 500) {
        errorMessage = "Server error. Please try again later.";
      } else if (error.response?.status === 400) {
        errorMessage = "Invalid request. Please check your input.";
      } else if (error.code === "NETWORK_ERROR" || !error.response) {
        errorMessage = "Network error. Please check your connection.";
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-slate-100 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
              <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">ALATSHIELD</h1>
          </div>
          <p className="text-slate-600">
            {" "}
            Secure Banking Authentication Platform{" "}
          </p>
        </div>

        <Card className="border-0 shadow-xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-xl">
              {isSignup ? "Create Account" : "Welcome Back"}
            </CardTitle>
            <CardDescription>
              {isSignup
                ? "Sign up for secure authentication"
                : usePasswordless
                ? "Enter your email to sign in without a password"
                : "Enter your credentials to sign in securely"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-lg">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12"
              />
            </div>

            {(isSignup || !usePasswordless) && (
              <div className="space-y-2">
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12"
                />
              </div>
            )}

            <Button
              onClick={
                isSignup
                  ? handleSignup
                  : usePasswordless
                  ? handlePasswordlessLogin
                  : handleLogin
              }
              disabled={
                !email ||
                (!usePasswordless && !isSignup && !password) ||
                (isSignup && !password) ||
                isLoading
              }
              className="w-full h-12 bg-emerald-600 hover:bg-emerald-700"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>
                    {isSignup ? "Creating Account..." : "Authenticating..."}
                  </span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  {usePasswordless ? (
                    <Fingerprint className="h-4 w-4" />
                  ) : (
                    <Lock className="h-4 w-4" />
                  )}
                  <span>
                    {isSignup
                      ? "Sign Up Securely"
                      : usePasswordless
                      ? "Sign In Passwordless"
                      : "Sign In"}
                  </span>
                </div>
              )}
            </Button>

            {!isSignup && (
              <div className="text-center">
                <button
                  onClick={() => {
                    setUsePasswordless(!usePasswordless);
                    setError("");
                    setPassword("");
                  }}
                  className="text-sm text-emerald-600 hover:text-emerald-700 underline"
                >
                  {usePasswordless
                    ? "Use Password Instead"
                    : "Use Passwordless Login"}
                </button>
              </div>
            )}

            <div className="text-center">
              <button
                onClick={() => {
                  setIsSignup(!isSignup);
                  setError("");
                  setPassword("");
                  setUsePasswordless(false);
                }}
                className="text-sm text-emerald-600 hover:text-emerald-700 underline"
              >
                {isSignup
                  ? "Already have an account? Sign In"
                  : "Don't have an account? Sign Up"}
              </button>
            </div>

            <div className="space-y-3 pt-4">
              <div className="text-xs text-center text-slate-500">
                Secured with biometric authentication
              </div>

              <div className="flex justify-center space-x-6 text-slate-400">
                <Smartphone className="h-5 w-5" />
                <Fingerprint className="h-5 w-5" />
                <Key className="h-5 w-5" />
              </div>
            </div>

            <div className="pt-4 text-center">
              <button
                onClick={onSwitchToAdmin}
                className="text-sm text-emerald-600 hover:text-emerald-700 underline"
              >
                Admin Login
              </button>
            </div>
          </CardContent>
        </Card>

        <div className="text-center text-xs text-slate-500">
          Protected by ALATSHIELD's risk-based authentication
        </div>
      </div>
    </div>
  );
}
