import { useEffect } from 'react';
import { useUsers } from './MyContext'; // Verify this exact import path

function UseUpdate() {

    const { users, fetchUser } = useUsers()

    useEffect(() => {
        fetchUser()
    }, [])

    if (!users || users.length === 0) {
        return "Loading";
    }

    return (
        <div>
            {users.map((userItem) => {
                return (
                    <div key={userItem.id}>
                        <h1 className='text-lg font-bold'>Title: {userItem.name}</h1>
                        <p className='text-gray-600'>Body: {userItem.email} </p>
                        <h3 className='text-md font-semibold'>User ID: {userItem.username} </h3>

                    </div>
                )
            })}

        </div>
    );
}

export default UseUpdate;
