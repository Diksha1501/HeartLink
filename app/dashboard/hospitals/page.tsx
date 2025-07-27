"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, Search, MapPin, Phone, Mail, Globe } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

interface Hospital {
  id: string
  name: string
  address: string
  phone: string
  email: string
  website: string
  bloodInventory: {
    type: string
    units: number
  }[]
}

export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    fetchHospitals()
  }, [])

  const fetchHospitals = async () => {
    try {
      const response = await fetch("/api/hospitals")
      if (!response.ok) {
        throw new Error("Failed to fetch hospitals")
      }
      const data = await response.json()
      setHospitals(data)
    } catch (error) {
      console.error("Error fetching hospitals:", error)
      toast({
        title: "Error",
        description: "Failed to load hospitals. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const filteredHospitals = hospitals.filter((hospital) =>
    hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    hospital.address.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-red-600" />
          <p className="text-sm text-gray-400">Loading hospitals...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-white">Hospitals</h1>
        <div className="relative w-72">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search hospitals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 bg-gray-900 border-gray-800 text-white"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredHospitals.map((hospital) => (
          <Card key={hospital.id} className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">{hospital.name}</CardTitle>
              <CardDescription className="text-gray-400">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {hospital.address}
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-300">
                  <Phone className="h-4 w-4" />
                  <span>{hospital.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Mail className="h-4 w-4" />
                  <span>{hospital.email}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Globe className="h-4 w-4" />
                  <a
                    href={hospital.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-500 transition-colors"
                  >
                    {hospital.website}
                  </a>
                </div>
              </div>

              <div className="pt-4">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Blood Inventory</h4>
                <div className="grid grid-cols-2 gap-2">
                  {hospital.bloodInventory.map((inventory) => (
                    <div
                      key={inventory.type}
                      className="flex items-center justify-between p-2 rounded-lg bg-gray-800"
                    >
                      <span className="text-sm text-gray-300">{inventory.type}</span>
                      <span className="text-sm font-medium text-red-500">{inventory.units} units</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                className="w-full bg-red-600 hover:bg-red-700"
                onClick={() => {
                  // TODO: Implement request blood functionality
                  toast({
                    title: "Coming Soon",
                    description: "Blood request functionality will be available soon.",
                  })
                }}
              >
                Request Blood
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredHospitals.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No hospitals found matching your search.</p>
        </div>
      )}
    </div>
  )
} 