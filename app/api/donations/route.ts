import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const donations = await prisma.monetaryDonation.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(donations);
  } catch (error) {
    console.error("[DONATIONS_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const body = await req.json();
    const { amount, message } = body;

    if (!amount || amount <= 0) {
      return new NextResponse("Invalid amount", { status: 400 });
    }

    const donation = await prisma.monetaryDonation.create({
      data: {
        amount,
        message,
        donorName: session.user?.name || "Anonymous",
        userId: session.user?.id,
      },
    });

    return NextResponse.json(donation);
  } catch (error) {
    console.error("[DONATIONS_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
} 