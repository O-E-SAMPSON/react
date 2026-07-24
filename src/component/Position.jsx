import React from 'react'
import image1 from '../assets/jessey.jpg'
import image2 from '../assets/messiAppear.jpg'
import image3 from '../assets/IMG_16287920547987766.jpg'

function position() {
    return (
        <div className='mt-4 flex justify-center relative '>
            <div className='bg-red-600 h-12 w-12 rounded-full absolute top-0 left-95 z-40 '>
                <img src={image1} alt="" className=' object-fit h-full w-full rounded-full' />
            </div>

            <div className='bg-blue-600 h-12 w-12 rounded-full absolute top-0 left-105 z-50'>
                <img src={image2} alt="" className='object-fit h-full w-full rounded-full' />
            </div>

            <div className='bg-green-600 h-12 w-12 rounded-full absolute top-0 left-115 z-60'>
                <img src={image3} alt="" className='object-fit h-full w-full rounded-full' />
            </div>

            <div className='text-sm object-center text-white'>
                <span className='text-amber-900'> 500+ </span>businesses already using our platform
            </div>
        </div>
    )
}

export default position
