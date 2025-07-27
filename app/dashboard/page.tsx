"use client"

import { useSession } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Activity, Droplet, Users, Calendar, TrendingUp, AlertCircle } from "lucide-react"

export default function DashboardPage() {
  const { data: session } = useSession()
  const userRole = session?.user?.role || ""

  // Render different dashboard based on user role
  const renderDashboard = () => {
    switch (userRole) {
      case "DONOR":
        return <DonorDashboard />
      case "HOSPITAL":
        return <HospitalDashboard />
      case "ORGANIZATION":
        return <OrganizationDashboard />
      case "PATIENT":
        return <PatientDashboard />
      case "ADMIN":
        return <AdminDashboard />
      default:
        return <div>Loading dashboard...</div>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {session?.user?.name}!</p>
      </div>
      {renderDashboard()}
    </div>
  )
}

function DonorDashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Donations</CardTitle>
          <Droplet className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">5</div>
          <p className="text-xs text-muted-foreground">+2 from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Next Appointment</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">May 20</div>
          <p className="text-xs text-muted-foreground">In 6 days</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Lives Impacted</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">15</div>
          <p className="text-xs text-muted-foreground">Each donation can save up to 3 lives</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Eligibility</CardTitle>
          <Activity className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Eligible</div>
          <p className="text-xs text-muted-foreground">You can donate again</p>
        </CardContent>
      </Card>
    </div>
  )
}

function HospitalDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Blood Inventory</CardTitle>
            <Droplet className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">120 units</div>
            <p className="text-xs text-muted-foreground">Across all blood types</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <AlertCircle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">3 urgent requests</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground">Currently requiring blood</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Transfusions</CardTitle>
            <Activity className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="inventory">
        <TabsList>
          <TabsTrigger value="inventory">Inventory Status</TabsTrigger>
          <TabsTrigger value="requests">Recent Requests</TabsTrigger>
        </TabsList>
        <TabsContent value="inventory" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">A+</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">32 units</div>
                <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                  <div className="h-4 rounded-full bg-green-500" style={{ width: "80%" }}></div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">B+</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">18 units</div>
                <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                  <div className="h-4 rounded-full bg-green-500" style={{ width: "60%" }}></div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">O+</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45 units</div>
                <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                  <div className="h-4 rounded-full bg-green-500" style={{ width: "90%" }}></div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">O-</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8 units</div>
                <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                  <div className="h-4 rounded-full bg-amber-500" style={{ width: "30%" }}></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="rounded-md border">
                <div className="grid grid-cols-5 border-b p-4 font-medium">
                  <div>Patient</div>
                  <div>Blood Type</div>
                  <div>Units</div>
                  <div>Urgency</div>
                  <div>Status</div>
                </div>
                <div className="grid grid-cols-5 border-b p-4">
                  <div>John Doe</div>
                  <div>A+</div>
                  <div>2</div>
                  <div>
                    <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900 dark:text-red-200">
                      Critical
                    </span>
                  </div>
                  <div>Pending</div>
                </div>
                <div className="grid grid-cols-5 border-b p-4">
                  <div>Jane Smith</div>
                  <div>O-</div>
                  <div>1</div>
                  <div>
                    <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                      Urgent
                    </span>
                  </div>
                  <div>Matched</div>
                </div>
                <div className="grid grid-cols-5 p-4">
                  <div>Robert Johnson</div>
                  <div>B+</div>
                  <div>3</div>
                  <div>
                    <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      Standard
                    </span>
                  </div>
                  <div>Fulfilled</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function OrganizationDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">2 upcoming campaigns</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Donors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">248</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Donations Collected</CardTitle>
            <Droplet className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">This quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Campaign Success</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground">Average target achievement</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Campaigns</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="grid grid-cols-5 border-b p-4 font-medium">
              <div>Campaign</div>
              <div>Location</div>
              <div>Date</div>
              <div>Target</div>
              <div>Progress</div>
            </div>
            <div className="grid grid-cols-5 border-b p-4">
              <div>Summer Blood Drive</div>
              <div>Central Hospital</div>
              <div>May 15 - Jun 15</div>
              <div>100 units</div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-2 rounded-full bg-green-500" style={{ width: "65%" }}></div>
                  </div>
                  <span className="text-xs">65%</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-5 border-b p-4">
              <div>Corporate Donation Day</div>
              <div>Tech Park</div>
              <div>May 20</div>
              <div>50 units</div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-2 rounded-full bg-amber-500" style={{ width: "30%" }}></div>
                  </div>
                  <span className="text-xs">30%</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-5 p-4">
              <div>University Awareness</div>
              <div>State University</div>
              <div>May 25 - May 27</div>
              <div>75 units</div>
              <div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-2 rounded-full bg-blue-500" style={{ width: "10%" }}></div>
                  </div>
                  <span className="text-xs">10%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function PatientDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Requests</CardTitle>
            <AlertCircle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">Pending fulfillment</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Matched Donors</CardTitle>
            <Users className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Compatible with your blood type</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Nearby Blood Banks</CardTitle>
            <Droplet className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">Within 10 miles</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Request Status</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">In Progress</div>
            <p className="text-xs text-muted-foreground">Last updated 2 hours ago</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Blood Availability</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">A+</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">32 units</span>
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                      Available
                    </span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">B+</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">18 units</span>
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                      Available
                    </span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">O+</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">45 units</span>
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                      Available
                    </span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">O-</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">8 units</span>
                    <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                      Limited
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Blood Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="grid grid-cols-5 border-b p-4 font-medium">
              <div>Request Date</div>
              <div>Blood Type</div>
              <div>Units</div>
              <div>Hospital</div>
              <div>Status</div>
            </div>
            <div className="grid grid-cols-5 border-b p-4">
              <div>May 12, 2025</div>
              <div>A+</div>
              <div>2</div>
              <div>Central Hospital</div>
              <div>
                <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                  Pending
                </span>
              </div>
            </div>
            <div className="grid grid-cols-5 p-4">
              <div>Apr 5, 2025</div>
              <div>A+</div>
              <div>1</div>
              <div>Central Hospital</div>
              <div>
                <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                  Fulfilled
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground">+8% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Blood Inventory</CardTitle>
            <Droplet className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">856 units</div>
            <p className="text-xs text-muted-foreground">Across all blood banks</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Requests</CardTitle>
            <AlertCircle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground">12 urgent requests</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
            <Activity className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Operational</div>
            <p className="text-xs text-muted-foreground">All systems running</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="inventory">
        <TabsList>
          <TabsTrigger value="inventory">Inventory Overview</TabsTrigger>
          <TabsTrigger value="users">User Statistics</TabsTrigger>
          <TabsTrigger value="requests">Request Management</TabsTrigger>
        </TabsList>
        <TabsContent value="inventory" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">A+</div>
                  <div className="text-2xl font-bold">245 units</div>
                  <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-4 rounded-full bg-green-500" style={{ width: "85%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">B+</div>
                  <div className="text-2xl font-bold">182 units</div>
                  <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-4 rounded-full bg-green-500" style={{ width: "70%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">AB+</div>
                  <div className="text-2xl font-bold">98 units</div>
                  <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-4 rounded-full bg-amber-500" style={{ width: "45%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">O+</div>
                  <div className="text-2xl font-bold">276 units</div>
                  <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-4 rounded-full bg-green-500" style={{ width: "90%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">A-</div>
                  <div className="text-2xl font-bold">56 units</div>
                  <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-4 rounded-full bg-amber-500" style={{ width: "40%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">B-</div>
                  <div className="text-2xl font-bold">42 units</div>
                  <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-4 rounded-full bg-amber-500" style={{ width: "35%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">AB-</div>
                  <div className="text-2xl font-bold">24 units</div>
                  <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-4 rounded-full bg-red-500" style={{ width: "20%" }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">O-</div>
                  <div className="text-2xl font-bold">32 units</div>
                  <div className="h-4 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-4 rounded-full bg-red-500" style={{ width: "25%" }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">Donors</div>
                  <div className="text-2xl font-bold">856</div>
                  <div className="text-xs text-muted-foreground">68% of users</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">Patients</div>
                  <div className="text-2xl font-bold">312</div>
                  <div className="text-xs text-muted-foreground">25% of users</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">Hospitals</div>
                  <div className="text-2xl font-bold">48</div>
                  <div className="text-xs text-muted-foreground">4% of users</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">Organizations</div>
                  <div className="text-2xl font-bold">32</div>
                  <div className="text-xs text-muted-foreground">3% of users</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="rounded-md border">
                <div className="grid grid-cols-6 border-b p-4 font-medium">
                  <div>Patient</div>
                  <div>Hospital</div>
                  <div>Blood Type</div>
                  <div>Units</div>
                  <div>Urgency</div>
                  <div>Status</div>
                </div>
                <div className="grid grid-cols-6 border-b p-4">
                  <div>John Doe</div>
                  <div>Central Hospital</div>
                  <div>A+</div>
                  <div>2</div>
                  <div>
                    <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900 dark:text-red-200">
                      Critical
                    </span>
                  </div>
                  <div>Pending</div>
                </div>
                <div className="grid grid-cols-6 border-b p-4">
                  <div>Jane Smith</div>
                  <div>Memorial Hospital</div>
                  <div>O-</div>
                  <div>1</div>
                  <div>
                    <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                      Urgent
                    </span>
                  </div>
                  <div>Matched</div>
                </div>
                <div className="grid grid-cols-6 p-4">
                  <div>Robert Johnson</div>
                  <div>City Medical Center</div>
                  <div>B+</div>
                  <div>3</div>
                  <div>
                    <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      Standard
                    </span>
                  </div>
                  <div>Fulfilled</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
