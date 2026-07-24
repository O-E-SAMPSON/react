import React from 'react'
import StudentsData from '../component/StudentsData'
import DeleteDynamic from '../component/DeleteDynamic'

export default function Pricing() {

    //{/* <StudentsData /> */}
    return (
        <div className='pt-30'>
            <h1>Pricing</h1>


            <div>
                <h3>Deleting Dynamically</h3>
                <DeleteDynamic />
            </div>
        </div>
    )
}
