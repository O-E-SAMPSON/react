import React from 'react'
import { useState, useEffect } from 'react'


function UserData() {

    const [user, setUser] = useState([])

    useEffect(() => {
        // Appending Users to the backend domain
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => setUser(data))
        //console.log(user)
    }, [])


    return (
        <div>
            {/*<ul>
                {users.map(user => <li key={user.id}>{user.name}</li>)}
            </ul>*/}
            {user.map((users) => {
                return (
                    <div key={users.id}>
                        <h3>NAME: {users.name}</h3>
                        <h3>USERNAME: {users.username}</h3>
                        <h3>EMAIL: {users.email}</h3>
                        <h3>Address:</h3>
                        <h3>Street: {users.address.street}</h3>
                        <h3>SUITE: {users.address.suite}</h3>
                        <h3>CITY: {users.address.city}</h3>
                        <h3>ZIPCODE: {users.address.zipcode}</h3>
                        <h3>Geo:</h3>
                        <h3>LAT: {users.address.geo.lat}</h3>
                        <h3>LNG" {users.address.geo.lnh}</h3>
                        <h3>PHONE: {users.phone}</h3>
                        <h3>WEBSITE: {users.website}</h3>
                        <h3>COMPANY:</h3>
                        <h3>NAME: {users.company.name}</h3>
                        <h3>CATCHPHRASE: {users.company.catchPhrase}</h3>
                        <h3>BS: {users.company.bs}</h3>
                    </div>
                )
            })}
        </div>
    )
}

export default UserData 