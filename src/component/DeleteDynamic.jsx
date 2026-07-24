import { useState, useEffect } from 'react'


function DeleteDynamic() {

    const [user, setUser] = useState([])

    //get
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((response) => response.json())
            .then((data) => {
                setUser(data)
            })
            .catch(error => console.error('Error fetching users:', error))
    }, [])

    //Delete
    const DeleteUser = (userId) => {
        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
            method: 'DELETE',
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to delete user');
                }
                return response.json();
            })
            .then(json => {
                console.log('Success', json);
                alert(`User ${userId} Successfully deleted`);
                setUser(prevUsers => prevUsers.filter(user => user.id !== userId))
            })
            .catch(error => {
                console.error(`${userId} failed to delete`, error);
                alert(`Failed to delete user ${userId}`);
            })
    };
    return (
        <div>
            <h1>Users</h1>
            <ul>
                {user.map(info => (
                    <li key={info.id}>
                        {info.name} - userid:{info.id}
                        <button onClick={() => DeleteUser(info.id)}>Delete</button>

                    </li>
                ))}
            </ul>
        </div>
    )
}

export default DeleteDynamic