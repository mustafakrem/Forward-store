import * as z from 'zod'
import { ZodSchema } from 'zod'
import { services } from './services'


export const profileSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    userName: z.string()
})


export function validateWithZodSchema<T>(schema: ZodSchema<T>, data: unknown): T {
    const result = schema.safeParse(data)
    if (!result.success) {
        const errors = result.error.issues.map((err) => err.message)
        throw new Error(errors.join(', '));
    }
    return result.data
}





export const imageSchema = z.object({
    image: validateFile()
})

function validateFile() {
    const maxUploadFile = 1024 * 1024
    const acceptedFileTypes = ['image/']

    return z.instanceof(File).refine((file) => {
        return !file || file.size <= maxUploadFile
    }, "File size must be less than 1MB")
        .refine((file) => {
            return !file || acceptedFileTypes.some((type) => file.type.startsWith(type))
        }, 'File must be an Image')
}


export const propertySchema = z.object({
    name: z.string().min(3, 'Name must be at least 3 characters long'),
    tagline: z.string()
        .min(3, 'Tagline must be at least 3 characters long')
        .max(100, 'Tagline must be at most 100 characters long').trim(),

    category: z.string()
        .min(3, 'Category must be at least 3 characters long')
        .max(100, 'Category must be at most 100 characters long').trim(),

    price: z.coerce.number().int().min(1, 'Price must be greater than 0'),
    guests: z.coerce.number().int().min(1, 'Guests must be greater than 0'),
    bedrooms: z.coerce.number().int().min(1, 'Bedrooms must be greater than 0'),
    bathrooms: z.coerce.number().int().min(1, 'Bathrooms must be greater than 0'),

    description: z.string()
        .min(10, 'Description must be at least 10 characters long')
        .max(1000, 'Description must be at most 1000 characters long').trim(),

    country: z.string()
        .min(2, 'Country must be at least 3 characters long')
        .max(50, 'Country must be at most 50 characters long').trim(),

    services: z.string()









})
