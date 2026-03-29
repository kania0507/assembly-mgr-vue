import { z } from "zod";
import prisma from "../prisma.js";

/*
  =========================
  VALIDATION SCHEMAS
  =========================
*/

const createSchema = z.object({
  name: z.string().min(1),
  status: z.number().int(),
  productId: z.number().int(),
});

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  status: z.number().int().optional(),
  productId: z.number().int().optional(),
});

/*
  =========================
  GET ALL
  =========================
*/

export const getAllAssemblyLines = async (req, res, next) => {
  try {
    const lines = await prisma.assemblyLine.findMany({
      include: {
        product: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { id: "asc" },
    });

    res.json(lines);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  GET BY ID
  =========================
*/

export const getAssemblyLineById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const line = await prisma.assemblyLine.findUnique({
      where: { id },
      include: {
        product: {
          select: {
            id: true,
            name: true,
          },
        },
        allocations: true,
      },
    });

    if (!line) {
      return res.status(404).json({ error: "Assembly line not found" });
    }

    res.json(line);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  CREATE (ADMIN)
  =========================
*/

export const createAssemblyLine = async (req, res, next) => {
  try {
    const parsed = createSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const { productId } = parsed.data;

    // sprawdzamy czy produkt istnieje
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return res.status(400).json({ error: "Product does not exist" });
    }

    const line = await prisma.assemblyLine.create({
      data: parsed.data,
    });

    res.status(201).json(line);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  UPDATE (ADMIN)
  =========================
*/

export const updateAssemblyLine = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const parsed = updateSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const existing = await prisma.assemblyLine.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: "Assembly line not found" });
    }

    if (parsed.data.productId) {
      const product = await prisma.product.findUnique({
        where: { id: parsed.data.productId },
      });

      if (!product) {
        return res.status(400).json({ error: "Product does not exist" });
      }
    }

    const updated = await prisma.assemblyLine.update({
      where: { id },
      data: parsed.data,
    });

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  DELETE (ADMIN)
  =========================
*/

export const deleteAssemblyLine = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const existing = await prisma.assemblyLine.findUnique({
      where: { id },
      include: { allocations: true },
    });

    if (!existing) {
      return res.status(404).json({ error: "Assembly line not found" });
    }

    // blokada jeśli są przypisane stanowiska
    if (existing.allocations.length > 0) {
      return res.status(400).json({
        error: "Cannot delete assembly line with assigned workstations",
      });
    }

    await prisma.assemblyLine.delete({
      where: { id },
    });

    res.json({ message: "Assembly line deleted" });
  } catch (error) {
    next(error);
  }
};