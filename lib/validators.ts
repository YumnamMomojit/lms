import * as z from 'zod';

export const companionFormSchema = z.object({
  name: z.string().min(1, { message: 'Name is required.' }),
  subject: z.string().min(1, { message: 'Subject is required.' }),
  topic: z.string().min(10, { message: 'Topic must be at least 10 characters long.' }),
  voice: z.enum(['male', 'female'], { required_error: 'Please select a voice.' }),
  style: z.enum(['formal', 'casual'], { required_error: 'Please select a style.' }),
  duration: z.coerce.number().min(5, { message: 'Duration must be at least 5 minutes.' }),
});
