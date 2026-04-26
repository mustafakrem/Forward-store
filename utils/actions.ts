'use server'
import { clerkClient, currentUser } from "@clerk/nextjs/server"
import db from "./db"
import { imageSchema, profileSchema, propertySchema, validateWithZodSchema } from "./schema"
import { redirect } from "next/navigation"
import { uploadImage } from "./supabase"
import { file } from "zod"


// Create Profile 
export const createProfileAction = async (prevState: any, formData: FormData) => {
    try {
        const user = await currentUser()
        if (!user) throw new Error('User not found')

        const rowData = Object.fromEntries(formData)
        const validatedFields = profileSchema.parse(rowData)

        await db.profile.create({
            data: {
                clerkId: user.id,
                email: user.emailAddresses[0].emailAddress,
                profileImage: user.imageUrl ?? '',
                ...validatedFields,
            }
        })

        const client = await clerkClient()
        await client.users.updateUserMetadata(user.id, {
            privateMetadata: {
                hasProfile: true
            }
        })

    }

    catch (e) {
        const error = e instanceof Error ? e.message : 'Failed to create profile'
        return { message: error }
    }
    redirect('/')
}


// Fetch Profile Image
export const fetchProfileImage = async () => {
    const user = await currentUser()
    if (!user) return null

    const profile = await db.profile.findUnique({
        where: {
            clerkId: user.id
        },
        select: {
            profileImage: true
        }

    })
    return profile?.profileImage

}

//Get Authenticated User

export const getAuthUser = async () => {
    const user = await currentUser()
    if (!user) throw new Error('You must be logged in to access this page')

    if (!user.privateMetadata.hasProfile) {
        redirect('/profile/create')
    }

    return user;
}

//Render error

const renderError = (error: unknown): { message: string } => {
    return {
        message: error instanceof Error ? error.message : 'Something went wrong'
    }
}


//Fetch Profile

export const fetchProfile = async () => {
    const user = await getAuthUser()
    const profile = await db.profile.findUnique({
        where: {
            clerkId: user.id
        }
    })

    if (!profile) {
        redirect('/profile/create')
    }
    return profile
}

//Update Profile

export const updateProfileAction = async (prevState: any, formData: FormData) => {

    try {
        const user = await getAuthUser()
        const rowData = Object.fromEntries(formData)
        const validatedFields = validateWithZodSchema(profileSchema, rowData)
        await db.profile.update({
            where: {
                clerkId: user.id
            },
            data: validatedFields
        })
        return { message: 'Profile updated successfully' }
    }
    catch (e) {
        return { message: 'Failed to update profile' }
    }

}

//Update profile image

export const updateProfileImageAction = async (prevState: any, formData: FormData) => {
    const user = await getAuthUser()
    try {
        const image = formData.get('profileImage') as File
        const validatedFields = validateWithZodSchema(imageSchema, { profileImage: image })
        const fullPath = await uploadImage(validatedFields.image)
        await db.profile.update({
            where: {
                clerkId: user.id
            },
            data: {
                profileImage: fullPath
            }
        })
        return { message: 'Profile image updated successfully' }
    }

    catch (e) {
        return renderError(e)
    }

}


//Create Property

export const createPropertyAction = async (prevState: any, formData: FormData) => {
    const user = await getAuthUser()
    try {
        const rowData = Object.fromEntries(formData)
        const file = formData.get('image') as File
        const validatedFields = validateWithZodSchema(propertySchema, rowData)
        const validateFile = validateWithZodSchema(imageSchema, { image: file })
        const fullPath = await uploadImage(validateFile.image)
        await db.property.create({
            data: {
                ...validatedFields,
                image: fullPath,
                profileId: user.id,

            }
        })
        return { message: 'Property created successfully' }

    }

    catch (e) {
        return renderError(e)
    }
}


export const fetchPropertyAction = async ({ search = '', category }: { search?: string, category?: string }) => {
    const properties = await db.property.findMany({
        where: {
            ...(category ? { category } : {}),
            OR: [
                { name: { contains: search, mode: 'insensitive' } },
                { country: { contains: search, mode: 'insensitive' } },
                { tagline: { contains: search, mode: 'insensitive' } },
            ]
        },
        select: {
            id: true,
            name: true,
            tagline: true,
            country: true,
            price: true,
            image: true,
            category: true,
        }
    });
    return properties

}


export const fetchFavoriteId = async ({ propertyId }: { propertyId: string }) => {
    const user = await getAuthUser()
    const favorites = await db.favorites.findFirst({
        where: {
            propertyId,
            profileId: user.id
        },
        select: {
            id: true
        }
    })
    return favorites?.id || null

}

export const toggleFavoriteAction = async (prevState: {
    propertyId: string;
    favoriteId: string | null;
}) => {
    const user = await getAuthUser()
    const { propertyId, favoriteId } = prevState
    try {
        if (favoriteId) {
            await db.favorites.delete({
                where: {
                    id: favoriteId,
                }

            })
        }
        else {
            await db.favorites.create({
                data: {
                    propertyId,
                    profileId: user.id,
                }
            })
        }
    }



    catch (e) {
        renderError(e)
    }
    return { message: favoriteId ? 'Property removed from favorites' : 'Property added to favorites' }

}

export const fetchFavorites = async () => {
    const user = await getAuthUser()
    const favorites = await db.favorites.findMany({
        where: {
            profileId: user.id
        },
        select: {
            property: {
                select: {
                    id: true,
                    name: true,
                    tagline: true,
                    country: true,
                    price: true,
                    image: true,
                    category: true,
                }
            }
        }
    })
    return favorites.map((favorite: any) => favorite.property)
}

export const fetchPropertyById = async ({ id }: { id: string }) => {
    return await db.property.findUnique({
        where: {
            id
        },
        include: {
            profile: true
        }
    })
}