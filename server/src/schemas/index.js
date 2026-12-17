const { z } = require('zod');

const email = z.string().trim().email().max(254).transform((value) => value.toLowerCase());
const password = z.string().min(10).max(128);
const categories = ['Pop Culture', 'Markets', 'Music', 'Wellness', 'Technology', 'Food & Drink', 'Arts'];

const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email,
  password
});
const loginSchema = z.object({ email, password: z.string().min(1).max(128) });
const eventSchema = z.object({
  title: z.string().trim().min(3).max(140),
  description: z.string().trim().min(10).max(4000),
  date: z.coerce.date(),
  startTime: z.string().trim().max(20).optional(),
  endTime: z.string().trim().max(20).optional(),
  category: z.enum(categories),
  area: z.string().trim().min(2).max(100),
  venue: z.string().trim().min(2).max(180),
  price: z.coerce.number().min(0).max(1000000),
  imageUrl: z.string().trim().max(2048).refine(
    (value) => value.startsWith('/uploads/') || z.string().url().safeParse(value).success,
    'Image URL must be a URL or a local uploaded image path'
  ),
  organizer: z.string().trim().min(2).max(100).optional()
});
const eventQuerySchema = z.object({
  search: z.preprocess((value) => value === '' ? undefined : value, z.string().trim().max(120).optional()),
  date: z.preprocess((value) => value === '' ? undefined : value, z.string().date().optional()),
  category: z.preprocess((value) => value === '' ? undefined : value, z.enum(categories).optional())
});
const idParamSchema = z.object({ id: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid event id') });
const uploadSchema = z.object({ mimetype: z.enum(['image/jpeg', 'image/png', 'image/webp', 'image/gif']) });

module.exports = { registerSchema, loginSchema, eventSchema, eventQuerySchema, idParamSchema, uploadSchema };
