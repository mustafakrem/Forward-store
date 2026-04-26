import { formatQuantity } from '@/utils/format'
import { BedDouble, Bath, Users } from 'lucide-react'

type PropertyDetailsProps = {
    details: {
        bedrooms: number
        bathrooms: number
        guests: number
    }
}

function PropertyDetails({ details: { bedrooms, bathrooms, guests } }: PropertyDetailsProps) {
    return (
        <div className='flex flex-wrap items-center gap-4 text-sm text-muted-foreground'>
            <span className='flex items-center gap-1.5'>
                <BedDouble className='w-4 h-4' />
                {formatQuantity(bedrooms, 'bedroom')}
            </span>
            <span className='flex items-center gap-1.5'>
                <Bath className='w-4 h-4' />
                {formatQuantity(bathrooms, 'bathroom')}
            </span>
            <span className='flex items-center gap-1.5'>
                <Users className='w-4 h-4' />
                {formatQuantity(guests, 'guest')}
            </span>
        </div>
    )
}

export default PropertyDetails