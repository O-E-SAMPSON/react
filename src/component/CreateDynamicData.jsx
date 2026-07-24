import React from 'react'
import { useState, useEffect } from 'react'

function CreateDynamicData() {

    const Formdata = {
        title: "",
        body: ""
    }

    const [data, setData] = useState({ ...Formdata })

    const submitdata = (e) => {
        e.preventDefault()
        fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            header: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
            .then(response => response.json())
            .then(json => {
                console.log('Success:', json);
                alert("Post successfully created");
                setData({ ...Formdata }); // This will clear the data after form been submitted
            })
            .catch(error => {
                console.error('Error:', error); // This will show error if we find error
                alert("Error creating post");
            })
    }


    const handlechange = (event) => {
        const { name, value } = event.target;
        setdata({ ...data, [name]: value })
    }

    // Or

    /*
    const handleTitleChange = (event) => {
        setData({...data, title: event.target.value});
        }

    const handleBodyChange = (event) => {
        setData ({...data, body: event.target.value});
        }
    */


    return (
        <div>
            <form action="" onSubmit={submitdata}>
                <label htmlFor="title">Title:</label>
                <input type="text"
                    name="title"
                    value={data.title}
                    onChange={handlechange}
                />

                <label htmlFor="body">Body</label>
                <input type="text"
                    name="body"
                    value={data.body}
                    onChange={handlechange}
                />

                <button type="submit">Create A Post</button>
            </form>
        </div>
    )
}

export default CreateDynamicData