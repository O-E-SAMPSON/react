import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/favi.jpg'

function Navbar() {
    return (
        <div className='flex justify-between items-center p-4 pl-16 pr-16 bg-amber-950 text-white'>
            <div>
                <img src={logo} alt="logo" className='h-16 w-16' />
            </div>
            <Link to="/">Home</Link>
            <Link to="/AboutUs">AboutUs</Link>
            <Link to="/ContactUs">ContactUs</Link>
            <Link to="/Pricing">Pricing</Link>
            <Link to="/Blog">Blog</Link>

            <div>
                <button className='bg-blue-500 px-3 py-2'> Get Started</button>
            </div>
        </div>
    )
}

export default Navbar
