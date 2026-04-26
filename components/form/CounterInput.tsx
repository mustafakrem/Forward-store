'use client'
import React, { useState } from 'react'
import { Card, CardHeader } from '../ui/card'
import { Button } from '../ui/button';
import { LucideMinus, LucidePlus } from 'lucide-react';
import { Input } from '../ui/input';

type props = {
    details: string;
    name: string;
}


function CounterInput({ details, name }: props) {

    const [count, setCount] = useState(0)


    return (
        <Card className='w-[30%]'>
            <Input type='hidden' name={name} value={count} />
            <CardHeader className='flex flex-col w-full gap-y-5'>
                <div className='flex flex-col items-start justify-between flex-wrap' >

                    <h2 className='capitalize text-orange-400 text-xl font-bold'>{details}</h2>
                    <p>Specify the number of {name}</p>
                </div>

                <div className='flex items-center gap-4'>
                    <Button
                        variant={'outline'}
                        size={'icon'}
                        type='button'
                        onClick={() => count > 0 ? setCount(count - 1) : 0}
                    >

                        <LucideMinus />
                    </Button>

                    <span className='text-xl font-semibold'>{count}</span>


                    <Button
                        variant={'outline'}
                        size={'icon'}
                        type='button'
                        onClick={() => setCount(count + 1)}
                    >
                        <LucidePlus />
                    </Button>

                </div>
            </CardHeader>
        </Card>
    )
}

export default CounterInput