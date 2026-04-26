import React from 'react'
import { Label } from '../ui/label';
import { Input } from '../ui/input';


type FormInputProps = {
    name: string;
    type: string;
    label: string;
    placeholder?: string;
    defaultValue?: string;
}


function FormInput({ name, type, label, placeholder, defaultValue }: FormInputProps) {
    return (
        <div className='mb-4'>
            <Label className='mb-2 pl-2' htmlFor={name}>{label}</Label>
            <Input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder || `Enter your ${name}`}
                defaultValue={defaultValue}
                required
            />
        </div>
    )
}

export default FormInput