import React from 'react'
import { useState, useEffect } from 'react'


function Createuser() {

    const Formdata = {
        name: " ",
        username: " ",
        email: " ",
        address: {
            street: " ",
            suite: " ",
            city: " ",
            zipcode: " ",
            geo: {
                lat: " ",
                lng: " "
            }
        },
        phone: " ",
        website: " ",
        company: {
            name: " ",
            catchPhrase: " ",
            bs: " "
        }
    }

    const [data, setData] = useState({ ...Formdata })

    const submituser = (e) => {
        e.preventDefault()
        fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
            .then(response => response.json())
            .then(json => {
                console.log('Succeess', json);
                setData(data);
                alert('User Succeessfully Created');
                setData({ ...Formdata });
            })
            .catch(error => {
                console.error('Erroe:', error);
                alert('error creating user');
            })
    };

    {/*  const handle = (event) => {
        const { name, value } = event.target;
        if (name === "address.street") {
            setData({ ...data, address: { ...data.address, street: value } })
        } else if (name === "address.suit") {
            setData({ ...data, suit: { ...data.address, suit: value } })
        } else if (name === "address.city") {
            setData({ ...data, city: { ...data.address, city: value } })
        } else if (name === "address.zipcode") {
            setData({ ...data, zipcode: { ...data.address, zipcode: value } })
        } else if (name === "address.geo.lat") {
            setData({ ...data, lat: { ...data.address, geo: value } })
        } else if (name === "address.lng") {
            setData({ ...data, lng: { ...data.address, lng: value } })
        }else if(name === "company.suit"){
            setData({...data, suit: {...data.address, suit:value}})
        }
        setData({ ...data, [name]: value })
    }
        */}
    const handle = (event) => {
        const { name, value } = event.target;

        if (name === 'address.street') {
            setData({ ...data, address: { ...data.address, street: value } });
        } else if (name === 'address.suite') {
            setData({ ...data, address: { ...data.address, suite: value } });
        } else if (name === 'address.city') {
            setData({ ...data, address: { ...data.address, city: value } });
        } else if (name === 'address.zipcode') {
            setData({ ...data, address: { ...data.address, zipcode: value } });
        } else if (name === 'address.geo.lat') {
            setData({ ...data, address: { ...data.address, geo: { ...data.address.geo, lat: value } } });
        } else if (name === 'address.geo.lng') {
            setData({ ...data, address: { ...data.address, geo: { ...data.address.geo, lng: value } } });
        } else if (name === 'company.name') {
            setData({ ...data, company: { ...data.company, name: value } });
        } else if (name === 'company.catchPhrase') {
            setData({ ...data, company: { ...data.company, catchPhrase: value } });
        } else if (name === 'company.bs') {
            setData({ ...data, company: { ...data.company, bs: value } });
        } else {
            setData({ ...data, [name]: value });
        }
    };




    return (
        <div className='text-black'>
            <form action="" onSubmit={submituser}>
                <h5>Creating User Info</h5>
                <label htmlFor="name">Name</label>
                <input type="text"
                    name='name'
                    value={data.name}
                    onChange={handle} />

                <label htmlFor="username">UserName</label>
                <input type="text"
                    name='username'
                    value={data.username}
                    onChange={handle} />


                <label htmlFor="email">Email</label>
                <input type="email"
                    name='email'
                    value={data.email}
                    onChange={handle} />


                <label htmlFor="address">Address</label>
                <label htmlFor="street">Street</label>
                <input type="text"
                    name='address.street'
                    value={data.address.street}
                    onChange={handle} />


                <label htmlFor="suite">Suite</label>
                <input type="text"
                    name='address.suite'
                    value={data.address.suite}
                    onChange={handle} />


                <label htmlFor="city">City</label>
                <input type="text"
                    name='address.city'
                    value={data.address.city}
                    onChange={handle} />


                <label htmlFor="zipcode">Zipcode</label>
                <input type="text"
                    name='address.zipcode'
                    value={data.address.zipcode}
                    onChange={handle} />

                <label htmlFor="geo">Geo</label>
                <label htmlFor="lat">Lat</label>
                <input type="text"
                    name='address.geo.lat'
                    value={data.address.geo.label}
                    onChange={handle} />

                <label htmlFor="lnh">Lng</label>
                <input type="text"
                    name='address.geo.lng'
                    value={data.address.geo.lnh}
                    onChange={handle} />

                <label htmlFor="phone">Phone</label>
                <input type="text"
                    name='phone'
                    value={data.phone}
                    onChange={handle} />

                <label htmlFor="website">Website</label>
                <input type="text"
                    name='website'
                    value={data.website}
                    onChange={handle} />

                <label htmlFor="company">Company</label>
                <label htmlFor="companyname">Name</label>
                <input type="text"
                    name='company.name'
                    value={data.company.name}
                    onChange={handle} />

                <label htmlFor="catchPhrase">Catchphrase</label>
                <input type="text"
                    name='company.catchPhrase'
                    value={data.company.catchPhrase}
                    onChange={handle} />

                <label htmlFor="bs">BS</label>
                <input type="text"
                    name='company.bs'
                    value={data.company.bs}
                    onChange={handle} />

                <button type='submit'>New Use</button>

            </form>
        </div>
    )
}

export default Createuser