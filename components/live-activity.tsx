import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Filter } from "lucide-react"

export function LiveActivity() {
  const activities = [
    {
      id: 1,
      user: "Ajanko Tyrus",
      action: "Cyber security",
      location: "Lagos Island NIG",
      time: "03:12PM",
      status: "Online",
    },
    {
      id: 2,
      user: "Lojay Tuse",
      action: "Marketer",
      location: "Moscow, RUS",
      time: "03:12PM",
      status: "Offline",
    },
    {
      id: 3,
      user: "Ajanko Tyrus",
      action: "UX/UI Lead",
      location: "Ibadan, NIG",
      time: "03:12PM",
      status: "Offline",
    },
    {
      id: 4,
      user: "Linus Fotee",
      action: "Graphics",
      location: "New york, USA",
      time: "03:12PM",
      status: "Online",
    },
  ]

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Live activity</h3>
        <div className="flex items-center gap-2">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <Button variant="ghost" size="sm" className="bg-white shadow-sm">
              All
            </Button>
            <Button variant="ghost" size="sm">
              Recent
            </Button>
            <Button variant="ghost" size="sm">
              Most recent
            </Button>
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-3 p-2">
            <div className={`w-2 h-2 rounded-full ${activity.status === "Online" ? "bg-green-500" : "bg-gray-400"}`} />
            <div className="flex-1 grid grid-cols-4 gap-2 text-sm">
              <span className="font-medium">{activity.user}</span>
              <span className="text-gray-600">{activity.action}</span>
              <span className="text-gray-600">{activity.location}</span>
              <span className="text-gray-600">{activity.time}</span>
            </div>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
    </Card>
  )
}
