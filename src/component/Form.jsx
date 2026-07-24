import React from 'react'
import Createuser from '../component/Createuser'
import Reactform from '../component/Reactform'
import DeleteOne from '../component/DeleteOne'

function Form() {
    return (
        <div className='pt-40'>
            <div>
                <h3>Form Section</h3>
                <Createuser />
            </div>

            <div>
                <h3>React Form</h3>
                <Reactform />
            </div>

            <div>
                <h3>Delete Single User</h3>
                <DeleteOne />
            </div>
        </div>
    )
}

export default Form
