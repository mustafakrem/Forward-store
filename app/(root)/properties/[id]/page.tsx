import FavoriteToggleButton from '@/components/Card/FavoriteToggleButton'
import PropertyRating from '@/components/Card/PropertyRating'
import BookingCalender from '@/components/property/BookingCalender'
import PropertyBreadcrumb from '@/components/property/Breadcrumb'
import ImageContainer from '@/components/property/ImageContainer'
import PropertyDetails from '@/components/property/PropertyDetails'
import PropertyMap from '@/components/property/PropertyMap'
import ServicesProperty from '@/components/property/ServicesProperty'
import ShareProperty from '@/components/property/ShareProperty'
import { fetchPropertyById } from '@/utils/actions'
import { formatPrice } from '@/utils/format'
import { MapPin } from 'lucide-react'

async function PropertyId({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const property = await fetchPropertyById({ id })
    const details = {
        bedrooms: property?.bedrooms ?? 0,
        bathrooms: property?.bathrooms ?? 0,
        guests: property?.guests ?? 0,
    }

    return (
        <main className='max-w-6xl mx-auto px-4 sm:px-6 py-8'>
            {/* Breadcrumb */}
            <PropertyBreadcrumb name={property?.name || 'Not found!'} />

            {/* Title + Actions Row */}
            <div className='mt-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4'>
                <div>
                    <h1 className='text-2xl sm:text-3xl font-bold tracking-tight text-foreground'>
                        {property?.name}
                    </h1>
                    <p className='mt-1 text-muted-foreground text-sm capitalize'>
                        {property?.tagline}
                    </p>
                    <div className='flex items-center gap-1.5 mt-2 text-sm text-muted-foreground'>
                        <MapPin className='w-3.5 h-3.5' />
                        <span>{property?.country}</span>
                    </div>
                </div>

                <div className='flex items-center gap-2 shrink-0'>
                    <ShareProperty />
                    <FavoriteToggleButton propertyId={property?.id || ''} />
                </div>
            </div>

            {/* Hero Image */}
            <div className='mt-6'>
                <ImageContainer image={property?.image || ''} name={property?.name || ''} />
            </div>

            {/* Two-column layout */}
            <div className='mt-10 lg:grid lg:grid-cols-3 lg:gap-12'>

                {/* Left — Details */}
                <div className='lg:col-span-2 space-y-8'>

                    {/* Rating + Details row */}
                    <div className='flex flex-wrap items-center gap-4 pb-6 border-b'>
                        <PropertyRating propertyId={property?.id || ''} inPage={true} />
                        <span className='text-muted-foreground'>·</span>
                        <PropertyDetails details={details} />
                    </div>

                    {/* Category badge */}
                    <div className='flex items-center gap-2'>
                        <span className='inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary capitalize'>
                            {property?.category}
                        </span>
                    </div>

                    {/* Description */}
                    <div>
                        <h2 className='text-lg font-semibold mb-2 text-orange-400'>About this place</h2>
                        <p className='text-muted-foreground leading-relaxed text-sm'>
                            {property?.description}
                        </p>
                    </div>
                    <section>
                        <hr className='my-4' />
                        <h2 className='text-lg font-semibold mb-2  text-orange-400'>Services</h2>
                        <ServicesProperty services={property?.services || ''} />
                    </section>

                </div>


                {/* Right — Booking card */}
                <div className='lg:col-span-1 mt-10 lg:mt-0'>
                    <div className='sticky top-24 rounded-2xl border bg-card shadow-sm p-6 space-y-5'>
                        <div>
                            <span className='text-2xl font-bold text-foreground'>
                                {formatPrice(property?.price ?? 0)}
                            </span>
                            <span className='text-muted-foreground text-sm ml-1'>/ night</span>
                        </div>

                        <div className='rounded-xl overflow-hidden border'>
                            <BookingCalender />
                        </div>

                        <button className='w-full rounded-xl bg-primary text-primary-foreground py-3 text-sm font-semibold hover:bg-primary/90 transition-colors'>
                            Reserve
                        </button>

                        <p className='text-center text-xs text-muted-foreground'>You won't be charged yet</p>
                    </div>
                </div>

            </div>
            <section>
                <hr className='my-4' />
                <h2 className='text-lg font-semibold mb-2  text-orange-400'>Location</h2>
                <PropertyMap countryCode={property?.country || ''} />
            </section>
        </main>
    )
}

export default PropertyId