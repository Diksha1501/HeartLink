"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/use-toast"
import { Loader2, Bell, Shield, User, Mail } from "lucide-react"

const profileFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
})

const passwordFormSchema = z.object({
  currentPassword: z.string().min(8, {
    message: "Password must be at least 8 characters.",
  }),
  newPassword: z.string().min(8, {
    message: "Password must be at least 8 characters.",
  }),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

export default function SettingsPage() {
  const { data: session, update } = useSession()
  const [loading, setLoading] = useState(false)

  const profileForm = useForm<z.infer<typeof profileFormSchema>>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: session?.user?.name || "",
      email: session?.user?.email || "",
    },
  })

  const passwordForm = useForm<z.infer<typeof passwordFormSchema>>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  })

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    appointmentReminders: true,
    bloodRequestAlerts: true,
    marketingEmails: false,
  })

  const [privacy, setPrivacy] = useState({
    showProfile: true,
    showDonationHistory: true,
    showLocation: true,
  })

  const onProfileSubmit = async (values: z.infer<typeof profileFormSchema>) => {
    setLoading(true)
    try {
      const response = await fetch("/api/user/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      })

      if (response.ok) {
        await update(values)
        toast({
          title: "Success",
          description: "Profile updated successfully.",
        })
      } else {
        throw new Error("Failed to update profile")
      }
    } catch (error) {
      console.error("Error updating profile:", error)
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const onPasswordSubmit = async (values: z.infer<typeof passwordFormSchema>) => {
    setLoading(true)
    try {
      const response = await fetch("/api/user/password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Password updated successfully.",
        })
        passwordForm.reset()
      } else {
        throw new Error("Failed to update password")
      }
    } catch (error) {
      console.error("Error updating password:", error)
      toast({
        title: "Error",
        description: "Failed to update password. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleNotificationChange = async (key: keyof typeof notifications) => {
    const newValue = !notifications[key]
    setNotifications((prev) => ({ ...prev, [key]: newValue }))

    try {
      const response = await fetch("/api/user/notifications", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ [key]: newValue }),
      })

      if (!response.ok) {
        throw new Error("Failed to update notification settings")
      }
    } catch (error) {
      console.error("Error updating notification settings:", error)
      toast({
        title: "Error",
        description: "Failed to update notification settings. Please try again.",
        variant: "destructive",
      })
      // Revert the change if the API call fails
      setNotifications((prev) => ({ ...prev, [key]: !newValue }))
    }
  }

  const handlePrivacyChange = async (key: keyof typeof privacy) => {
    const newValue = !privacy[key]
    setPrivacy((prev) => ({ ...prev, [key]: newValue }))

    try {
      const response = await fetch("/api/user/privacy", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ [key]: newValue }),
      })

      if (!response.ok) {
        throw new Error("Failed to update privacy settings")
      }
    } catch (error) {
      console.error("Error updating privacy settings:", error)
      toast({
        title: "Error",
        description: "Failed to update privacy settings. Please try again.",
        variant: "destructive",
      })
      // Revert the change if the API call fails
      setPrivacy((prev) => ({ ...prev, [key]: !newValue }))
    }
  }

  return (
    <div className="space-y-6 bg-gray-950 min-h-screen p-6">
      <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>

      <div className="grid gap-6">
        {/* Profile Settings */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <User className="h-5 w-5 text-red-500" />
              Profile Settings
            </CardTitle>
            <CardDescription className="text-gray-400">Update your profile information</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...profileForm}>
              <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
                <FormField
                  control={profileForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300">Name</FormLabel>
                      <FormControl>
                        <Input {...field} className="bg-gray-800 border-gray-700 text-white" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={profileForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300">Email</FormLabel>
                      <FormControl>
                        <Input {...field} type="email" className="bg-gray-800 border-gray-700 text-white" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loading} className="bg-red-600 hover:bg-red-700">
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Password Settings */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Shield className="h-5 w-5 text-red-500" />
              Password Settings
            </CardTitle>
            <CardDescription className="text-gray-400">Change your password</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...passwordForm}>
              <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
                <FormField
                  control={passwordForm.control}
                  name="currentPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300">Current Password</FormLabel>
                      <FormControl>
                        <Input {...field} type="password" className="bg-gray-800 border-gray-700 text-white" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={passwordForm.control}
                  name="newPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300">New Password</FormLabel>
                      <FormControl>
                        <Input {...field} type="password" className="bg-gray-800 border-gray-700 text-white" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={passwordForm.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300">Confirm New Password</FormLabel>
                      <FormControl>
                        <Input {...field} type="password" className="bg-gray-800 border-gray-700 text-white" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loading} className="bg-red-600 hover:bg-red-700">
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Update Password
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Bell className="h-5 w-5 text-red-500" />
              Notification Settings
            </CardTitle>
            <CardDescription className="text-gray-400">Manage your notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-gray-300">Email Notifications</p>
                <p className="text-sm text-gray-400">Receive notifications via email</p>
              </div>
              <Switch
                checked={notifications.emailNotifications}
                onCheckedChange={() => handleNotificationChange("emailNotifications")}
                className="data-[state=checked]:bg-red-600"
              />
            </div>
            <Separator className="bg-gray-800" />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-gray-300">Appointment Reminders</p>
                <p className="text-sm text-gray-400">Get reminded about upcoming appointments</p>
              </div>
              <Switch
                checked={notifications.appointmentReminders}
                onCheckedChange={() => handleNotificationChange("appointmentReminders")}
                className="data-[state=checked]:bg-red-600"
              />
            </div>
            <Separator className="bg-gray-800" />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-gray-300">Blood Request Alerts</p>
                <p className="text-sm text-gray-400">Get notified about new blood requests</p>
              </div>
              <Switch
                checked={notifications.bloodRequestAlerts}
                onCheckedChange={() => handleNotificationChange("bloodRequestAlerts")}
                className="data-[state=checked]:bg-red-600"
              />
            </div>
            <Separator className="bg-gray-800" />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-gray-300">Marketing Emails</p>
                <p className="text-sm text-gray-400">Receive updates about our services and promotions</p>
              </div>
              <Switch
                checked={notifications.marketingEmails}
                onCheckedChange={() => handleNotificationChange("marketingEmails")}
                className="data-[state=checked]:bg-red-600"
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Shield className="h-5 w-5 text-red-500" />
              Privacy Settings
            </CardTitle>
            <CardDescription className="text-gray-400">Manage your privacy preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-gray-300">Show Profile</p>
                <p className="text-sm text-gray-400">Make your profile visible to others</p>
              </div>
              <Switch
                checked={privacy.showProfile}
                onCheckedChange={() => handlePrivacyChange("showProfile")}
                className="data-[state=checked]:bg-red-600"
              />
            </div>
            <Separator className="bg-gray-800" />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-gray-300">Show Donation History</p>
                <p className="text-sm text-gray-400">Display your donation history on your profile</p>
              </div>
              <Switch
                checked={privacy.showDonationHistory}
                onCheckedChange={() => handlePrivacyChange("showDonationHistory")}
                className="data-[state=checked]:bg-red-600"
              />
            </div>
            <Separator className="bg-gray-800" />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-gray-300">Show Location</p>
                <p className="text-sm text-gray-400">Display your location on your profile</p>
              </div>
              <Switch
                checked={privacy.showLocation}
                onCheckedChange={() => handlePrivacyChange("showLocation")}
                className="data-[state=checked]:bg-red-600"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 