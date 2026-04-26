import { Service } from '@/utils/services'
import { LucideFolderCheck } from 'lucide-react'
import React from 'react'

function ServicesProperty({ services }: { services: string }) {
    const servicesList: [Service] = JSON.parse(services as string)
    const noServices = servicesList.every((service) => !service.selected)
    if (!services) return null
    return (
        <div className='mb-4'>
            <div className='grid grid-cols-3 md:grid-cols-2 gap-x-4'>
                {
                    servicesList.map((service) => {
                        if (!service.selected) { return null }
                        return (
                            <div key={service.name} className='flex items-center gap-2'>
                                <LucideFolderCheck className='w-4 h-4' />
                                <span className='text-sm text-muted-foreground'>{service.name}</span>
                            </div>
                        )
                    })
                }

            </div>

        </div>
    )
}

export default ServicesProperty