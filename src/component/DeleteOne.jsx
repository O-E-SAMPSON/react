import React from 'react'

function DeleteOne() {

    const Deleteuser = () => {
        fetch('https://jsonplaceholder.typi.com/users/2', {
            method: 'DELETE',
        })
            .then(response => response.json())
            .then(json => {
                console.log('success', json)
                alert('User Deleted Successfully')
            })
            .catch(error => {
                console.error('Error', error)
            })
    }
    return (
        <div>
            <button onClick={Deleteuser}>
                Delete User
            </button>
        </div>
    )
}

export default DeleteOne
