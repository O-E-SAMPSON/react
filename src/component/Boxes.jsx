import React from 'react'
import SearchIcon from '@mui/icons-material/Search'
import SettingsIcon from '@mui/icons-material/Settings'
import PersonIcon from '@mui/icons-material/Person'
import HomeIcon from '@mui/icons-material/Home'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import DoneIcon from '@mui/icons-material/Done';

function Boxes() {
    return (
        <div className='bg-amber-600 pt-10'>
            <div className='text-4xl text-center text-white'>
                Powerful <span className='text-amber-950'> Features </span> to Boost Your Business
            </div>

            <div className='text-black text-center text-sm/4 mt-2'>
                Our comprehensive suite of tools will help you streamline operations and achieve your business goals more efficiently.
            </div>

            <div className='grid grid-cols-3 gap-4 p-4 mt-10'>
                <div className="bg-black h-50 w-100 rounded-md text-white ">
                    <SearchIcon className='bg-amber-500' />
                    <h3 className='text-[20px]'>Smart Analytics</h3>
                    <p className='text-[10px]'>Gain valuable insights with our advanced analytics,
                        helping you make data-driven decisions.</p>
                </div>

                <div className="bg-black h-50 w-100 rounded-md text-white">
                    <SettingsIcon className='bg-amber-500' />
                    <h3 className='text-[20px]'>Easy Integration</h3>
                    <p className='text-[10px]'>Seamlessly integrate with your existing tools and workflows. No disruption to your business</p>
                </div>
                <div className="bg-black h-50 w-100 rounded-md text-white">
                    <PersonIcon className='bg-amber-500' />
                    <h3 className='text-[20px]'>User Management</h3>
                    <p className='text-[10px]'>Powerful user management and permission controls to keep your data secure and accessible.</p>
                </div>
                <div className="bg-black h-50 w-100 rounded-md text-white">
                    <HomeIcon className='bg-amber-500' />
                    <h3 className='text-[20px]'>Customizable Dashboard</h3>
                    <p className='text-[10px]'>Create custom dashboards tailored to your specific needs and business goals..</p>
                </div>
                <div className="bg-black h-50 w-100 rounded-md text-white">
                    <CalendarMonthIcon className='bg-amber-500' />
                    <h3 className='text-[20px]'>Task Scheduler</h3>
                    <p className='text-[10px]'>Automate your workflows with our powerful task scheduling system.</p>
                </div>
                <div className="bg-black h-50 w-100 rounded-md text-white">
                    <DoneIcon className='bg-amber-500' />
                    <h3 className='text-[20px]'>Progress Tracking</h3>
                    <p className='text-[10px]'>Monitor your team's progress and achievements with real-time reporting.</p>
                </div>
            </div>
        </div>
    )
}

export default Boxes
