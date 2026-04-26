'use client'
import React, { useState } from 'react'
import { Input } from '../ui/input'
import { Checkbox } from '../ui/checkbox'
import { Label } from '../ui/label'
import { Service, services } from '@/utils/services'
import { Card } from '../ui/card'

function ServicesInput({ dafaultServices }: { dafaultServices?: Service[] }) {
    const [selectedServices, setSelectedServices] = useState<Service[]>(dafaultServices || services);

    const handleServiceChange = (selectedServices: Service) => {
        setSelectedServices((prev: Service[]) => {
            return prev.map((a) => {
                if (a.name === selectedServices.name) {
                    return ({ ...a, selected: !a.selected })
                }
                return a
            })
        })
    }
    return (
        <Card className='my-4 px-4'>

            <Input type='hidden' name='services' value={JSON.stringify(selectedServices)} />
            <h2 className='text-xl capitalize font-semibold mb-2'>Select the best services for your property</h2>

            <div className='grid grid-cols-4 gap-4'>

                {
                    selectedServices.map((ser) => (
                        <div key={ser.name} className='flex items-center gap-2'>
                            <Checkbox
                                id={ser.name}
                                checked={ser.selected}
                                onCheckedChange={() => handleServiceChange(ser)}
                            />
                            <Label className='flex items-center' htmlFor={ser.name}><ser.icon /> {ser.name}</Label>


                        </div>
                    ))
                }
            </div>
        </Card>
    )
}

export default ServicesInput