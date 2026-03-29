import { z } from "zod";
import prisma from "../prisma.js";

/*
  =========================
  VALIDATION SCHEMAS
  =========================
*/

const createSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  pcName: z.string().optional().nullable(),
  autoStart: z.boolean().optional(),
});

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  shortName: z.string().min(1).optional(),
  pcName: z.string().optional().nullable(),
  autoStart: z.boolean().optional(),
});

/*
  =========================
  GET ALL
  =========================
*/

export const getAllWorkstations = async (req, res, next) => {
  try {
    const workstations = await prisma.workstation.findMany({
      orderBy: { id: "asc" },
    });

    res.json(workstations);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  GET BY ID
  =========================
*/

export const getWorkstationById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const workstation = await prisma.workstation.findUnique({
      where: { id },
    });

    if (!workstation) {
      return res.status(404).json({ error: "Workstation not found" });
    }

    res.json(workstation);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  CREATE (ADMIN)
  =========================
*/

export const createWorkstation = async (req, res, next) => {
  try {
    const parsed = createSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const workstation = await prisma.workstation.create({
      data: parsed.data,
    });

    res.status(201).json(workstation);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  UPDATE (ADMIN)
  =========================
*/

export const updateWorkstation = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const parsed = updateSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const existing = await prisma.workstation.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: "Workstation not found" });
    }

    const updated = await prisma.workstation.update({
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

export const deleteWorkstation = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const existing = await prisma.workstation.findUnique({
      where: { id },
      include: { allocations: true },
    });

    if (!existing) {
      return res.status(404).json({ error: "Workstation not found" });
    }

    // blokada jeśli są powiązania
    if (existing.allocations.length > 0) {
      return res.status(400).json({
        error: "Cannot delete workstation assigned to assembly lines",
      });
    }

    await prisma.workstation.delete({
      where: { id },
    });

    res.json({ message: "Workstation deleted" });
  } catch (error) {
    next(error);
  }
};