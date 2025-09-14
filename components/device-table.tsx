import { Card } from "@/components/ui/card"

export function DeviceTable() {
  const devices = [
    {
      device: "MacBook pro . Chrome",
      user: "Anjanko Tyrus",
      health: "Compliant",
      healthColor: "green",
      lastSeen: "01:20AM",
    },
    {
      device: "Ubuntu . SSH",
      user: "Lojay Tuse",
      health: "Updated Needed",
      healthColor: "yellow",
      lastSeen: "03:01AM",
    },
    {
      device: "Windows 11 . Edge",
      user: "Linus Fotee",
      health: "Compliant",
      healthColor: "green",
      lastSeen: "06:29PM",
    },
    {
      device: "Android 12 . App",
      user: "AdminOps",
      health: "Unsecured",
      healthColor: "red",
      lastSeen: "12:00AM",
    },
  ]

  return (
    <Card className="p-3 md:p-6">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 md:py-3 px-2 md:px-4 font-medium text-gray-600 text-sm">Devices</th>
              <th className="text-left py-2 md:py-3 px-2 md:px-4 font-medium text-gray-600 text-sm">User</th>
              <th className="text-left py-2 md:py-3 px-2 md:px-4 font-medium text-gray-600 text-sm">Health</th>
              <th className="text-left py-2 md:py-3 px-2 md:px-4 font-medium text-gray-600 text-sm">Last seen</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((device, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-2 md:py-3 px-2 md:px-4 font-medium text-sm">{device.device}</td>
                <td className="py-2 md:py-3 px-2 md:px-4 text-gray-600 text-sm">{device.user}</td>
                <td className="py-2 md:py-3 px-2 md:px-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      device.healthColor === "green"
                        ? "bg-green-100 text-green-700"
                        : device.healthColor === "yellow"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {device.health}
                  </span>
                </td>
                <td className="py-2 md:py-3 px-2 md:px-4 text-gray-600 text-sm">{device.lastSeen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
