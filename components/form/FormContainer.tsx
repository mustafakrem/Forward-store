'use client'
import { actionFunction } from '@/utils/type'
import React, { useActionState, useEffect } from 'react'
import { toast } from 'sonner'


const initialState = {
    message: ''
}

function FormContainer({ actions, children }: {
    actions: actionFunction
    children: React.ReactNode

}) {
    const [state, formAction] = useActionState(actions, initialState)

    useEffect(() => {
        toast(state.message)

    }, [state])

    return (
        <form action={formAction}>
            {children}
        </form>
    )
}

export default FormContainer