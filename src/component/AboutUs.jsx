import React from 'react'
import Fetchdata from '../component/Fetchdata'
import UserData from '../component/UserData'
import Createdata from '../component/Createdata'
import CreateDynamicData from '../component/CreateDynamicData'
import Update from '../component/Update'
import Createuser from '../component/Createuser'

function AboutUs() {
    return (
        <div className='pt-40'>
            <h2>You get information about us here</h2>

            <div className=''>
                <h1 className='text-center'>THIS IS ABOUT FETCHING INFORMATION</h1>
                <Fetchdata />
            </div>
            <div>
                <h1 className='text-center'>THIS IS ABOUT USER DATA</h1>
                <UserData />
            </div>
            <div>
                <h1 className='text-center'>THIS IS ABOUT CREATING DATA</h1>
                <Createdata />
            </div>
            <div>
                <h1 className='text-center'>THIS IS ANOTHER CREATING DATA (DYNAMICALLY)</h1>
                <CreateDynamicData />
            </div>

            <div>
                <h1 className='text-center'>THIS IS FOR UPDATE</h1>
                <Update />
            </div>

            <div className='bg-amber-700'>
                <h1 className='text-center'>THIS IS FOR CREATE USER</h1>
                <Createuser />
            </div>
        </div>
    )
}

export default AboutUs