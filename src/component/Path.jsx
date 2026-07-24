import React from 'react'
import image from '../assets/IMG_20161020_111503.jpg'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'


function Path() {
    return (
        <div className="mt-20 z-10 ">
            <div className="mt-4 flex justify-center relative">
                <img src={image} alt="" className="h-100 w-200 rounded-lg border-8 border-gray-900" />
                <div className="">
                    <div className=" h-7 w-60 absolute bottom-3 left-76 bg-amber-700 text-white text-[12px] text-justify px-8 py-4 rounded-lg">
                        Modern Dashboard Interface
                    </div>
                    <ArrowForwardIcon className="absolute bottom-6 left-130 text-white bg-amber-600 " />
                </div>
            </div>

        </div>
    )
}

export default Path
