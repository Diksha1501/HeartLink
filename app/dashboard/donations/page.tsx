"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface Donation {
  id: string;
  amount: number;
  donorName: string;
  message: string;
  createdAt: string;
}

export default function DonationsPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user) {
      router.push("/login");
      return;
    }

    // Fetch donations
    const fetchDonations = async () => {
      try {
        const response = await fetch("/api/donations");
        if (response.ok) {
          const data = await response.json();
          setDonations(data);
        }
      } catch (error) {
        console.error("Error fetching donations:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, [session, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Donations</h1>
      
      <div className="grid gap-6">
        {donations.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-gray-500">No donations yet.</p>
            </CardContent>
          </Card>
        ) : (
          donations.map((donation) => (
            <Card key={donation.id}>
              <CardHeader>
                <CardTitle>{donation.donorName}</CardTitle>
                <CardDescription>
                  Donated on {new Date(donation.createdAt).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">${donation.amount}</p>
                {donation.message && (
                  <p className="mt-2 text-gray-600">{donation.message}</p>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
} 