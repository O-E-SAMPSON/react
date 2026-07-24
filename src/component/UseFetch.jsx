import { useEffect } from "react";
import { useUsers } from './MyContext';
//import LoadingButtons from ''


function Fetchdata() {
    const { users, fetchUser } = useUsers() // Changed from 'users' to 'user'

    useEffect(() => {
        fetchUser() // Call fetchUser when component mounts
    }, [])

    // Add loading state or check if user exists
    if (!users || users.length === 0) {
        return "Loading" //<LoadingButtons />
    }

    return (
        <div>
            {users.map((userItem) => {
                return (
                    <div key={userItem.id}>
                        <h1 className="text-lg font-bold">Title: {userItem.name}</h1>
                        <p className="text-gray-600">Body: {userItem.email}</p>
                        <h3 className="text-md font-semibold">User ID: {userItem.username}</h3>
                    </div>
                )
            })}
        </div>
    )
}

export default Fetchdata