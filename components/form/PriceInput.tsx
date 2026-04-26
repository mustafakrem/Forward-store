import React from 'react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'

type props = {
    defaultValue?: number
}




function PriceInput({ defaultValue }: props) {
    return (
        <div className='mb-4'>
            <Label htmlFor="price" className=' capitalize pl-2 text-sm font-medium mb-2'>Price</Label>
            <Input type="number" id='price' name='price' defaultValue={defaultValue || 100} />
        </div>
    )
}

export default PriceInput