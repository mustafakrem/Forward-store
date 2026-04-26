import CategoryInput from '@/components/form/CategoryInput'
import CounterInput from '@/components/form/CounterInput'
import CountriesInputForm from '@/components/form/CountriesInputForm'
import FormButton from '@/components/form/FormButton'
import FormContainer from '@/components/form/FormContainer'
import FormImageInput from '@/components/form/FormImageInput'
import FormInput from '@/components/form/FormInput'
import PriceInput from '@/components/form/PriceInput'
import ServicesInput from '@/components/form/ServicesInput'
import TextAreaInputForm from '@/components/form/TextAreaInputForm'
import { createPropertyAction } from '@/utils/actions'
import React from 'react'

function page() {
    return (
        <section>
            <h1 className='text-2xl capitalize font-semibold mb-8 mt-8'>Create your Property</h1>

            <div className='border rounded-md p-4'>
                <FormContainer actions={createPropertyAction}>
                    <div className='grid grid-cols-2 mb-4 gap-8'>
                        <FormInput name='name' type='text' label='Property Name' />
                        <FormInput name='tagline' type='text' label='Property Tagline' />

                        <PriceInput />
                        <CategoryInput />


                    </div>

                    <TextAreaInputForm name='description' label='Property Description' />


                    <div className='flex items-center justify-between gap-12'>
                        <CountriesInputForm />
                        <FormImageInput name='image' />

                    </div>

                    <div className='mt-4 flex items-center justify-between gap-2'>
                        <CounterInput name='guests' details='Guests' />
                        <CounterInput name='bedrooms' details='Bedrooms' />
                        <CounterInput name='bathrooms' details='Bathrooms' />
                    </div>
                    <div>
                        <ServicesInput />
                    </div>




                    <FormButton text='Create Property' />

                </FormContainer>

            </div>
        </section>
    )
}

export default page