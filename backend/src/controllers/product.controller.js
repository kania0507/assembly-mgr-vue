import { z } from "zod";
import prisma from "../prisma.js";

/*
  =========================
  VALIDATION SCHEMAS
  =========================
*/

const createProductSchema = z.object({
  name: z.string().min(1),
});

const updateProductSchema = z.object({
  name: z.string().min(1).optional(),
  active: z.boolean().optional(),
});

/*
  =========================
  GET ALL PRODUCTS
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
  GET PRODUCT BY ID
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

  if (existing.lines.length > 0) {
    return res.status(400).json({
      error: "Cannot delete product with assembly lines",
  });
  }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  CREATE PRODUCT (ADMIN)
  =========================
*/

export const createProduct = async (req, res, next) => {
  try {
    const parsed = createProductSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const { name } = parsed.data;

    const product = await prisma.product.create({
      data: { name },
    });

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

/*
  =========================
  UPDATE PRODUCT (ADMIN)
  =========================
*/

export const updateProduct = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const parsed = updateProductSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const existing = await prisma.product.findUnique({
      where: { id },
      // include: { lines: true },
    });

    if (!existing) {
      return res.status(404).json({ error: "Product not found" });
    }
/*
  if (existing.lines.length > 0) {
    return res.status(400).json({
      error: "Cannot delete product with assembly lines",
    });
  }
*/
    const updated = await prisma.product.update({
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
  DELETE PRODUCT (ADMIN)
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