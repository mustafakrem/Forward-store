import { toggleFavoriteAction } from '@/utils/actions'
import React from 'react'
import FormContainer from '../form/FormContainer'
import CardFavoriteSubmitButton from '../form/CardFavoriteSubmitButton'

function FavoriteToggleForm({ propertyId, favoriteId }: { propertyId: string, favoriteId: string | null }) {
    const toggleAction = toggleFavoriteAction.bind(null, { propertyId, favoriteId })
    return (
        <FormContainer actions={toggleAction}>
            <CardFavoriteSubmitButton isFavorite={favoriteId ? true : false} />
        </FormContainer>
    )
}

export default FavoriteToggleForm