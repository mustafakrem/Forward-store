import FormButton from '@/components/form/FormButton'
import FormContainer from '@/components/form/FormContainer'
import { fetchProfile, updateProfileAction, updateProfileImageAction } from '@/utils/actions'
import FormInput from '@/components/form/FormInput'
import ImageContainer from '@/components/form/ImageContainer'
import React, { Suspense } from 'react'

export const dynamic = 'force-dynamic'

async function EditProfileContent() {
    const profile = await fetchProfile()
    return (
        <section>

            <h1 className='text-2xl capitalize font-semibold mb-8 mt-8'>Edit your Profile Image</h1>
            <div className='flex mt-8 border rounded-md pt-2 items-center justify-center'>
                <ImageContainer
                    action={updateProfileImageAction}
                    name={profile.userName}
                    image={profile.profileImage}
                    text='Update Image'
                />

            </div>


            <h1 className='text-2xl capitalize font-semibold mb-8 mt-8'>Edit your Profile Info</h1>

            <div className='border p-4 rounded-md'>

                <FormContainer actions={updateProfileAction}>
                    <FormInput name='firstName' type='text' label='First Name' defaultValue={profile?.firstName} />
                    <FormInput name='lastName' type='text' label='Last Name' defaultValue={profile?.lastName} />
                    <FormInput name='userName' type='text' label='UserName' defaultValue={profile?.userName} />

                    <FormButton text='Update Profile' className='mt-4' />

                </FormContainer>
            </div>
        </section>
    )
}

export default function EditProfile() {
    return (
        <Suspense>
            <EditProfileContent />
        </Suspense>
    )
}