"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, AlertTriangle, CheckCircle, XCircle, Clock, TrendingUp } from "lucide-react"

export function RiskDashboard() {
  const [timeRange, setTimeRange] = useState("24h")

  const riskMetrics = {
    totalAttempts: 1247,
    lowRisk: 892,
    mediumRisk: 284,
    highRisk: 71,
    blockedAttempts: 23,
  }

  const recentEvents = [
    {
      id: 1,
      user: "Ajanko Tyrus",
      action: "Login Attempt",
      riskScore: 15,
      location: "Lagos Island, NIG",
      time: "03:12PM",
      status: "success",
    },
    {
      id: 2,
      user: "Lojay Tuse",
      action: "Device Registration",
      riskScore: 45,
      location: "Moscow, RUS",
      time: "03:12PM",
      status: "pending",
    },
    {
      id: 3,
      user: "Linus Fatee",
      action: "Password Reset",
      riskScore: 78,
      location: "New York, USA",
      time: "03:12PM",
      status: "blocked",
    },
  ]

  const getRiskBadge = (score) => {
    if (score <= 30) return <Badge className="bg-green-100 text-green-800">Low Risk</Badge>
    if (score <= 60) return <Badge className="bg-yellow-100 text-yellow-800">Medium Risk</Badge>
    return <Badge className="bg-red-100 text-red-800">High Risk</Badge>
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "blocked":
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Risk Dashboard</h1>
          <p className="text-muted-foreground">Real-time security monitoring and risk assessment</p>
        </div>
        <div className="flex items-center space-x-2">
          {["1h", "24h", "7d", "30d"].map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? "default" : "outline"}
              size="sm"
              onClick={() => setTimeRange(range)}
            >
              {range}
            </Button>
          ))}
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Attempts</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{riskMetrics.totalAttempts.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+12% from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Risk</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{riskMetrics.lowRisk}</div>
            <p className="text-xs text-muted-foreground">Score: 0-30</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Medium Risk</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{riskMetrics.mediumRisk}</div>
            <p className="text-xs text-muted-foreground">Score: 31-60</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Risk</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{riskMetrics.highRisk}</div>
            <p className="text-xs text-muted-foreground">Score: 61-100</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Security Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5" />
            <span>Recent Security Events</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentEvents.map((event) => (
              <div key={event.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(event.status)}
                  <div>
                    <p className="font-medium text-foreground">{event.user}</p>
                    <p className="text-sm text-muted-foreground">{event.action}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  {getRiskBadge(event.riskScore)}
                  <div className="text-right">
                    <p className="text-sm font-medium">{event.location}</p>
                    <p className="text-xs text-muted-foreground">{event.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
