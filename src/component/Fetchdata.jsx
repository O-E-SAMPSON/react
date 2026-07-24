import React from 'react'
import { useState, useEffect } from 'react'


/*
useEffect is a hook in React that allows you
to perform side effects in functional
components. It takes a function as an
argument and runs it after the component
renders. You can use useEffect to fetch data,
set up subscriptions, or manually manipulate
the DOM. The second argument to useEffect is
an array of dependencies, which determines
when the effect should be re-run. If the
array is empty, the effect will only run
once after the initial render. If it contains
variables, the effect will run whenever those
variables change.


//mounting, updating, unmounting
      // then, try,  catch, async, await
      //filter, map, reduce, includes, find, some, every, sort, reverse, 
*/




function Fetchdata() {

    const [post, setPost] = useState([])

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((response) => response.json())
            .then((data) => {
                setPost(data)
            })
    }, [])


    return (
        <div>
            {post.map((posts) => {
                return (
                    <div key={posts.id}>
                        <h1 className='text-lg font-bold'>Title: {posts.title}</h1>
                        <p className='text-gray-600'>Body: {posts.body}</p>
                        <h3 className='text-md front-semibold'>User ID: {posts.userId}</h3>

                    </div>
                )
            })}
        </div>
    )
}

export default Fetchdata