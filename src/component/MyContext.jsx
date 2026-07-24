
import { createContext, useState, useContext } from "react";


const MyContext = createContext();

export function MyProvider({ children }) {
    const [users, setUser] = useState([]);


    const fetchUser = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            const data = await response.json();
            setUser(data);
        } catch (error) {
            console.error('Error fetching user data:', error);
        }
    };

    const createUser = async (newUser) => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newUser)
            });
            const createdUser = await response.json();
            setUser(prevUsers => [...prevUsers, createdUsers]);
        } catch (error) {
            console.error('Error creating user:', error);
        }
    };

    const updateUser = async (id, updatedUser) => {
        try {
            const response = await fetch(`https://jsonplcaholder.typicode.com/users/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedUser)
            });
            const updatedData = await response.json();
            setUser(prevUsers => prevUsers.map(user => user.id === id ? updatedData : user))
        } catch (error) {
            console.error('Error updating user:', error);
        }
    };

    const deleteUser = async (id) => {
        try {
            await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
                method: 'DELETE'
            });
            setUser(prevUsers => prevUsers.filter(user => user.id !== id));
        } catch (error) {
            console.error('Error deleting user:', error);
        }
    };

    const value = {
        users,
        fetchUser,
        createUser,
        updateUser,
        deleteUser
    };

    return (
        <MyContext.Provider value={value}>
            {children}
        </MyContext.Provider>
    );
}

export function useUsers() {
    const context = useContext(MyContext);
    if (!context) {
        throw new Error('function not found on MyContent');
    }
    return context;
}