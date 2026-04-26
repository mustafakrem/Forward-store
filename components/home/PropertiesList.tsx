import { PropertyCardProps } from '@/utils/type'
import React from 'react'
import PropertyCard from '../Card/PropertyCard'

function PropertiesList({ properties }: { properties: PropertyCardProps[] }) {
    return (
        <section className='my-2 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
            {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
            ))}
        </section>
    )
}

export default PropertiesList