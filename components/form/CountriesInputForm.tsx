import React from 'react'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { formattedCountries } from '@/utils/countries'


const name = "country"
function CountriesInputForm() {
    return (
        <div className='mb-2'>
            <Label htmlFor={name} className='block text-sm font-medium mb-2'>
                Country
            </Label>

            <Select name={name} required>
                <SelectTrigger id={name} name={name}>
                    <SelectValue placeholder='Select Country' />
                </SelectTrigger>
                <SelectContent>
                    {
                        formattedCountries.map((item) => {
                            return (
                                <SelectItem key={item.code} value={item.name}>
                                    <span className='flex items-center gap-4'>
                                        <div className='text-xl'>{item.flag}</div>
                                        <div className='text-sm'>{item.name}</div>
                                    </span>
                                </SelectItem>
                            )
                        })
                    }

                </SelectContent>
            </Select>

        </div>
    )
}

export default CountriesInputForm