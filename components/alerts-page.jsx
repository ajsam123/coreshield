"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search, Filter, AlertTriangle, Shield, Users, MapPin, Clock, MoreVertical } from "lucide-react"

export function AlertsPage({ onBack, onLogout }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterSeverity, setFilterSeverity] = useState("all")

  const alerts = [
    {
      id: 1,
      timestamp: "2024-01-15 14:30:25",
      severity: "high",
      type: "Multiple Failed Attempts",
      user: "user@example.com",
      location: "Unknown Location",
      riskScore: 85,
      details: "5 consecutive failed login attempts from new device",
      status: "active",
    },
    {
      id: 2,
      timestamp: "2024-01-15 14:25:12",
      severity: "high",
      type: "Suspicious Device",
      user: "john.doe@company.com",
      location: "Moscow, Russia",
      riskScore: 72,
      details: "Login from unrecognized device and location",
      status: "investigating",
    },
    {
      id: 3,
      timestamp: "2024-01-15 13:45:33",
      severity: "medium",
      type: "Unusual Location",
      user: "admin@company.com",
      location: "Tokyo, Japan",
      riskScore: 45,
      details: "Access from new geographical location",
      status: "resolved",
    },
    {
      id: 4,
      timestamp: "2024-01-15 12:20:18",
      severity: "high",
      type: "Behavioral Anomaly",
      user: "sarah.wilson@company.com",
      location: "New York, US",
      riskScore: 78,
      details: "Unusual typing patterns and navigation behavior",
      status: "active",
    },
    {
      id: 5,
      timestamp: "2024-01-15 11:15:44",
      severity: "medium",
      type: "Time-based Risk",
      user: "mike.johnson@company.com",
      location: "London, UK",
      riskScore: 52,
      details: "Login outside normal business hours",
      status: "resolved",
    },
  ]

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-red-100 text-red-800"
      case "investigating":
        return "bg-yellow-100 text-yellow-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSeverity = filterSeverity === "all" || alert.severity === filterSeverity
    return matchesSearch && matchesSeverity
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button onClick={onBack} variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Shield className="h-6 w-6 text-emerald-600" />
            <h1 className="text-lg font-semibold">Security Alerts</h1>
          </div>
          <Button onClick={onLogout} variant="ghost" size="sm">
            Logout
          </Button>
        </div>
      </header>

      <div className="p-4 md:p-6 space-y-6">
        {/* Page Header */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Security Alerts & Incidents</h2>
          <p className="text-muted-foreground">Monitor and manage security events across your organization</p>
        </div>

        {/* Alert Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-medium">High Priority</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="text-sm font-medium">Medium Priority</p>
                  <p className="text-2xl font-bold">2</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium">Affected Users</p>
                  <p className="text-2xl font-bold">5</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium">Avg Response</p>
                  <p className="text-2xl font-bold">12m</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <CardTitle>Alert Management</CardTitle>
            <CardDescription>Filter and search through security alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search alerts by user or type..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filterSeverity}
                  onChange={(e) => setFilterSeverity(e.target.value)}
                  className="px-3 py-2 border border-input rounded-md bg-background"
                >
                  <option value="all">All Severities</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alerts List */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Alerts ({filteredAlerts.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredAlerts.map((alert) => (
                <div key={alert.id} className="border border-border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Badge className={getSeverityColor(alert.severity)}>{alert.severity.toUpperCase()}</Badge>
                        <Badge className={getStatusColor(alert.status)}>{alert.status.toUpperCase()}</Badge>
                        <span className="text-sm text-muted-foreground">Risk: {alert.riskScore}/100</span>
                      </div>
                      <h3 className="font-semibold text-lg">{alert.type}</h3>
                      <p className="text-muted-foreground">{alert.details}</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{alert.user}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{alert.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{alert.timestamp}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <Button size="sm" variant="outline">
                      Investigate
                    </Button>
                    <Button size="sm" variant="outline">
                      Block User
                    </Button>
                    <Button size="sm" variant="outline">
                      Mark Resolved
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
