
import countries from 'world-countries'

export const formattedCountries = countries.map((itme) => ({
    code: itme.cca2,
    name: itme.name.common,
    flag: itme.flag,
    region: itme.region,
    location: itme.latlng,
}))

export const getCountryByCode = (code: string) => {
    return formattedCountries.find((country) => country.code === code)
}