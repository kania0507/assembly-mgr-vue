import { z } from "zod";

export const createAllocationSchema = z.object({
  assemblyLineId: z.number().int(),
  workstationId: z.number().int()
});