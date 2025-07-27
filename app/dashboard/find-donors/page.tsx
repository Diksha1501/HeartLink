"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { MapPin, Phone, Calendar, Clock, Droplet } from "lucide-react"

export default function FindDonorsPage() {
  const [distance, setDistance] = useState([10])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Find Blood Donors</h1>
        <p className="text-muted-foreground">Search for compatible donors or blood banks near you</p>
      </div>

      <Tabs defaultValue="donors">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="donors">Find Donors</TabsTrigger>
          <TabsTrigger value="banks">Blood Banks</TabsTrigger>
        </TabsList>

        <TabsContent value="donors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Search Criteria</CardTitle>
              <CardDescription>Find donors that match your blood type and location</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="blood-type">Blood Type</Label>
                  <Select defaultValue="A_POSITIVE">
                    <SelectTrigger id="blood-type">
                      <SelectValue placeholder="Select blood type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A_POSITIVE">A+</SelectItem>
                      <SelectItem value="A_NEGATIVE">A-</SelectItem>
                      <SelectItem value="B_POSITIVE">B+</SelectItem>
                      <SelectItem value="B_NEGATIVE">B-</SelectItem>
                      <SelectItem value="AB_POSITIVE">AB+</SelectItem>
                      <SelectItem value="AB_NEGATIVE">AB-</SelectItem>
                      <SelectItem value="O_POSITIVE">O+</SelectItem>
                      <SelectItem value="O_NEGATIVE">O-</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="Enter your city or zip code" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="distance">Distance (miles): {distance}</Label>
                  <Slider id="distance" min={1} max={50} step={1} value={distance} onValueChange={setDistance} />
                </div>
              </div>
              <div className="flex justify-end">
                <Button>Search Donors</Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">John Smith</CardTitle>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 dark:bg-red-900">
                    <Droplet className="h-4 w-4 text-red-500" />
                  </div>
                </div>
                <CardDescription>A+ • 2.3 miles away</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>Downtown, City</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Last donation: 3 months ago</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-green-500" />
                  <span className="font-medium text-green-500">Available now</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Contact Donor</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Sarah Johnson</CardTitle>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 dark:bg-red-900">
                    <Droplet className="h-4 w-4 text-red-500" />
                  </div>
                </div>
                <CardDescription>O- • 4.1 miles away</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>Westside, City</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Last donation: 4 months ago</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-green-500" />
                  <span className="font-medium text-green-500">Available now</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Contact Donor</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Michael Brown</CardTitle>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 dark:bg-red-900">
                    <Droplet className="h-4 w-4 text-red-500" />
                  </div>
                </div>
                <CardDescription>A+ • 5.7 miles away</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>Northside, City</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Last donation: 2 months ago</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-amber-500" />
                  <span className="font-medium text-amber-500">Available in 2 days</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Contact Donor</Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="banks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Find Blood Banks</CardTitle>
              <CardDescription>Locate blood banks and check their inventory</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="bank-location">Location</Label>
                  <Input id="bank-location" placeholder="Enter your city or zip code" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bank-distance">Distance (miles): {distance}</Label>
                  <Slider id="bank-distance" min={1} max={50} step={1} value={distance} onValueChange={setDistance} />
                </div>
              </div>
              <div className="flex justify-end">
                <Button>Search Blood Banks</Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Central Blood Bank</CardTitle>
                <CardDescription>2.3 miles away • Open now</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>123 Main St, Downtown</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>(555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>8:00 AM - 6:00 PM</span>
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 text-sm font-medium">Available Blood Types</h4>
                  <div className="grid grid-cols-4 gap-2">
                    <div className="rounded-md border border-green-500 bg-green-50 p-2 text-center dark:bg-green-900/20">
                      <span className="text-xs font-medium text-green-700 dark:text-green-300">A+</span>
                    </div>
                    <div className="rounded-md border border-green-500 bg-green-50 p-2 text-center dark:bg-green-900/20">
                      <span className="text-xs font-medium text-green-700 dark:text-green-300">B+</span>
                    </div>
                    <div className="rounded-md border border-green-500 bg-green-50 p-2 text-center dark:bg-green-900/20">
                      <span className="text-xs font-medium text-green-700 dark:text-green-300">O+</span>
                    </div>
                    <div className="rounded-md border border-amber-500 bg-amber-50 p-2 text-center dark:bg-amber-900/20">
                      <span className="text-xs font-medium text-amber-700 dark:text-amber-300">O-</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Request Blood</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Memorial Blood Center</CardTitle>
                <CardDescription>4.7 miles away • Open now</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>456 Park Ave, Westside</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>(555) 987-6543</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>9:00 AM - 7:00 PM</span>
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 text-sm font-medium">Available Blood Types</h4>
                  <div className="grid grid-cols-4 gap-2">
                    <div className="rounded-md border border-green-500 bg-green-50 p-2 text-center dark:bg-green-900/20">
                      <span className="text-xs font-medium text-green-700 dark:text-green-300">A+</span>
                    </div>
                    <div className="rounded-md border border-amber-500 bg-amber-50 p-2 text-center dark:bg-amber-900/20">
                      <span className="text-xs font-medium text-amber-700 dark:text-amber-300">A-</span>
                    </div>
                    <div className="rounded-md border border-green-500 bg-green-50 p-2 text-center dark:bg-green-900/20">
                      <span className="text-xs font-medium text-green-700 dark:text-green-300">AB+</span>
                    </div>
                    <div className="rounded-md border border-green-500 bg-green-50 p-2 text-center dark:bg-green-900/20">
                      <span className="text-xs font-medium text-green-700 dark:text-green-300">B+</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Request Blood</Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
