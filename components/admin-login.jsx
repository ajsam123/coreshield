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
import {Shield, Lock, UserCheck } from "lucide-react";

const trackAuthEvent = (type, email, riskScore = 0, success = true) => {
  const events = JSON.parse(localStorage.getItem("authEvents") || "[]");
  const newEvent = {
    type,
    email,
    riskScore,
    success,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    location: "Lagos, Nigeria",
  };

  events.push(newEvent);
  if (events.length > 50) {
    events.splice(0, events.length - 50);
  }

  localStorage.setItem("authEvents", JSON.stringify(events));
  console.log("[v0] Tracked auth event:", newEvent);
};

export function AdminLogin({ onAuthenticate, onSwitchToUser }) {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleAdminLogin = async () => {
    setIsLoading(true);

    // Simulate admin authentication with lower risk
    setTimeout(() => {
      const riskScore = Math.floor(Math.random() * 40); // Admins typically have lower risk

      trackAuthEvent("login", credentials.email, riskScore, true);

      setIsLoading(false);
      onAuthenticate(riskScore);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <Shield className="h-8 w-8 text-emerald-400" />
            <h1 className="text-2xl font-bold text-white">Coreshield</h1>
          </div>
          <p className="text-slate-300">Administrator Access</p>
        </div>

        <Card className="border-slate-700 bg-slate-800/50 backdrop-blur">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-xl text-white">Admin Portal</CardTitle>
            <CardDescription className="text-slate-300">
              Secure access to system administration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Admin email"
                value={credentials.email}
                onChange={(e) =>
                  setCredentials({ ...credentials, email: e.target.value })
                }
                className="h-12 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              />
              <Input
                type="password"
                placeholder="Admin password"
                value={credentials.password}
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
                className="h-12 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              />
            </div>

            <Button
              onClick={handleAdminLogin}
              disabled={
                !credentials.email || !credentials.password || isLoading
              }
              className="w-full h-12 bg-emerald-600 hover:bg-emerald-700"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Verifying...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Lock className="h-4 w-4" />
                  <span>Access Admin Panel</span>
                </div>
              )}
            </Button>

            <div className="pt-4 text-center">
              <button
                onClick={onSwitchToUser}
                className="text-sm text-emerald-400 hover:text-emerald-300 underline"
              >
                User Login
              </button>
            </div>
          </CardContent>
        </Card>

        <div className="text-center text-xs text-slate-400">
          <UserCheck className="h-4 w-4 inline mr-1" />
          Enhanced security for administrative access
        </div>
      </div>
    </div>
  );
}
