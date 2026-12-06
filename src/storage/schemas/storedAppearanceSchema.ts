import { z } from 'zod';

export const storedAppearanceSchema = z.object({
  v: z.literal(1),
  reduceTransparency: z.boolean().default(false),
  reduceMotion: z.boolean().default(false),
});
