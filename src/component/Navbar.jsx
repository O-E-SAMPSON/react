import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/favi.jpg'


/* https://jsonplaceholder.typicode.com/ */
/* link - is a component that is used to create links
to different routes in the application. It is a part
of the react-router-dom library and is used to navigate
between different pages without reloading the page.
The Link component is similar to the a tag in HTML,
but it provides additional functionality for handling
navigation in a React application. */

/* a tag is used to create a hyperlink to another
page or resource. It is a standard HTML element
that is used to navigate between different pages
on the web. When a user clicks on an a tag, it
will take them to the specified URL or resource. */

/* navigate- is a function provided by the
react-router-dom library that allows you to
programmatically navigate to a different route
in your application. It is typically used in event
handlers or other functions where you want to redirect
the user to a different page without using a Link
component. The navigate function takes a path as an
argument and changes the current route to that path,
allowing you to control the navigation flow of your
application. */

function Navbar() {
    return (
        <div className='flex justify-between items-center p-4 pl-16 pr-16 bg-amber-950 text-white  fixed top-0 right-0 left-0 z-40'>

            {/* 
            <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/About">About Us</a></li>
            <li><a href="/Contact">Contact Us</a></li>
            <li><a href="/Pricing">Pricing</a></li>
            <li><a href="/Blog">Blog</a></li>
            </ul>
            */}


            {/* 
            <li><Link to="/">Home</Link></li>
            <li><Link to="/About">About Us</Link></li>
            <li><Link to="/Contact">Contact Us/Link></li>
            <li><Link to="/Pricing">Pricing</Link></li>
            <li><Link to="/Blog">Blog</Link></li>
            */}

            <div>
                <img src={logo} alt="logo" className='h-16 w-16' />
            </div>
            <Link to="/">Home</Link>
            <Link to="/AboutUs">AboutUs</Link>
            <Link to="/ContactUs">ContactUs</Link>
            <Link to="/Pricing">Pricing</Link>
            <Link to="/Blog">Blog</Link>
            <Link to="/Form">Form</Link>
            <Link to="/Granpa">Granpa</Link>
            <Link to="/OutPutUsers">Users</Link>


            <div>
                <button className='bg-blue-500 px-3 py-2'> Get Started</button>
            </div>
        </div>
    )
}

export default Navbar
