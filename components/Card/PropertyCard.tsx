import { formattedCountries } from '@/utils/countries'
import { formatPrice } from '@/utils/format'
import { PropertyCardProps } from '@/utils/type'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import PropertyRating from './PropertyRating'
import FavoriteToggleButton from './FavoriteToggleButton'
import CountryFlag from './CountryFlag'

function PropertyCard({ property }: { property: PropertyCardProps }) {
    const { name, tagline, image, price, country, id: propertyId } = property
    return (
        <div className='border rounded-md p-4 hover:scale-105 transition-transform duration-300 group relative'>
            <div className='absolute top-5 right-5 z-100'>
                <FavoriteToggleButton propertyId={propertyId} />
            </div>

            <Link href={`properties/${propertyId}`}>

                <div className='relative h-[300px] overflow-hidden rounded-md'>
                    <Image src={image} alt={name} fill className='object-cover hover:scale-105 transition-transform duration-300' />
                </div>
                <PropertyRating propertyId={propertyId} inPage={false} />

                <div className='flex justify-between'>
                    <h1 className='text-lg mt-1 font-semibold'>{name}</h1>
                </div>
                <p className='my-2 text-sm text-muted-foreground'>{tagline}</p>

                <div className='flex items-center mt-1 justify-between'>
                    <p className='text-sm mt-1'>
                        {formatPrice(price)} / night
                    </p>
                    <CountryFlag countryCode={country} />

                </div>

                <div className='absoulte top-5 right-5'>

                </div>
            </Link>

        </div>
    )
}

export default PropertyCard