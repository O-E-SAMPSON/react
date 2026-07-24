import React from 'react'
import { useState } from 'react'


/*
key prop is used to identify each element in
the list uniquely and efficiently. It helps
React optimize rendering by allowing it to
track changes in the list and update only
the necessary components when the list
changes. Keys should be stable, unique, and
consistent across renders to ensure optimal
performance and correct behavior of the
application.
*/
const Countries = [
    { id: 1, name: 'India', slogan: 'Incredible India' },
    { id: 2, name: 'United State', slogan: 'The Real State' },
    { id: 3, name: 'United Kingdom', slogan: 'United Kingdom' },
    { id: 4, name: 'Australia', slogan: 'Australia' },
    { id: 5, name: 'Canada', slogan: 'Canada' },
    { id: 6, name: 'Germany', slogan: 'Germany' },
    { id: 7, name: 'France', slogan: 'France' },
    { id: 8, name: 'Italy', slogan: 'Italy' },
    { id: 9, name: 'Spain', slogan: 'Spain' },
    { id: 10, name: 'Brazil' },
]


function SearchAgain() {
    const [inputvalue, setInputValue] = useState('')
    const [listcountries, setListCountries] = useState(Countries)

    const handleChange = (event) => {
        setInputValue(event.target.value)
        console.log(inputvalue)
    }

    const filteredCountries = listcountries.filter((country) => (
        country.name.toLocaleLowerCase().includes(inputvalue.toLocaleLowerCase()) || country.slogan.toLocaleLowerCase().includes(inputvalue.toLocaleLowerCase())

    ))
    return (
        <div>
            <input type="text" placeholder='Search for a country...' className='border border-gray-300 rounded-md p-2 w-full mb-4' onChange={handleChange} />
            {filteredCountries.map((country) => (
                <p key={country.id}>{country.name} - {country.slogan}</p>
            )
            )
            }
        </div>
    )
}

export default SearchAgain
