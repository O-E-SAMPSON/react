import React from 'react'
import { useState } from 'react'


const Countries = [
    'India',
    'United States',
    'United Kingdom',
    'Australia',
    'Canada',
    'Germany',
    'France',
    'Italy',
    'Spain',
    'Brazil',
    'Mexico',
    'Japan',
    'China',
    'Russia',
    'South Africa',
    'Egypt',
    'Nigeria',
    'Kenya',
    'Argentina',
]

//const listcountries = Countries
// read advanced array method
/*
map(): Creates a new array by applying a 
function to every element of the original
array.
filter(): Produces a new array containing
only the elements that satisfy a specific
condition.
reduce(): Executes a "reducer" callback on
each element, resulting in a single cumulative
value (like a sum or an object).
forEach(): An iterator that executes a
provided function once for each array
element without returning a new array.
find(): Returns the first element in the
array that meets a specified condition.
findIndex(): Returns the index of the first
element that satisfies the testing function.
every(): Tests whether all elements in the
array pass the test implemented by the
provided function
*/
// read pagination
// read filter
// includes(Countries)

function Search() {
    const [inputvalue, setInputValue] = useState("");
    const [listcountries, setListCountries] = useState(Countries);

    const handleChange = (event) => {
        setInputValue(event.target.value);
        console.log(inputvalue);
    }

    const filteredCountries = listcountries.filter((country) => (
        country.toLocaleLowerCase().includes(inputvalue.toLocaleLowerCase())
    ))


    return (
        <div>
            <input type="text" placeholder='Search for a country...' className='bg-white border border-gray-300 rounded-md p-2 w-310 mb-4' onChange={handleChange} />
            {filteredCountries.map((country, index) => (
                <p key={index}>{country}</p>
            ))}
        </div>
    )
}


export default Search
