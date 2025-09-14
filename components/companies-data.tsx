import { Code, Github, Share2, Plus } from "lucide-react"
import { Card } from "@/components/ui/card"

export function CompaniesData() {
  const integrations = [
    { name: "Code", icon: Code, connected: true },
    { name: "GitHub", icon: Github, connected: true },
    { name: "Social media", icon: Share2, connected: true },
  ]

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Companies data</h3>
      <div className="flex items-center gap-6">
        {integrations.map((integration) => {
          const Icon = integration.icon
          return (
            <div key={integration.name} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <Icon className="w-6 h-6 text-gray-600" />
              </div>
              <span className="text-sm text-gray-600">{integration.name}</span>
            </div>
          )
        })}
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
            <Plus className="w-6 h-6 text-gray-400" />
          </div>
          <span className="text-sm text-gray-400">Add +</span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Token required:</span>
          <input
            type="text"
            className="border border-gray-300 rounded px-2 py-1 text-sm flex-1 max-w-xs"
            placeholder="Enter token"
          />
        </div>
      </div>
    </Card>
  )
}
