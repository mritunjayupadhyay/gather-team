import { z } from 'zod';

import { DIRECTIONS } from '../constants/game.constants';
import { vector2Schema } from './vector.schema';

export const directionSchema = z.enum(DIRECTIONS);

export const playerStateSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(24),
  position: vector2Schema,
  direction: directionSchema,
});

export const playerMoveIntentSchema = z.object({
  direction: directionSchema,
});

export type Direction = z.infer<typeof directionSchema>;
export type PlayerState = z.infer<typeof playerStateSchema>;
export type PlayerMoveIntent = z.infer<typeof playerMoveIntentSchema>;
