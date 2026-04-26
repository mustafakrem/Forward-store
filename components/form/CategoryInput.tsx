import React from 'react'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { categories } from '@/utils/categories'




function CategoryInput() {
    const name = 'category'
    return (
        <div className='mb-4 w-full'>

            <Label htmlFor={name} className='capitalize text-sm font-medium mb-2'>Category</Label>
            <Select name={name} required>
                <SelectTrigger id={name} name={name}>
                    <SelectValue placeholder='Select Category' />
                </SelectTrigger>
                <SelectContent>
                    {
                        categories.map((item) => {
                            return (
                                <SelectItem key={item.label} value={item.label}>
                                    <span className='flex items-center gap-2'>
                                        <item.icon />
                                        {item.label}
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

export default CategoryInput