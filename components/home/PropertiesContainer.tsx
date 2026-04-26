import { fetchPropertyAction } from '@/utils/actions'
import { PropertyCardProps } from '@/utils/type'
import React from 'react'
import EmptyList from './EmptyList'
import PropertiesList from './PropertiesList'




async function PropertiesContainer({ category, search }: { category?: string, search?: string }) {
    const properties: PropertyCardProps[] = await fetchPropertyAction({ category, search })


    if (properties.length === 0) {
        return <EmptyList
            heading='No items in the list'
            message='try to adjust your search or category'
            btnText='back home'
        />
    }
    return (
        <PropertiesList properties={properties} />

    )
}

export default PropertiesContainer