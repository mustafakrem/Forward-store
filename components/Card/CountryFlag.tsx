import { formattedCountries, getCountryByCode } from '@/utils/countries'
import React from 'react'

function CountryFlag({ countryCode }: { countryCode: string }) {
    const country = getCountryByCode(countryCode)
        ?? formattedCountries.find((c) => c.name.toLowerCase() === countryCode.toLowerCase())
    return (
        <span className='flex items-center gap-2'>
            {country?.flag} {country?.name}
        </span>
    )
}

export default CountryFlag