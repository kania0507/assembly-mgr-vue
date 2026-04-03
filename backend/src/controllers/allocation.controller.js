import prisma from "../prisma.js";

import { createAllocationSchema } from "../dto/create-allocation.dto.js";
import { updateSortSchema } from "../dto/update-sort.dto.js";

/*
  =========================
  GET ALL
  =========================
*/
export const getAllocations = async (req, res, next) => {
  try {
    const productId = req.query.productId
      ? Number(req.query.productId)
      : undefined;

if (productId && isNaN(productId)) {
  return res.status(400).json({ error: "Invalid productId" });
}

    const assemblyLineId = req.query.assemblyLineId
      ? Number(req.query.assemblyLineId)
      : undefined;

    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 10;

    const skip = (page - 1) * limit;

    const allocations = await prisma.aLAssLineWStationAllocation.findMany({
      where: {
        ...(assemblyLineId && { assemblyLineId }),
        ...(productId && {
          assemblyLine: { productId }
        }),
      },
      include: {
        assemblyLine: {
          select: { id: true, name: true, productId: true },
        },
        workstation: {
          select: { id: true, name: true, shortName: true },
        },
      },
      orderBy: { sort: "asc" },
      skip,
      take: limit
    });

    res.json(allocations);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  CREATE
  =========================
*/
export const createAllocation = async (req, res, next) => {
  try {
    const parsed = createAllocationSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const { assemblyLineId, workstationId } = parsed.data;

    const line = await prisma.assemblyLine.findUnique({
      where: { id: assemblyLineId },
    });

    if (!line) {
      return res.status(400).json({ error: "Assembly line not found" });
    }

    const workstation = await prisma.workstation.findUnique({
      where: { id: workstationId },
    });

    if (!workstation) {
      return res.status(400).json({ error: "Workstation not found" });
    }

    const existing = await prisma.aLAssLineWStationAllocation.findFirst({
      where: { assemblyLineId, workstationId },
    });

    if (existing) {
      return res.status(400).json({
        error: "Workstation already assigned to this assembly line",
      });
    }

    const last = await prisma.aLAssLineWStationAllocation.findFirst({
      where: { assemblyLineId },
      orderBy: { sort: "desc" },
    });

    const nextSort = last ? last.sort + 1 : 1;

    const allocation = await prisma.aLAssLineWStationAllocation.create({
      data: {
        assemblyLineId,
        workstationId,
        sort: nextSort,
      },
    });

    res.status(201).json(allocation);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  UPDATE SORT
  =========================
*/
export const updateAllocationSort = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const parsed = updateSortSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const existing = await prisma.aLAssLineWStationAllocation.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: "Allocation not found" });
    }

    const updated = await prisma.aLAssLineWStationAllocation.update({
      where: { id },
      data: { sort: parsed.data.sort },
    });

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

/*
  UPDATE ALLOCATION
*/
export const updateAllocation = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const parsed = updateAllocationSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const existing = await prisma.aLAssLineWStationAllocation.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: "Allocation not found" });
    }

    const updated = await prisma.aLAssLineWStationAllocation.update({
      where: { id },
      data: parsed.data,
    });

    res.json(updated);
  } catch (err) {
    next(err);
  }
};


/*
  =========================
  DELETE
  =========================
*/
export const deleteAllocation = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    await prisma.$transaction(async (tx) => {

      const existing = await tx.aLAssLineWStationAllocation.findUnique({
        where: { id },
      });

      if (!existing) {
        throw new Error("Allocation not found");
      }

      const assemblyLineId = existing.assemblyLineId;

      await tx.aLAssLineWStationAllocation.delete({
        where: { id },
      });

      const allocations = await tx.aLAssLineWStationAllocation.findMany({
        where: { assemblyLineId },
        orderBy: { sort: "asc" },
      });

      for (let i = 0; i < allocations.length; i++) {
        await tx.aLAssLineWStationAllocation.update({
          where: { id: allocations[i].id },
          data: { sort: i + 1 },
        });
      }

    });

    res.json({ message: "Allocation removed" });

  } catch (error) {
    if (error.message === "Allocation not found") {
      return res.status(404).json({ error: error.message });
    }

    next(error);
  }
};