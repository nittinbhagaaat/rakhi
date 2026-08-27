import { z } from 'zod';

export const PhotoSchemaInput = z.object({
  url: z.string().min(1, 'Photo URL is required'),
  publicId: z.string().optional(),
  order: z.number().int().nonnegative(),
  alt: z.string().optional(),
});

export const SurpriseInputSchema = z.object({
  creator: z.object({
    name: z.string().min(1, 'Your name is required').max(50, 'Name must be 50 characters or less'),
  }),
  recipient: z.object({
    name: z.string().min(1, "Sibling's name is required").max(50, "Sibling's name must be 50 characters or less"),
    type: z.enum(['brother', 'sister'], {
      message: 'Please choose if this is for a brother or sister',
    }),
  }),
  note: z.string().min(1, 'Please write a personal note').max(2000, 'Note must be 2000 characters or less'),
  rakhiTemplate: z.enum(['classic', 'golden', 'floral', 'fun', 'magical'], {
    message: 'Please select a Rakhi template',
  }),
  virtualGift: z.enum(['flower', 'chocolate', 'award', 'crown', 'mystery', 'wish-star'], {
    message: 'Please select a virtual gift',
  }),
  photos: z.array(PhotoSchemaInput).max(10, 'You can upload up to 10 photos only').default([]),
  status: z.enum(['draft', 'published']).default('draft'),
});

export type SurpriseInput = z.infer<typeof SurpriseInputSchema>;
