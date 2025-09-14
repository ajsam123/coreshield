"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Smartphone,
  MapPin,
  LogOut,
  CheckCircle,
  AlertCircle,
  CreditCard,
  DollarSign,
  Users,
  FileText,
  Settings,
  User,
} from "lucide-react";

export function UserDashboard({ onLogout, riskScore, email }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [userEmail, setUserEmail] = useState(email || "user@example.com");
  const [sessionStartTime] = useState(new Date());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState({
    trustedDevices: 0,
    knownLocations: 0,
    currentLocation: "Unknown",
  });

  const [bankData, setBankData] = useState({
    totalCustomers: 1247,
    activeAccounts: 892,
    pendingTransactions: 23,
    dailyVolume: 2450000,
    alerts: 7,
  });

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail") || email;
    if (storedEmail) {
      setUserEmail(storedEmail);
    }

    const deviceCount = Object.keys(localStorage).filter(
      (key) => key.startsWith("device_") && localStorage.getItem(key)
    ).length;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setDeviceInfo((prev) => ({
            ...prev,
            trustedDevices: deviceCount,
            knownLocations: 2,
            currentLocation: "Current Location",
          }));
        },
        () => {
          setDeviceInfo((prev) => ({
            ...prev,
            trustedDevices: deviceCount,
            knownLocations: 2,
            currentLocation: "Lagos, Nigeria",
          }));
        }
      );
    }
  }, [email]);

  const getSessionTime = () => {
    const now = new Date();
    const diff = Math.floor((now - sessionStartTime) / 1000 / 60); // minutes
    if (diff < 60) return `${diff}m`;
    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;
    return `${hours}h ${minutes}m`;
  };

  const getRiskLevel = (score) => {
    if (score <= 30)
      return {
        level: "Low",
        color: "bg-green-100 text-green-800",
        icon: CheckCircle,
      };
    if (score <= 60)
      return {
        level: "Medium",
        color: "bg-yellow-100 text-yellow-800",
        icon: AlertCircle,
      };
    return {
      level: "High",
      color: "bg-red-100 text-red-800",
      icon: AlertCircle,
    };
  };

  const risk = getRiskLevel(riskScore);
  const RiskIcon = risk.icon;

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("userEmail");
    onLogout();
  };

  const navItems = [
    { id: "overview", label: "Overview", icon: CreditCard },
    { id: "customers", label: "Customers", icon: Users },
    { id: "transactions", label: "Transactions", icon: DollarSign },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "security", label: "Security Info", icon: Shield },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1 rounded-lg hover:bg-muted"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <Shield className="h-6 w-6 text-emerald-600" />
            <h1 className="text-lg font-semibold hidden sm:block">
              ALATSHIELD Workstation
            </h1>
            <h1 className="text-lg font-semibold sm:hidden">ALATSHIELD</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span className="text-sm text-muted-foreground hidden md:block">
                {userEmail}
              </span>
            </div>
            <Button onClick={handleLogout} variant="ghost" size="sm">
              <LogOut className="h-4 w-4 md:mr-2" />
              <span className="hidden md:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex relative">
        <aside
          className={`
          fixed md:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border min-h-screen transform transition-transform duration-200 ease-in-out
          ${
            isMobileMenuOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
        >
          <nav className="p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false); // Close mobile menu on selection
                  }}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? "bg-emerald-100 text-emerald-700"
                      : "hover:bg-muted text-muted-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        <main className="overflow-auto flex-1 p-4 md:p-6 md:ml-0">
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl md:text-2xl font-bold">
                {activeTab === "security"
                  ? "Security Information"
                  : "Bank Operations Dashboard"}
              </h2>
              <p className="text-muted-foreground text-sm md:text-base">
                {activeTab === "security"
                  ? "Your personal security overview and authentication status"
                  : "Manage customer accounts, transactions, and banking operations"}
              </p>
            </div>

            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                  <Card>
                    <CardContent className="p-3 md:p-4">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 md:h-5 md:w-5 text-blue-600" />
                        <div>
                          <p className="text-xs md:text-sm font-medium">
                            Total Customers
                          </p>
                          <p className="text-lg md:text-2xl font-bold">
                            {bankData.totalCustomers.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-3 md:p-4">
                      <div className="flex items-center space-x-2">
                        <CreditCard className="h-4 w-4 md:h-5 md:w-5 text-green-600" />
                        <div>
                          <p className="text-xs md:text-sm font-medium">
                            Active Accounts
                          </p>
                          <p className="text-lg md:text-2xl font-bold">
                            {bankData.activeAccounts.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-3 md:p-4">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 md:h-5 md:w-5 text-emerald-600" />
                        <div>
                          <p className="text-xs md:text-sm font-medium">
                            Daily Volume
                          </p>
                          <p className="text-lg md:text-2xl font-bold">
                            ${(bankData.dailyVolume / 1000000).toFixed(1)}M
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-3 md:p-4">
                      <div className="flex items-center space-x-2">
                        <AlertCircle className="h-4 w-4 md:h-5 md:w-5 text-amber-600" />
                        <div>
                          <p className="text-xs md:text-sm font-medium">
                            Pending Tasks
                          </p>
                          <p className="text-lg md:text-2xl font-bold">
                            {bankData.pendingTransactions}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg md:text-xl">
                      Recent Customer Activity
                    </CardTitle>
                    <CardDescription className="text-sm">
                      Latest customer interactions and transactions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          time: "2 min ago",
                          action: "Account opened",
                          customer: "John Smith",
                          amount: "$5,000",
                          type: "deposit",
                        },
                        {
                          time: "5 min ago",
                          action: "Wire transfer",
                          customer: "Sarah Johnson",
                          amount: "$25,000",
                          type: "transfer",
                        },
                        {
                          time: "8 min ago",
                          action: "Loan application",
                          customer: "Mike Davis",
                          amount: "$150,000",
                          type: "loan",
                        },
                        {
                          time: "12 min ago",
                          action: "Account verification",
                          customer: "Lisa Brown",
                          amount: "-",
                          type: "verification",
                        },
                      ].map((activity, index) => (
                        <div
                          key={index}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2 border-b border-border last:border-0 space-y-2 sm:space-y-0"
                        >
                          <div className="space-y-1">
                            <p className="font-medium text-sm md:text-base">
                              {activity.action}
                            </p>
                            <p className="text-xs md:text-sm text-muted-foreground">
                              {activity.customer} • {activity.time}
                            </p>
                          </div>
                          <div className="flex items-center justify-between sm:text-right sm:block">
                            <p className="font-medium text-sm md:text-base">
                              {activity.amount}
                            </p>
                            <Badge variant="outline" className="text-xs">
                              {activity.type}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-lg md:text-xl">
                      <Shield className="h-4 w-4 md:h-5 md:w-5" />
                      <span>Your Security Status</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                      <div className="space-y-1">
                        <div className="text-2xl md:text-3xl font-bold">
                          {riskScore}/100
                        </div>
                        <Badge className={getRiskLevel(riskScore).color}>
                          {getRiskLevel(riskScore).level} Risk
                        </Badge>
                      </div>
                      <div className="text-left sm:text-right text-sm text-muted-foreground">
                        <p>Last updated: Just now</p>
                        <p>Based on current session</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2">
                        <Smartphone className="h-4 w-4 md:h-5 md:w-5 text-emerald-600" />
                        <div>
                          <p className="text-sm font-medium">Trusted Devices</p>
                          <p className="text-xl md:text-2xl font-bold">
                            {deviceInfo.trustedDevices}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 md:h-5 md:w-5 text-emerald-600" />
                        <div>
                          <p className="text-sm font-medium">Known Locations</p>
                          <p className="text-xl md:text-2xl font-bold">
                            {deviceInfo.knownLocations}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg md:text-xl">
                      Recent Security Activity
                    </CardTitle>
                    <CardDescription className="text-sm">
                      Your latest authentication events
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          time: "Just now",
                          action: "Successful login",
                          location: deviceInfo.currentLocation,
                          risk: riskScore,
                          device: "Current Device",
                        },
                        {
                          time: "1 hour ago",
                          action: "Device verification completed",
                          location: "Lagos, Nigeria",
                          risk: 25,
                          device: "Chrome Browser",
                        },
                        {
                          time: "Yesterday",
                          action: "Email verification",
                          location: "Lagos, Nigeria",
                          risk: 15,
                          device: "Mobile Device",
                        },
                      ].map((activity, index) => (
                        <div
                          key={index}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2 border-b border-border last:border-0 space-y-2 sm:space-y-0"
                        >
                          <div className="space-y-1">
                            <p className="font-medium text-sm md:text-base">
                              {activity.action}
                            </p>
                            <p className="text-xs md:text-sm text-muted-foreground">
                              {activity.device} • {activity.location} •{" "}
                              {activity.time}
                            </p>
                          </div>
                          <Badge
                            className={getRiskLevel(activity.risk).color}
                            size="sm"
                          >
                            Risk: {activity.risk}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "customers" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg md:text-xl">
                    Customer Management
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Search and manage customer accounts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm md:text-base">
                    Customer management interface coming soon...
                  </p>
                </CardContent>
              </Card>
            )}
            {activeTab === "transactions" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg md:text-xl">
                    Transaction Processing
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Process and monitor transactions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm md:text-base">
                    Transaction processing interface coming soon...
                  </p>
                </CardContent>
              </Card>
            )}
            {activeTab === "reports" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg md:text-xl">
                    Reports & Analytics
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Generate reports and view analytics
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm md:text-base">
                    Reports interface coming soon...
                  </p>
                </CardContent>
              </Card>
            )}
            {activeTab === "settings" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg md:text-xl">
                    Account Settings
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Manage your account preferences
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm md:text-base">
                    Settings interface coming soon...
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
