import prisma from "../prisma.js"

export const getDashboardStats = async (req, res, next) => {
  try {

    const products = await prisma.product.count()

    const assemblyLines = await prisma.assemblyLine.count()

    const workstations = await prisma.workstation.count()

    res.json({
      products,
      assemblyLines,
      workstations
    })

  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Internal server error" })
  }
}