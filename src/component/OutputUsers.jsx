import React from 'react'
import Usefetch from '../component/UseFetch'
import UseCreate from '../component/UseCreate'
import UseDelete from '../component/UseDelete'

function OutputUsers() {
    return (
        <div>
            <div>
                <h1>Fetch User Here</h1>
                < Usefetch />
            </div>
            <div>
                <h1>Create User here</h1>
                < UseCreate />
            </div>
            <div>
                <h1>Delete User Here</h1>
                < UseDelete />
            </div>


        </div>
    )
}

export default OutputUsers
