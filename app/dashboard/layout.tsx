"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { Loader2, Menu, LogOut, User, Droplet, Building2, Users, Stethoscope, Settings, Bell, ArrowLeft } from "lucide-react"
import { signOut } from "next-auth/react"
import { toast } from "@/components/ui/use-toast"

interface NavItem {
  title: string
  href: string
  icon: React.ReactNode
  roles: string[]
}

const navItems: NavItem[] = [
  {
    title: "Blood Requests",
    href: "/dashboard/blood-requests",
    icon: <Droplet className="h-5 w-5" />,
    roles: ["DONOR", "HOSPITAL", "ORGANIZATION", "PATIENT", "ADMIN"],
  },
  {
    title: "Hospitals",
    href: "/dashboard/hospitals",
    icon: <Building2 className="h-5 w-5" />,
    roles: ["DONOR", "PATIENT", "ADMIN"],
  },
  {
    title: "Organizations",
    href: "/dashboard/organizations",
    icon: <Users className="h-5 w-5" />,
    roles: ["DONOR", "HOSPITAL", "PATIENT", "ADMIN"],
  },
  {
    title: "Appointments",
    href: "/dashboard/appointments",
    icon: <Stethoscope className="h-5 w-5" />,
    roles: ["DONOR", "HOSPITAL", "ORGANIZATION", "PATIENT", "ADMIN"],
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: <Settings className="h-5 w-5" />,
    roles: ["DONOR", "HOSPITAL", "ORGANIZATION", "PATIENT", "ADMIN"],
  },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const [isLoading, setIsLoading] = useState(true)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    if (status !== "loading") {
      setIsLoading(false)
    }
  }, [status])

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await signOut({ redirect: true, callbackUrl: "/" })
    } catch (error) {
      console.error("Error during logout:", error)
      toast({
        title: "Error",
        description: "Failed to logout. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoggingOut(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-950">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-red-600" />
          <p className="text-sm text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!session?.user?.role) {
    return null
  }

  const userRole = session.user.role as string
  const filteredNavItems = navItems.filter((item) => item.roles.includes(userRole))

  return (
    <div className="flex min-h-screen bg-gray-950">
      {/* Mobile Sidebar */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="fixed left-4 top-4 z-40 md:hidden bg-gray-900 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 bg-gray-900 border-gray-800 p-0">
          <div className="flex flex-col h-full">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-white">HeartLink</h2>
            </div>
            <ScrollArea className="flex-1 px-3">
              <div className="space-y-1 p-2">
                {filteredNavItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                      pathname === item.href
                        ? "bg-gray-800 text-white"
                        : "text-gray-400 hover:bg-gray-800 hover:text-white"
                    )}
                  >
                    {item.icon}
                    {item.title}
                  </Link>
                ))}
              </div>
            </ScrollArea>
            <div className="p-4 border-t border-gray-800">
              <Button
                variant="ghost"
                className="w-full justify-start gap-2 text-gray-400 hover:bg-gray-800 hover:text-white"
                onClick={handleLogout}
                disabled={isLoggingOut}
              >
                {isLoggingOut ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <LogOut className="h-4 w-4" />
                )}
                {isLoggingOut ? "Logging out..." : "Logout"}
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-72 md:flex-col md:fixed md:inset-y-0">
        <div className="flex flex-col flex-grow bg-gray-900 border-r border-gray-800">
          <div className="flex items-center h-16 flex-shrink-0 px-6">
            <h2 className="text-lg font-semibold text-white">HeartLink</h2>
          </div>
          <ScrollArea className="flex-1">
            <div className="space-y-1 p-2">
              {filteredNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    pathname === item.href
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  )}
                >
                  {item.icon}
                  {item.title}
                </Link>
              ))}
            </div>
          </ScrollArea>
          <div className="p-4 border-t border-gray-800">
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 text-gray-400 hover:bg-gray-800 hover:text-white"
              onClick={handleLogout}
              disabled={isLoggingOut}
            >
              {isLoggingOut ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogOut className="h-4 w-4" />
              )}
              {isLoggingOut ? "Logging out..." : "Logout"}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-72 flex flex-col">
        {/* Back to Dashboard Home Button */}
        {pathname !== "/dashboard" && (
          <div className="p-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard Home
            </Button>
          </div>
        )}
        <div className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-gray-800 bg-gray-900 px-4 md:px-6">
          <div className="flex-1" />
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-400 hover:bg-gray-800 hover:text-white"
            >
              <Bell className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="text-sm text-gray-300">{session.user.name}</div>
            </div>
          </div>
        </div>
        <main className="flex-1 p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
