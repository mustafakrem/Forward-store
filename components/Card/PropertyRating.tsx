import { FaStar } from 'react-icons/fa'
import React from 'react'

function PropertyRating({ propertyId, inPage }: { propertyId: string, inPage?: boolean }) {
    const rating = 4.5
    const count = 103

    const className = `flex gap-2 items-center my-2 ${inPage ? 'text-sm' : 'text-xs'}`
    const countText = count > 1 ? 'reviews' : 'review'
    const countValue = `${count} ${inPage ? countText : ''}`

    return (
        <span className={className}>
            <FaStar className='w-4 h-4 text-yellow-500' />
            {rating} {countValue}
        </span>
    )
}

export default PropertyRating