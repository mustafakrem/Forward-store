import Image from 'next/image'
import React from 'react'

function ImageContainer({ image, name }: { image: string, name: string }) {
    return (
        <section>
            <div className='relative h-[300px] md:h-[500px] overflow-hidden rounded-md'>
                <Image src={image} alt={name} fill className='object-cover hover:scale-105 transition-transform duration-300' />
            </div>
        </section>
    )
}

export default ImageContainer