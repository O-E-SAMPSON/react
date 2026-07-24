//import React from 'react'
import { useState } from 'react'

function Update() {

    const Formdata = {
        title: "",
        body: ""
    }

    const [update, setUpdate] = useState({ ...Formdata })


    const updatedata = (e) => {
        e.preventDefault()
        fetch('https://jsonplaceholder.typicode.com/posts/2', {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(update)
        })
            .then(response => response.json())
            .then(info => {
                console.log('Success:', info);
                alert("Successfully updated");
                setUpdate({ ...Formdata });
            })
            .catch(error => {
                console.error('Error:', error);
                alert("update fail");
            });
    }

    const handlechange = (event) => {
        const { name, value } = event.target;
        setUpdate({ ...update, [name]: value })
        // setUpdate({...data, title:event.target.value, body: event.target.value})
    }
    return (
        <div>
            <form onSubmit={updatedata}>
                <label htmlFor="title">Title</label>
                <input
                    type="text"
                    name="title"
                    value={update.title}
                    onChange={handlechange}
                />


                <label htmlFor="body">Body</label>
                <input
                    type="text"
                    name="body"
                    value={update.body}
                    onChange={handlechange}
                />


                <button type='submit'>Update Post</button>
            </form>
        </div>
    )
}

export default Update
