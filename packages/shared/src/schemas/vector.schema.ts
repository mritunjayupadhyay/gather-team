import { z } from 'zod';

export const vector2Schema = z.object({
  x: z.number(),
  y: z.number(),
});

export type Vector2 = z.infer<typeof vector2Schema>;
