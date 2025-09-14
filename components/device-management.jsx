"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Smartphone, Monitor, Tablet, MoreHorizontal } from "lucide-react"

export function DeviceManagement() {
  const devices = [
    {
      id: 1,
      name: "MacBook Pro",
      type: "laptop",
      user: "Ajanko Tyrus",
      status: "trusted",
      lastSeen: "01:20AM",
      location: "Lagos, NIG",
    },
    {
      id: 2,
      name: "iPhone 14",
      type: "mobile",
      user: "Lojay Tuse",
      status: "pending",
      lastSeen: "03:01AM",
      location: "Moscow, RUS",
    },
    {
      id: 3,
      name: "Windows 11",
      type: "desktop",
      user: "Linus Fatee",
      status: "blocked",
      lastSeen: "06:29PM",
      location: "New York, USA",
    },
  ]

  const getDeviceIcon = (type) => {
    switch (type) {
      case "mobile":
        return <Smartphone className="w-5 h-5" />
      case "laptop":
        return <Monitor className="w-5 h-5" />
      case "desktop":
        return <Monitor className="w-5 h-5" />
      default:
        return <Tablet className="w-5 h-5" />
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case "trusted":
        return <Badge className="bg-green-100 text-green-800">Trusted</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case "blocked":
        return <Badge className="bg-red-100 text-red-800">Blocked</Badge>
      default:
        return <Badge>Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Device Management</h1>
        <p className="text-muted-foreground">Monitor and manage registered devices</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Registered Devices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Device</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">User</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Last Seen</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {devices.map((device) => (
                  <tr key={device.id} className="border-b border-border">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        {getDeviceIcon(device.type)}
                        <div>
                          <p className="font-medium text-foreground">{device.name}</p>
                          <p className="text-sm text-muted-foreground">{device.location}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-foreground">{device.user}</td>
                    <td className="py-4 px-4">{getStatusBadge(device.status)}</td>
                    <td className="py-4 px-4 text-muted-foreground">{device.lastSeen}</td>
                    <td className="py-4 px-4">
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
