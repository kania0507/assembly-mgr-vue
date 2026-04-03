import { z } from "zod";
import prisma from "../prisma.js";

/*
  =========================
  SCHEMAS (VALIDATION + SANITIZATION)
  =========================
*/

const createProductSchema = z.object({
  name: z.string().min(1).transform(v => v.trim()),
});

const updateProductSchema = z.object({
  name: z.string().min(1).transform(v => v.trim()).optional(),
  active: z.boolean().optional(),
});

/*
  =========================
  GET ALL
  =========================
*/

export const getAllProducts = async (req, res, next) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { id: "asc" },
    });

    res.json(products);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  GET BY ID
  =========================
*/

export const getProductById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  CREATE
  =========================
*/

export const createProduct = async (req, res, next) => {
  try {
    const parsed = createProductSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const product = await prisma.product.create({
      data: parsed.data,
    });

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  UPDATE
  =========================
*/

export const updateProduct = async (req, res, next) => {
  console.log('UPDATE BCKEND:', req.params.id)
  try {
    const id = Number(req.params.id);

    const parsed = updateProductSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const existing = await prisma.product.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: "Product not found" });
    }

    const updated = await prisma.product.update({
      where: { id },
      data: parsed.data,
    });
    console.log('UPDATE BCKEND:', updated.data)
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  DELETE
  =========================
*/

export const deleteProduct = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const existing = await prisma.product.findUnique({
      where: { id },
      include: { lines: true }
    });

    if (!existing) {
      return res.status(404).json({ error: "Product not found" });
    }

    if (existing.lines.length > 0) {
      return res.status(400).json({
        error: "Cannot delete product with assembly lines",
      });
    }

    await prisma.product.delete({
      where: { id },
    });

    res.json({ message: "Product deleted" });
  } catch (error) {
    next(error);
  }
};