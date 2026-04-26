import React from 'react'
import { Label } from '../ui/label'
import { Textarea } from '../ui/textarea'

type props = {
    name: string
    label: string
    defaultValue?: string
}



function TextAreaInputForm({ name, label, defaultValue }: props) {
    return (
        <div className='mb-4'>
            <Label
                htmlFor={name}
                className='capitalize text-sm pl-2 font-medium mb-2'>
                {label}
            </Label>
            <Textarea
                id={name}
                name={name}
                defaultValue={defaultValue || ''}
                required
                className='leading-loose'
            />
        </div>
    )
}

export default TextAreaInputForm