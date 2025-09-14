"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Shield, Activity, Eye } from "lucide-react"

export function SecurityMonitoring() {
  const securityAlerts = [
    {
      id: 1,
      type: "high",
      title: "Blocked login attempt",
      description: "Xin-Jin, China - unknown device",
      time: "03:10PM",
      action: "Investigate",
    },
    {
      id: 2,
      type: "medium",
      title: "Phishing link flagged",
      description: "Customer support email",
      time: "05:23PM",
      action: "Quarantine",
    },
    {
      id: 3,
      type: "high",
      title: "Suspicious file upload",
      description: "Dev environment - auto blocked",
      time: "03:20AM",
      action: "Quarantine",
    },
  ]

  const getAlertIcon = (type) => {
    switch (type) {
      case "high":
        return <AlertTriangle className="w-5 h-5 text-red-500" />
      case "medium":
        return <Shield className="w-5 h-5 text-yellow-500" />
      default:
        return <Activity className="w-5 h-5 text-blue-500" />
    }
  }

  const getAlertBadge = (type) => {
    switch (type) {
      case "high":
        return <Badge className="bg-red-100 text-red-800">High</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
      default:
        return <Badge className="bg-blue-100 text-blue-800">Low</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Security Monitoring</h1>
        <p className="text-muted-foreground">Real-time threat detection and response</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="w-5 h-5" />
            <span>Security Alerts</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {securityAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  {getAlertIcon(alert.type)}
                  <div>
                    <p className="font-medium text-foreground">{alert.title}</p>
                    <p className="text-sm text-muted-foreground">{alert.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  {getAlertBadge(alert.type)}
                  <div className="text-right">
                    <p className="text-sm font-medium">{alert.action}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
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
