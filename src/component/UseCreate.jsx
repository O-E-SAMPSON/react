import React from 'react';
import { useForm } from "react-hook-form";
import { useUsers } from './MyContext';

function UseCreate() {
    const Formdata = {
        name: "",
        username: "",
        email: "",
        address: {
            street: "",
            suite: "",
            city: "",
            zipcode: "",
            geo: {
                lat: "",
                lng: ""
            }
        },
        phone: "",
        website: "",
        company: {
            name: "",
            catchPhrase: "",
            bs: ""
        }
    }

    const { createUser } = useUsers();
    const {
        register,
        handleSubmit,
        formState: { errors, isLoading },
        reset,
    } = useForm({ defaultValues: { Formdata } })


    const submituser = async (data) => {
        try {
            await createUser(data)
            alert('user is successfully created')
            reset()
        } catch (error) {
            console.log("fail to create user", error);
        }
    };


    return (
        <div className='text-black mt-32'>
            <form onSubmit={handleSubmit(submituser)}>
                <h5>Creating User Info</h5>

                <div>
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"

                        {...register('name', { required: true, message: "Name is Required" })}
                        disabled={isLoading}

                    />
                    <span>{errors.name && <p>{errors.name.message}</p>}</span>
                </div>

                <div>
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"

                        {...register('username')}

                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"

                        {...register('email', { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}

                        disabled={isLoading}
                    />

                </div>

                <div>
                    <label htmlFor="phone">Phone</label>
                    <input
                        type="text"

                        {...register('phone', { required: true })}

                        disabled={isLoading}
                    />
                    <span>{errors.phone && <p>{errors.phone.message}</p>}</span>

                </div>

                <div>
                    <label htmlFor="website">Website</label>
                    <input
                        type="text"

                        {...register('website')}

                        disabled={isLoading}
                    />
                </div>

                <h4>Address</h4>
                <div>
                    <label htmlFor="address.street">Street</label>
                    <input
                        type="text"

                        {...register('address.street')}

                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="address.suite">Suite</label>
                    <input
                        type="text"

                        {...register('address.suite')}

                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="address.city">City</label>
                    <input
                        type="text"

                        {...register('address.city')}

                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="address.zipcode">Zipcode</label>
                    <input
                        type="text"

                        {...register('address.zipcode')}

                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="address.geo.lat">Latitude</label>
                    <input
                        type="text"

                        {...register('address.geo.lat')}

                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="address.geo.lng">Longitude</label>
                    <input
                        type="text"

                        {...register('address.geo.lng')}

                        disabled={isLoading}
                    />
                </div>

                <h4>Company</h4>
                <div>
                    <label htmlFor="company.name">Company Name</label>
                    <input
                        type="text"

                        {...register('company.name')}

                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="company.catchPhrase">Catch Phrase</label>
                    <input
                        type="text"

                        {...register('company.catchPhrase')}

                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="company.bs">BS</label>
                    <input
                        type="text"

                        {...register('company.bs')}

                        disabled={isLoading}
                    />
                </div>

                <button type="submit" >
                    {/* {isLoading ? 'Creating User....':"user created"} */}
                    Submit
                </button>


            </form>

        </div>
    )
}

export default UseCreate
