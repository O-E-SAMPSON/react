import React from 'react';
import { useEffect } from 'react';
import { useUsers } from './MyContext';

function UseDelete() {
    const { users, fetchUser, deleteUser } = useUsers();

    //get
    useEffect(() => {
        fetchUser()
    }, [])

    const DeleteUser = async (userId) => {
        try {
            await deleteUser(userId)
            alert(`user ${userId} successfully Deleted`)
        } catch (error) {
            alert(`fail to delete user ${userId}`, error)
        }
    };


    return (
        <div className='pt-28'>
            <h1>Users</h1>
            <ul>
                {users.map(info => (
                    <li key={info.id}>
                        {info.name} - userid:{info.id}
                        <button onClick={() => DeleteUser(info.id)}>Delete</button>
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default UseDelete
