import { PrismaClient, type BloodType, type Role } from "@prisma/client"
import { hash } from "bcrypt"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Seeding database...")

  // Create admin user
  const adminPassword = await hash("admin123", 10)
  const admin = await prisma.user.upsert({
    where: { email: "admin@heartlink.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@heartlink.com",
      password: adminPassword,
      role: "ADMIN",
      admin: {
        create: {},
      },
    },
  })
  console.log(`Created admin user: ${admin.email} (Password: admin123)`)

  // Create sample donors
  const donors = [
    {
      name: "John Donor",
      email: "john@donor.com",
      password: "donor123",
      bloodType: "A_POSITIVE" as BloodType,
      address: "123 Main St, Anytown, USA",
      phoneNumber: "555-123-4567",
      dateOfBirth: new Date("1990-05-15"),
      gender: "Male",
      weight: 75.5,
      height: 180.0,
    },
    {
      name: "Sarah Donor",
      email: "sarah@donor.com",
      password: "donor123",
      bloodType: "O_NEGATIVE" as BloodType,
      address: "456 Oak Ave, Somewhere, USA",
      phoneNumber: "555-987-6543",
      dateOfBirth: new Date("1985-10-20"),
      gender: "Female",
      weight: 65.0,
      height: 165.0,
    },
    {
      name: "Michael Donor",
      email: "michael@donor.com",
      password: "donor123",
      bloodType: "B_POSITIVE" as BloodType,
      address: "789 Pine St, Elsewhere, USA",
      phoneNumber: "555-456-7890",
      dateOfBirth: new Date("1988-03-25"),
      gender: "Male",
      weight: 80.0,
      height: 185.0,
    },
  ]

  for (const donor of donors) {
    const hashedPassword = await hash(donor.password, 10)
    const createdDonor = await prisma.user.upsert({
      where: { email: donor.email },
      update: {},
      create: {
        name: donor.name,
        email: donor.email,
        password: hashedPassword,
        role: "DONOR" as Role,
        donor: {
          create: {
            bloodType: donor.bloodType,
            address: donor.address,
            phoneNumber: donor.phoneNumber,
            dateOfBirth: donor.dateOfBirth,
            gender: donor.gender,
            weight: donor.weight,
            height: donor.height,
          },
        },
      },
      include: {
        donor: true,
      },
    })

    // Create medical history for donors
    if (createdDonor.donor) {
      await prisma.medicalHistory.create({
        data: {
          donorId: createdDonor.donor.id,
          allergies: Math.random() > 0.5 ? "None" : "Penicillin",
          chronicDiseases: Math.random() > 0.7 ? "None" : "Hypertension",
          medications: Math.random() > 0.6 ? "None" : "Vitamin supplements",
          previousTransfusion: Math.random() > 0.8,
          lastDonationDate: Math.random() > 0.5 ? new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) : null,
          eligibleToDonateSince: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        },
      })
    }

    console.log(`Created donor: ${createdDonor.email} (Password: donor123)`)
  }

  // Create sample hospitals
  const hospitals = [
    {
      name: "Central Hospital",
      email: "central@hospital.com",
      password: "hospital123",
      address: "100 Hospital Way, Cityville, USA",
      phoneNumber: "555-111-2222",
      license: "HC12345",
    },
    {
      name: "Memorial Medical Center",
      email: "memorial@hospital.com",
      password: "hospital123",
      address: "200 Medical Blvd, Townsville, USA",
      phoneNumber: "555-333-4444",
      license: "HC67890",
    },
  ]

  for (const hospital of hospitals) {
    const hashedPassword = await hash(hospital.password, 10)
    const createdHospital = await prisma.user.upsert({
      where: { email: hospital.email },
      update: {},
      create: {
        name: hospital.name,
        email: hospital.email,
        password: hashedPassword,
        role: "HOSPITAL" as Role,
        hospital: {
          create: {
            name: hospital.name,
            address: hospital.address,
            phoneNumber: hospital.phoneNumber,
            license: hospital.license,
          },
        },
      },
      include: {
        hospital: true,
      },
    })
    console.log(`Created hospital: ${createdHospital.email} (Password: hospital123)`)
  }

  // Create sample organizations
  const organizations = [
    {
      name: "Red Heart Foundation",
      email: "redheartfoundation@org.com",
      password: "org123",
      address: "300 Charity St, Helptown, USA",
      phoneNumber: "555-555-5555",
      license: "ORG12345",
    },
    {
      name: "Blood Donors Association",
      email: "blooddonors@org.com",
      password: "org123",
      address: "400 Volunteer Ave, Giveback, USA",
      phoneNumber: "555-666-7777",
      license: "ORG67890",
    },
  ]

  for (const org of organizations) {
    const hashedPassword = await hash(org.password, 10)
    const createdOrg = await prisma.user.upsert({
      where: { email: org.email },
      update: {},
      create: {
        name: org.name,
        email: org.email,
        password: hashedPassword,
        role: "ORGANIZATION" as Role,
        organization: {
          create: {
            name: org.name,
            address: org.address,
            phoneNumber: org.phoneNumber,
            license: org.license,
          },
        },
      },
      include: {
        organization: true,
      },
    })
    console.log(`Created organization: ${createdOrg.email} (Password: org123)`)

    // Create campaigns for organizations
    if (createdOrg.organization) {
      const campaigns = [
        {
          name: "Summer Blood Drive",
          description: "Annual summer blood donation campaign",
          startDate: new Date(Date.now()),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          location: "Central Park",
          target: 100,
          achieved: Math.floor(Math.random() * 70),
        },
        {
          name: "Corporate Donation Day",
          description: "Blood donation drive at local businesses",
          startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
          location: "Business District",
          target: 50,
          achieved: Math.floor(Math.random() * 20),
        },
      ]

      for (const campaign of campaigns) {
        await prisma.campaign.create({
          data: {
            ...campaign,
            organizationId: createdOrg.organization.id,
          },
        })
      }
    }
  }

  // Create sample patients
  const patients = [
    {
      name: "Alice Patient",
      email: "alice@patient.com",
      password: "patient123",
      bloodType: "A_POSITIVE" as BloodType,
      rhFactor: "positive",
    },
    {
      name: "Bob Patient",
      email: "bob@patient.com",
      password: "patient123",
      bloodType: "O_NEGATIVE" as BloodType,
      rhFactor: "negative",
    },
    {
      name: "Carol Patient",
      email: "carol@patient.com",
      password: "patient123",
      bloodType: "B_POSITIVE" as BloodType,
      rhFactor: "positive",
    },
  ]

  for (const patient of patients) {
    const hashedPassword = await hash(patient.password, 10)
    const createdPatient = await prisma.user.upsert({
      where: { email: patient.email },
      update: {},
      create: {
        name: patient.name,
        email: patient.email,
        password: hashedPassword,
        role: "PATIENT" as Role,
        patient: {
          create: {
            bloodType: patient.bloodType,
            rhFactor: patient.rhFactor,
          },
        },
      },
      include: {
        patient: true,
      },
    })

    // Create medical history for patients
    if (createdPatient.patient) {
      await prisma.medicalHistory.create({
        data: {
          patientId: createdPatient.patient.id,
          allergies: Math.random() > 0.5 ? "None" : "Sulfa drugs",
          chronicDiseases: Math.random() > 0.5 ? "None" : "Diabetes",
          medications: Math.random() > 0.5 ? "None" : "Insulin",
          previousTransfusion: Math.random() > 0.5,
        },
      })
    }

    console.log(`Created patient: ${createdPatient.email} (Password: patient123)`)
  }

  // Create sample blood inventory
  const bloodTypes = [
    "A_POSITIVE",
    "A_NEGATIVE",
    "B_POSITIVE",
    "B_NEGATIVE",
    "AB_POSITIVE",
    "AB_NEGATIVE",
    "O_POSITIVE",
    "O_NEGATIVE",
  ]

  for (const bloodType of bloodTypes) {
    const inventory = await prisma.inventory.upsert({
      where: {
        id: `inventory-${bloodType}`,
      },
      update: {
        units: Math.floor(Math.random() * 50) + 10, // Random between 10-60
      },
      create: {
        id: `inventory-${bloodType}`,
        bloodType: bloodType as BloodType,
        units: Math.floor(Math.random() * 50) + 10, // Random between 10-60
      },
    })

    console.log(`Created inventory for ${bloodType}: ${inventory.units} units`)
  }

  // Create sample donations
  const donorUsers = await prisma.user.findMany({
    where: { role: "DONOR" },
    include: { donor: true },
  })

  for (const donorUser of donorUsers) {
    if (donorUser.donor) {
      // Create 1-3 donations per donor
      const numDonations = Math.floor(Math.random() * 3) + 1

      for (let i = 0; i < numDonations; i++) {
        const donationDate = new Date(Date.now() - (i * 90 + Math.random() * 30) * 24 * 60 * 60 * 1000)
        const expiryDate = new Date(donationDate)
        expiryDate.setDate(expiryDate.getDate() + 42) // Blood typically expires after 42 days

        const donation = await prisma.donation.create({
          data: {
            donorId: donorUser.donor.id,
            bloodType: donorUser.donor.bloodType,
            units: 1,
            donationDate,
            expiryDate,
            status: Math.random() > 0.3 ? "Available" : "Used",
            inventoryId: `inventory-${donorUser.donor.bloodType}`,
          },
        })

        console.log(`Created donation for ${donorUser.name} on ${donationDate.toDateString()}`)
      }
    }
  }

  // Create sample blood requests
  const patientUsers = await prisma.user.findMany({
    where: { role: "PATIENT" },
    include: { patient: true },
  })

  const hospitalUsers = await prisma.user.findMany({
    where: { role: "HOSPITAL" },
    include: { hospital: true },
  })

  if (hospitalUsers.length > 0 && patientUsers.length > 0) {
    for (const patientUser of patientUsers) {
      if (patientUser.patient) {
        // Create 1-2 requests per patient
        const numRequests = Math.floor(Math.random() * 2) + 1

        for (let i = 0; i < numRequests; i++) {
          const hospital = hospitalUsers[Math.floor(Math.random() * hospitalUsers.length)]

          if (hospital.hospital) {
            const requestDate = new Date(Date.now() - (i * 15 + Math.random() * 10) * 24 * 60 * 60 * 1000)
            const urgencyLevels = ["STANDARD", "URGENT", "CRITICAL"]
            const statusOptions = ["PENDING", "MATCHED", "FULFILLED", "CANCELLED"]
            const urgency = urgencyLevels[Math.floor(Math.random() * urgencyLevels.length)]
            const status = statusOptions[Math.floor(Math.random() * statusOptions.length)]

            const fulfilledAt =
              status === "FULFILLED"
                ? new Date(requestDate.getTime() + Math.floor(Math.random() * 3) * 24 * 60 * 60 * 1000)
                : null

            const request = await prisma.request.create({
              data: {
                patientId: patientUser.patient.id,
                hospitalId: hospital.hospital.id,
                bloodType: patientUser.patient.bloodType,
                units: Math.floor(Math.random() * 3) + 1,
                urgency: urgency as any,
                status: status as any,
                description: `Blood transfusion needed for ${patientUser.name}`,
                createdAt: requestDate,
                fulfilledAt,
              },
            })

            console.log(`Created blood request for ${patientUser.name} at ${hospital.name} (${status})`)
          }
        }
      }
    }
  }

  // Create sample appointments
  for (const donorUser of donorUsers) {
    if (donorUser.donor) {
      // Create 1-2 appointments per donor
      const numAppointments = Math.floor(Math.random() * 2) + 1

      for (let i = 0; i < numAppointments; i++) {
        const futureDate = new Date(Date.now() + (i * 7 + Math.random() * 30) * 24 * 60 * 60 * 1000)
        const statusOptions = ["Scheduled", "Completed", "Cancelled"]
        const status = i === 0 ? "Scheduled" : statusOptions[Math.floor(Math.random() * statusOptions.length)]

        const appointment = await prisma.appointment.create({
          data: {
            donorId: donorUser.donor.id,
            date: futureDate,
            status,
            location: Math.random() > 0.5 ? "Central Blood Bank" : "Memorial Blood Center",
            notes: Math.random() > 0.7 ? "Please bring ID" : null,
          },
        })

        console.log(`Created appointment for ${donorUser.name} on ${futureDate.toDateString()} (${status})`)
      }
    }
  }

  console.log("✅ Seeding complete!")
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
