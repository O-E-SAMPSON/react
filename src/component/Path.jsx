import React from 'react'
import image from '../assets/IMG_20161020_111503.jpg'

function Path() {
    return (
        <div className='mt-20'>
            <div className='mt-4 flex justify-center relative'>
                <img src={image} alt="..." className='h-100 w-200 rounded-lg border-8 border-gray-900' />
                <div className=''>
                    <div className='absolute bottom-3 left-130 bg-amber-700 text-white px-8 py-4 rounded-lg'>
                        Modern Dashboard Interface
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Path
