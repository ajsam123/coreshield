"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, AlertTriangle, Activity, LogOut, Bell, TrendingUp, Eye, UserPlus, LogIn } from "lucide-react"

export function AdminDashboard({ onLogout, onViewAlerts }) {
  const [stats, setStats] = useState({
    totalUsers: 1247,
    activeUsers: 892,
    blockedAttempts: 23,
    riskAlerts: 7,
  })

  const [authEvents, setAuthEvents] = useState([])

  useEffect(() => {
    const loadAuthEvents = () => {
      const events = JSON.parse(localStorage.getItem("authEvents") || "[]")
      setAuthEvents(events.slice(-10)) // Show last 10 events

      // Update stats based on events
      const today = new Date().toDateString()
      const todayEvents = events.filter((event) => new Date(event.timestamp).toDateString() === today)
      const signups = todayEvents.filter((event) => event.type === "signup").length
      const logins = todayEvents.filter((event) => event.type === "login").length
      const blocked = todayEvents.filter((event) => event.type === "blocked").length

      setStats((prev) => ({
        ...prev,
        totalUsers: prev.totalUsers + signups,
        activeUsers: logins,
        blockedAttempts: blocked,
      }))
    }

    loadAuthEvents()

    const interval = setInterval(loadAuthEvents, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <div className="w-6 h-6 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm flex items-center justify-center">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              </div>
            </div>
            <h1 className="text-lg font-semibold">ALATSHIELD Admin</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={onViewAlerts} variant="ghost" size="sm">
              <Bell className="h-4 w-4 mr-2" />
              Alerts
              <Badge className="ml-2 bg-red-100 text-red-800">{stats.riskAlerts}</Badge>
            </Button>
            <Button onClick={onLogout} variant="ghost" size="sm">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="p-4 md:p-6 space-y-6">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Admin Dashboard</h2>
          <p className="text-muted-foreground">System overview and security monitoring</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium">Total Users</p>
                  <p className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium">Today's Logins</p>
                  <p className="text-2xl font-bold">{stats.activeUsers.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-medium">Blocked Today</p>
                  <p className="text-2xl font-bold">{stats.blockedAttempts}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                <div>
                  <p className="text-sm font-medium">Risk Alerts</p>
                  <p className="text-2xl font-bold">{stats.riskAlerts}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Live Authentication Events</CardTitle>
              <CardDescription>Real-time login and signup activity</CardDescription>
            </div>
            <Badge variant="outline" className="bg-green-50 text-green-700">
              Live
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {authEvents.length > 0 ? (
                authEvents.map((event, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  >
                    <div className="flex items-center space-x-3">
                      {event.type === "signup" && <UserPlus className="h-4 w-4 text-blue-600" />}
                      {event.type === "login" && <LogIn className="h-4 w-4 text-green-600" />}
                      {event.type === "blocked" && <Shield className="h-4 w-4 text-red-600" />}
                      <div className="space-y-1">
                        <p className="font-medium capitalize">{event.type} Event</p>
                        <p className="text-sm text-muted-foreground">
                          {event.email} • {new Date(event.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge
                        className={
                          event.riskScore > 60
                            ? "bg-red-100 text-red-800"
                            : event.riskScore > 30
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                        }
                      >
                        Risk: {event.riskScore}
                      </Badge>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-center py-4">No recent authentication events</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Security Alerts</CardTitle>
              <CardDescription>Latest high-priority security events</CardDescription>
            </div>
            <Button onClick={onViewAlerts} variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  time: "5 minutes ago",
                  event: "Multiple failed login attempts",
                  user: "user@example.com",
                  risk: 85,
                  severity: "high",
                },
                {
                  time: "12 minutes ago",
                  event: "Suspicious device detected",
                  user: "john.doe@company.com",
                  risk: 72,
                  severity: "high",
                },
                {
                  time: "1 hour ago",
                  event: "Unusual location access",
                  user: "admin@company.com",
                  risk: 45,
                  severity: "medium",
                },
              ].map((alert, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div className="space-y-1">
                    <p className="font-medium">{alert.event}</p>
                    <p className="text-sm text-muted-foreground">
                      {alert.user} • {alert.time}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      className={
                        alert.severity === "high" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                      }
                    >
                      Risk: {alert.risk}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Health */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Authentication Trends</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Success Rate</span>
                  <span className="font-medium">94.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Average Risk Score</span>
                  <span className="font-medium">23.5</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Peak Usage</span>
                  <span className="font-medium">9:00 AM</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Authentication Service</span>
                  <Badge className="bg-green-100 text-green-800">Online</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Risk Engine</span>
                  <Badge className="bg-green-100 text-green-800">Online</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Database</span>
                  <Badge className="bg-green-100 text-green-800">Online</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
