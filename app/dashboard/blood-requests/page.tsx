"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Loader2 } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { BloodType, UrgencyLevel, RequestStatus } from "@prisma/client"

const bloodTypeOptions = [
  { value: "A_POSITIVE", label: "A+" },
  { value: "A_NEGATIVE", label: "A-" },
  { value: "B_POSITIVE", label: "B+" },
  { value: "B_NEGATIVE", label: "B-" },
  { value: "AB_POSITIVE", label: "AB+" },
  { value: "AB_NEGATIVE", label: "AB-" },
  { value: "O_POSITIVE", label: "O+" },
  { value: "O_NEGATIVE", label: "O-" },
]

const urgencyOptions = [
  { value: "CRITICAL", label: "Critical" },
  { value: "URGENT", label: "Urgent" },
  { value: "STANDARD", label: "Standard" },
]

export default function PatientBloodRequestsPage() {
  const { data: session } = useSession()
  const { toast } = useToast()
  const [requests, setRequests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    bloodType: "",
    units: "",
    urgency: "",
    description: "",
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchRequests()
  }, [])

  const fetchRequests = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/blood-requests")
      if (res.ok) {
        const data = await res.json()
        // Filter requests for this patient
        const patientId = session?.user?.id
        setRequests(data.filter((r: any) => r.patientId === patientId))
      }
    } catch (e) {
      toast({ title: "Error", description: "Failed to load requests", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSelect = (name: string, value: string) => {
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await fetch("/api/blood-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bloodType: form.bloodType,
          units: Number(form.units),
          urgency: form.urgency,
          description: form.description,
          patientId: session?.user?.id,
        }),
      })
      if (res.ok) {
        toast({ title: "Request submitted" })
        setForm({ bloodType: "", units: "", urgency: "", description: "" })
        fetchRequests()
      } else {
        const error = await res.text()
        throw new Error(error)
      }
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Request Blood</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-1">Blood Type</label>
              <Select value={form.bloodType} onValueChange={v => handleSelect("bloodType", v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select blood type" />
                </SelectTrigger>
                <SelectContent>
                  {bloodTypeOptions.map(opt => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block mb-1">Units</label>
              <Input name="units" type="number" min={1} value={form.units} onChange={handleChange} required />
            </div>
            <div>
              <label className="block mb-1">Urgency</label>
              <Select value={form.urgency} onValueChange={v => handleSelect("urgency", v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select urgency" />
                </SelectTrigger>
                <SelectContent>
                  {urgencyOptions.map(opt => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block mb-1">Description (optional)</label>
              <Textarea name="description" value={form.description} onChange={handleChange} />
            </div>
            <Button type="submit" disabled={submitting} className="w-full">
              {submitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Submit Request
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Blood Requests</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Loading...</div>
          ) : requests.length === 0 ? (
            <div className="text-muted-foreground">No requests found.</div>
          ) : (
            <div className="space-y-4">
              {requests.map((req) => (
                <div key={req.id} className="border rounded p-3 flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="font-medium">{req.bloodType.replace("_", "+").replace("POSITIVE", "+").replace("NEGATIVE", "-")}</div>
                    <div className="text-xs text-muted-foreground">{req.units} units &middot; {req.urgency}</div>
                    {req.description && <div className="text-xs mt-1">{req.description}</div>}
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      req.status === "FULFILLED"
                        ? "bg-green-100 text-green-800"
                        : req.status === "PENDING"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-800"
                    }`}>
                      {req.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
