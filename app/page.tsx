import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, Droplet, Hospital, Users, User } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className="container flex h-16 items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-red-500" />
            <span className="text-xl font-bold">HeartLink</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm font-medium hover:underline">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium hover:underline">
              How It Works
            </Link>
            <Link href="#testimonials" className="text-sm font-medium hover:underline">
              Testimonials
            </Link>
            <Link href="#contact" className="text-sm font-medium hover:underline">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Register</Button>
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-red-50 dark:bg-red-950/20">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Connecting <span className="text-red-600">Hearts</span>, Saving Lives
                </h1>
                <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  HeartLink is a comprehensive blood bank management system that connects donors, hospitals,
                  organizations, and patients to ensure timely access to life-saving blood.
                </p>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="/register?role=donor">
                    <Button size="lg" className="bg-red-600 hover:bg-red-700">
                      Become a Donor
                    </Button>
                  </Link>
                  <Link href="/register?role=patient">
                    <Button size="lg" variant="outline">
                      Find Blood
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src="/Logo.png?height=400&width=400"
                  alt="Blood Donation"
                  className="rounded-lg object-cover"
                  width={400}
                  height={400}
                />
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-red-100 px-3 py-1 text-sm dark:bg-red-800">Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Comprehensive Blood Management</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  HeartLink provides a complete solution for blood donation and distribution
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col items-center space-y-2 rounded-lg border p-6 shadow-sm">
                <div className="rounded-full bg-red-100 p-3 dark:bg-red-800">
                  <Droplet className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold">Donor Portal</h3>
                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  Schedule donations, track history, and manage your health profile
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border p-6 shadow-sm">
                <div className="rounded-full bg-red-100 p-3 dark:bg-red-800">
                  <Hospital className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold">Hospital Portal</h3>
                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  Request blood, manage inventory, and track patient transfusions
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border p-6 shadow-sm">
                <div className="rounded-full bg-red-100 p-3 dark:bg-red-800">
                  <Users className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold">Organization Portal</h3>
                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  Create campaigns, recruit donors, and analyze donation trends
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border p-6 shadow-sm">
                <div className="rounded-full bg-red-100 p-3 dark:bg-red-800">
                  <User className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold">Patient Portal</h3>
                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  Request blood, find donors, and track request status in real-time
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-red-100 px-3 py-1 text-sm dark:bg-red-800">Process</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">How HeartLink Works</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  A seamless process from donation to transfusion
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 py-12 md:grid-cols-3">
              <div className="flex flex-col items-center space-y-2 rounded-lg p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white">1</div>
                <h3 className="text-xl font-bold">Register & Donate</h3>
                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  Sign up as a donor and schedule your donation at a convenient time and location
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white">2</div>
                <h3 className="text-xl font-bold">Processing & Storage</h3>
                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  Blood is tested, processed, and stored in our inventory system with real-time tracking
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white">3</div>
                <h3 className="text-xl font-bold">Distribution & Transfusion</h3>
                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  Hospitals request blood for patients in need, and our system matches the right donors
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t bg-background">
        <div className="container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between md:py-12">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-red-500" />
            <span className="text-xl font-bold">HeartLink</span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">© 2025 HeartLink. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm font-medium hover:underline">
              Terms of Service
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
