import { z } from 'zod';

import { playerStateSchema } from './player.schema';

export const worldStateSchema = z.object({
  players: z.array(playerStateSchema),
});

export type WorldState = z.infer<typeof worldStateSchema>;
