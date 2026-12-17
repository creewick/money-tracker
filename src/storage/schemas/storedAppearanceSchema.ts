import * as z from 'zod/mini';

export const storedAppearanceSchema = z.object({
  v: z.literal(1),
  reduceTransparency: z._default(z.boolean(), false),
  reduceMotion: z._default(z.boolean(), false),
});
