import Link from 'next/link';
import React from 'react'
import { Button } from '../ui/button';

type prop = {
    heading?: string;
    message?: string;
    btnText?: string;
}


function EmptyList({ heading = 'No items in the list', message = 'try to adjust your search or category', btnText = 'Back Home' }: prop) {
    return (
        <div className='flex items-center justify-center flex-col gap-8 my-10'>
            <h1 className='text-2xl font-semibold'>{heading}</h1>
            <p className='text-lg'>{message}</p>
            <Link href={'/'}>
                <Button>{btnText}</Button>
            </Link>
        </div>
    )
}

export default EmptyList