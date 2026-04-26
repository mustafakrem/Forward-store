'use client'
import React from 'react'
import { useFormStatus } from 'react-dom'
import { Button } from '../ui/button'
import { Loader2 } from 'lucide-react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'

function CardFavoriteSubmitButton({ isFavorite }: { isFavorite: boolean }) {
    const { pending } = useFormStatus()
    return (
        <Button
            type='submit'
            size={'icon'}
            disabled={pending}
            className='p-2 cursor-pointer'
        >
            {
                pending ? (<> <Loader2 className='h-4 w-4 animate-spin' /> Please wait</>)
                    :
                    (isFavorite ? <FaHeart className='text-red-400' /> : <FaRegHeart />)

            }

        </Button>
    )
}

export default CardFavoriteSubmitButton