'use client'
import { actionFunction } from '@/utils/type'
import { LucideUser2 } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'
import { Button } from '../ui/button'
import FormContainer from './FormContainer'
import FormImageInput from './FormImageInput'
import FormButton from './FormButton'


type props = {
    children?: React.ReactNode
    text?: string
    action: actionFunction
    name: string
    image: string
}


function ImageContainer(props: props) {
    const { text, action, name, image } = props
    const [isVisible, setIsVisible] = useState(false)
    const userIcon = (<LucideUser2 className='w-24 h-24 rounded-md' />)
    return (
        <div className='flex flex-col items-center pl-4 mb-10'>
            {
                image ? (
                    <Image
                        src={image}
                        alt={name}
                        width={200}
                        height={200}
                        className='border  object-cover rounded-md'

                    />
                )
                    : userIcon}

            <Button
                variant={'outline'}
                size={'sm'}
                className='mt-2 pr-6'
                onClick={() => setIsVisible(!isVisible)}
            >
                {text}
            </Button>

            {
                isVisible && (
                    <div className='animate-in fade-in duration-300'>
                        <FormContainer actions={action}>

                            {props.children}
                            <FormImageInput name='profileImage' />
                            <FormButton size={'sm'} text='Update Image' />

                        </FormContainer>
                    </div>


                )
            }

        </div>
    )
}

export default ImageContainer