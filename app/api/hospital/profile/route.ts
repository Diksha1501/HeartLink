import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const hospital = await prisma.hospital.findUnique({
      where: { userId: session.user.id },
      include: {
        user: { select: { name: true, email: true } },
      },
    });

    if (!hospital) {
      return new NextResponse("Hospital profile not found", { status: 404 });
    }

    return NextResponse.json(hospital);
  } catch (error) {
    console.error("[HOSPITAL_PROFILE_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const body = await req.json();
    const { name, address, phoneNumber, license } = body;

    // First check if hospital exists
    const existingHospital = await prisma.hospital.findUnique({
      where: { userId: session.user.id },
    });

    if (!existingHospital) {
      // Create new hospital profile if it doesn't exist
      const newHospital = await prisma.hospital.create({
        data: {
          userId: session.user.id,
          name,
          address,
          phoneNumber,
          license,
        },
      });
      return NextResponse.json(newHospital);
    }

    // Update existing hospital profile
    const updatedHospital = await prisma.hospital.update({
      where: { userId: session.user.id },
      data: {
        name,
        address,
        phoneNumber,
        license,
      },
    });

    return NextResponse.json(updatedHospital);
  } catch (error) {
    console.error("[HOSPITAL_PROFILE_PUT]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
} 