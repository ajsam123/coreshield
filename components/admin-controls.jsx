"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Settings, Shield, AlertCircle } from "lucide-react"

export function AdminControls() {
  const adminActions = [
    {
      title: "User Management",
      description: "Add, remove, or modify user permissions",
      icon: Users,
      action: "Manage Users",
    },
    {
      title: "Risk Thresholds",
      description: "Configure risk scoring parameters",
      icon: Settings,
      action: "Configure",
    },
    {
      title: "Security Policies",
      description: "Update authentication and access policies",
      icon: Shield,
      action: "Update Policies",
    },
    {
      title: "Alert Settings",
      description: "Configure notification preferences",
      icon: AlertCircle,
      action: "Configure Alerts",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Admin Controls</h1>
        <p className="text-muted-foreground">System administration and configuration</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {adminActions.map((item, index) => {
          const Icon = item.icon
          return (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Icon className="w-5 h-5 text-primary" />
                  <span>{item.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{item.description}</p>
                <Button className="w-full">{item.action}</Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Authentication Service</span>
              <Badge className="bg-green-100 text-green-800">Online</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Risk Engine</span>
              <Badge className="bg-green-100 text-green-800">Online</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Database</span>
              <Badge className="bg-green-100 text-green-800">Online</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
