import { z } from "zod";

export const updateSortSchema = z.object({
  sort: z.number().int()
});