import React from 'react'
import { Label } from '../ui/label';
import { Input } from '../ui/input';



type props = {
    name: string;

}

function FormImageInput({ name }: props) {
    return (
        <div className='mb-2'>
            <Label htmlFor={name} className='capitalize'>
                Image
            </Label>
            <Input
                type='file'
                id={name}
                name={name}
                accept='image/*'
                className='mt-2 max-w-xs'
                required
            />

        </div>
    )
}

export default FormImageInput