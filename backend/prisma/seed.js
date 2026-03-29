import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {

  // ======================
  // ADMIN
  // ======================

  const hashedPassword = await bcrypt.hash("StrongPassword123!", 12)

  const admin = await prisma.user.upsert({
    where: { email: "admin@test.com" },
    update: {},
    create: {
      email: "admin@test.com",
      password: hashedPassword,
      role: "ADMIN"
    }
  })

  console.log("Admin created:", admin.email)


  // ======================
  // PRODUCTS
  // ======================

  const productA = await prisma.product.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Product A",
      active: true
    }
  })

  const productB = await prisma.product.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "Product B",
      active: true
    }
  })

  console.log("Products seeded")


  // ======================
  // ASSEMBLY LINES
  // ======================

  const lineA = await prisma.assemblyLine.create({
    data: {
      name: "Line A",
      status: 1,
      productId: productA.id
    }
  })

  const lineB = await prisma.assemblyLine.create({
    data: {
      name: "Line B",
      status: 1,
      productId: productB.id
    }
  })

  console.log("Assembly lines created")


  // ======================
  // WORKSTATIONS
  // ======================

  const ws1 = await prisma.workstation.create({
    data: {
      name: "Station 1",
      shortName: "ST1",
      autoStart: false
    }
  })

  const ws2 = await prisma.workstation.create({
    data: {
      name: "Station 2",
      shortName: "ST2",
      autoStart: false
    }
  })

  console.log("Workstations created")


  // ======================
  // ALLOCATIONS
  // ======================

  await prisma.aLAssLineWStationAllocation.createMany({
    data: [
      {
        assemblyLineId: lineA.id,
        workstationId: ws1.id,
        sort: 1
      },
      {
        assemblyLineId: lineA.id,
        workstationId: ws2.id,
        sort: 2
      }
    ]
  })

  console.log("Allocations created")

}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })