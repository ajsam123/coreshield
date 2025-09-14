import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, Flag, Upload } from "lucide-react"

export function SecurityOverview() {
  const alerts = [
    {
      id: 1,
      type: "High",
      title: "Blocked login attempt",
      description: "Xin-jin, China - unknown device - 03:10PM",
      action: "Investigate",
      color: "red",
    },
    {
      id: 2,
      type: "Medium",
      title: "Phishing link flagged",
      description: "Customer support email - 05:23PM",
      action: "Quarantine",
      color: "yellow",
    },
    {
      id: 3,
      type: "High",
      title: "Suspicious file upload",
      description: "Dev environment - auto blocked - 03:20AM",
      action: "Quarantine",
      color: "red",
    },
  ]

  const getIcon = (title: string) => {
    if (title.includes("login")) return AlertCircle
    if (title.includes("Phishing")) return Flag
    if (title.includes("file")) return Upload
    return AlertCircle
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Security overview</h3>
        <Button variant="link" className="text-sm text-blue-600">
          See all
        </Button>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => {
          const Icon = getIcon(alert.title)
          return (
            <div key={alert.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${alert.color === "red" ? "bg-red-500" : "bg-yellow-500"}`} />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      alert.color === "red" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {alert.type}
                  </span>
                  <span className="font-medium text-sm">{alert.title}</span>
                </div>
                <p className="text-xs text-gray-600">{alert.description}</p>
              </div>
              <Button variant="outline" size="sm">
                {alert.action}
              </Button>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
