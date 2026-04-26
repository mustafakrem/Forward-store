import { SignInButton } from '@clerk/nextjs'
import React from 'react'
import { Button } from '../ui/button'
import { FaRegHeart } from 'react-icons/fa'

function CardSignInButton() {
    return (
        <SignInButton mode='modal'>
            <Button
                type='button'
                variant={'outline'}
                size={'icon'}
                className='p-2 cursor-pointer'
            >
                <FaRegHeart />
            </Button>
        </SignInButton>
    )
}

export default CardSignInButton