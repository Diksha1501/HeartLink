"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { BloodType, RequestStatus, UrgencyLevel } from "@prisma/client"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Skeleton } from "@/components/ui/skeleton"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface BloodInventory {
  bloodType: BloodType
  units: number
}

interface BloodRequest {
  id: string
  bloodType: BloodType
  units: number
  urgency: UrgencyLevel
  status: RequestStatus
  patient: {
    name: string
    bloodType: BloodType
  }
  createdAt: string
}

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D", "#FFC658", "#FF6B6B"]

export default function HospitalDashboard() {
  const router = useRouter()
  const { data: session } = useSession()
  const { toast } = useToast()
  const [inventory, setInventory] = useState<BloodInventory[]>([])
  const [requests, setRequests] = useState<BloodRequest[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        // Fetch blood inventory
        const inventoryResponse = await fetch("/api/hospital/inventory")
        if (inventoryResponse.ok) {
          const inventoryData = await inventoryResponse.json()
          setInventory(inventoryData)
        }

        // Fetch blood requests
        const requestsResponse = await fetch("/api/blood-requests")
        if (requestsResponse.ok) {
          const requestsData = await requestsResponse.json()
          setRequests(requestsData)
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
        toast({
          title: "Error",
          description: "Failed to load dashboard data",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    if (session?.user) {
      fetchData()
    }
  }, [session, toast])

  const handleFulfillRequest = async (requestId: string) => {
    try {
      const response = await fetch(`/api/blood-requests/${requestId}/fulfill`, {
        method: "POST",
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Blood request fulfilled successfully",
        })
        // Refresh data
        const requestsResponse = await fetch("/api/blood-requests")
        if (requestsResponse.ok) {
          const requestsData = await requestsResponse.json()
          setRequests(requestsData)
        }
        const inventoryResponse = await fetch("/api/hospital/inventory")
        if (inventoryResponse.ok) {
          const inventoryData = await inventoryResponse.json()
          setInventory(inventoryData)
        }
      } else {
        const error = await response.text()
        throw new Error(error)
      }
    } catch (error) {
      console.error("Error fulfilling request:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to fulfill blood request",
        variant: "destructive",
      })
    }
  }

  const totalInventory = inventory.reduce((sum, item) => sum + item.units, 0)
  const pendingRequests = requests.filter((req) => req.status === "PENDING").length
  const criticalRequests = requests.filter((req) => req.urgency === "CRITICAL").length

  if (isLoading) {
    return (
      <div className="container mx-auto py-10">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-[100px]" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-[60px]" />
                <Skeleton className="h-4 w-[120px] mt-2" />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Skeleton className="h-[400px] w-full" />
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Blood Units</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInventory}</div>
            <p className="text-xs text-muted-foreground">Available blood units</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingRequests}</div>
            <p className="text-xs text-muted-foreground">Awaiting fulfillment</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{criticalRequests}</div>
            <p className="text-xs text-muted-foreground">Urgent blood needs</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blood Types</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Different blood types</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="inventory" className="mt-8">
        <TabsList>
          <TabsTrigger value="inventory">Blood Inventory</TabsTrigger>
          <TabsTrigger value="requests">Blood Requests</TabsTrigger>
          <TabsTrigger value="statistics">Statistics</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Blood Inventory</CardTitle>
              <CardDescription>Current blood inventory levels by type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={inventory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="bloodType" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="units" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requests" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Blood Requests</CardTitle>
              <CardDescription>Recent blood requests and their status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {requests.length === 0 ? (
                  <p className="text-center text-muted-foreground">No pending requests</p>
                ) : (
                  requests.map((request) => (
                    <div
                      key={request.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{request.patient.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {request.bloodType} - {request.units} units
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            request.urgency === "CRITICAL"
                              ? "bg-red-100 text-red-800"
                              : request.urgency === "URGENT"
                              ? "bg-orange-100 text-orange-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {request.urgency}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleFulfillRequest(request.id)}
                        >
                          Fulfill
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="statistics" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Blood Type Distribution</CardTitle>
              <CardDescription>Distribution of blood types in inventory</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={inventory}
                      dataKey="units"
                      nameKey="bloodType"
                      cx="50%"
                      cy="50%"
                      outerRadius={150}
                      label
                    >
                      {inventory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
} 