import React from 'react'
import { Button } from '../ui/button'
import { FaHeart } from 'react-icons/fa'
import { auth } from '@clerk/nextjs/server'
import CardSignInButton from '../form/CardSignInButton'
import { fetchFavoriteId } from '@/utils/actions'
import FavoriteToggleForm from './FavoriteToggleForm'


async function FavoriteToggleButton({ propertyId }: { propertyId: string }) {

    const { userId } = await auth()
    if (!userId) return <CardSignInButton />

    const favoriteId = await fetchFavoriteId({ propertyId })


    return (
        <FavoriteToggleForm propertyId={propertyId} favoriteId={favoriteId} />
    )
}

export default FavoriteToggleButton