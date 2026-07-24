import React from 'react'
import { useState, useEffect } from 'react'


// Mutation of data.... change the state of the information which is the data.
// Create - Post
// Update - Put - it updates everything
// Update - Patch - partially updates the information example (username)
// Delete - remove  information 


function Createdata() {

    const Formdata = {
        title: "I want to create new data",
        body: "this is just to create new information"
    }

    const [data, setdata] = useState({ Formdata })

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            header: {
                "Content-Type": "application"
            },
            body: JSON.stringify(
                { data }
            )
        })

    }, [])


    const submitdata = () => {
        setdata(data)
        console.log(`data has been create:`, data)
    }

    return (
        <div>
            <button onClick={submitdata}> Create post</button>
        </div>
    )
}

export default Createdata