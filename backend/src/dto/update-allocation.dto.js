import { z } from "zod";

export const updateAllocationSchema = z.object({
  assemblyLineId: z.number(),
  workstationId: z.number(),
});