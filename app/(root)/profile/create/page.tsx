import FormButton from '@/components/form/FormButton'
import FormContainer from '@/components/form/FormContainer'
import FormInput from '@/components/form/FormInput'
import { createProfileAction } from '@/utils/actions'
import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import React, { Suspense } from 'react'

export const dynamic = 'force-dynamic'

async function CreateProfilePage() {

    const user = await currentUser();
    if (user?.privateMetadata.hasProfile) {
        redirect('/')
    }

    return (
        <section>
            <h1 className='text-2xl mt-8 mb-4 capitalize font-semibold'>Create your profile</h1>
            <div className='border p-4 rounded-md'>
                <FormContainer actions={createProfileAction}>
                    <FormInput name='firstName' type='text' label='First Name' />
                    <FormInput name='lastName' type='text' label='Last Name' />
                    <FormInput name='userName' type='text' label='User Name' />

                    <FormButton text='Create Profile' className='mt-4' />

                </FormContainer>
            </div>

        </section>
    )
}

export default function CreateProfileAction() {
    return (
        <Suspense>
            <CreateProfilePage />
        </Suspense>
    )
}