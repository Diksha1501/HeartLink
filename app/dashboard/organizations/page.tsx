"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, Search, MapPin, Phone, Mail, Globe, Users } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

interface Organization {
  id: string
  name: string
  address: string
  phone: string
  email: string
  website: string
  campaigns: {
    id: string
    title: string
    status: string
  }[]
}

export default function OrganizationsPage() {
  const [organizations, setOrganizations] = useState<Organization[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    fetchOrganizations()
  }, [])

  const fetchOrganizations = async () => {
    try {
      const response = await fetch("/api/organizations")
      if (!response.ok) {
        throw new Error("Failed to fetch organizations")
      }
      const data = await response.json()
      setOrganizations(data)
    } catch (error) {
      console.error("Error fetching organizations:", error)
      toast({
        title: "Error",
        description: "Failed to load organizations. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const filteredOrganizations = organizations.filter((org) =>
    org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    org.address.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-red-600" />
          <p className="text-sm text-gray-400">Loading organizations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-white">Organizations</h1>
        <div className="relative w-72">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search organizations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 bg-gray-900 border-gray-800 text-white"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredOrganizations.map((org) => (
          <Card key={org.id} className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">{org.name}</CardTitle>
              <CardDescription className="text-gray-400">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {org.address}
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-300">
                  <Phone className="h-4 w-4" />
                  <span>{org.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Mail className="h-4 w-4" />
                  <span>{org.email}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Globe className="h-4 w-4" />
                  <a
                    href={org.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-500 transition-colors"
                  >
                    {org.website}
                  </a>
                </div>
              </div>

              <div className="pt-4">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Active Campaigns</h4>
                <div className="space-y-2">
                  {org.campaigns.length > 0 ? (
                    org.campaigns.map((campaign) => (
                      <div
                        key={campaign.id}
                        className="flex items-center justify-between p-2 rounded-lg bg-gray-800"
                      >
                        <span className="text-sm text-gray-300">{campaign.title}</span>
                        <span className="text-sm font-medium text-red-500">{campaign.status}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400">No active campaigns</p>
                  )}
                </div>
              </div>

              <Button
                className="w-full bg-red-600 hover:bg-red-700"
                onClick={() => {
                  // TODO: Implement join campaign functionality
                  toast({
                    title: "Coming Soon",
                    description: "Campaign joining functionality will be available soon.",
                  })
                }}
              >
                Join Campaign
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredOrganizations.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No organizations found matching your search.</p>
        </div>
      )}
    </div>
  )
} 