import React from 'react'
import GradeIcon from '@mui/icons-material/Grade';
import image1 from '../assets/acuna.jpg';

function Innovation() {
    return (
        <div className='bg-black text-white pt-40'>
            <div className='text-[30px]'>Trusted by <span className='text-amber-600'>Innovative</span> Companies</div>
            <div className='text-[10px] pt-5'>Don't just take our word for it. Here's what our customers have to say about Sassland.</div>

            <div className=' grid grid-cols-3 gap-5  ml-10 mr-6 pt-20 w-310'>
                <div className=''>
                    <div> <GradeIcon className='text-amber-400' /> <GradeIcon className='text-amber-400' /> <GradeIcon className='text-amber-400' /><GradeIcon className='text-amber-400' /> <GradeIcon className='text-amber-400' /> </div>
                    <div className='text-sm'>"Implementing Sassland has been a game-changer for our team. The intuitive interface and powerful features have significantly improved our productivity and collaboration."</div>
                    <div className='h-30 w-30 rounded-full'><img src={image1} alt="" className='object-fit h-full w-full rounded-full' /></div>
                    <div>
                        <h5 className='text-sm'>Sarah Johnson</h5>
                        <h6 className='text-sm'>CTO, TechSolutions Inc.</h6>
                    </div>

                </div>
                <div className=''>
                    <div> <GradeIcon className='text-amber-400' /> <GradeIcon className='text-amber-400' /> <GradeIcon className='text-amber-400' /><GradeIcon className='text-amber-400' /> <GradeIcon className='text-amber-400' /> </div>
                    <div className='text-sm'>"Implementing Sassland has been a game-changer for our team. The intuitive interface and powerful features have significantly improved our productivity and collaboration."</div>
                    <div className='h-30 w-30 rounded-full'><img src={image1} alt="" className='object-fit h-full w-full rounded-full' /></div>
                    <div>
                        <h5 className='text-sm'>Sarah Johnson</h5>
                        <h6 className='text-sm'>CTO, TechSolutions Inc.</h6>
                    </div>
                </div>
                <div className='pb-40'>
                    <div> <GradeIcon className='text-amber-400' /> <GradeIcon className='text-amber-400' /> <GradeIcon className='text-amber-400' /><GradeIcon className='text-amber-400' /> <GradeIcon className='text-amber-400' /> </div>
                    <div className='text-sm'>"Implementing Sassland has been a game-changer for our team. The intuitive interface and powerful features have significantly improved our productivity and collaboration."</div>
                    <div className='h-30 w-30 rounded-full'><img src={image1} alt="" className='object-fit h-full w-full rounded-full' /></div>
                    <div>
                        <h5 className='text-sm'>Sarah Johnson</h5>
                        <h6 className='text-sm'>CTO, TechSolutions Inc.</h6>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Innovation
