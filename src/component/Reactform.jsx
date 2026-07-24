import { FilterCenterFocusSharp } from '@mui/icons-material'
import { useForm } from 'react-hook-form'


// npm install react-hook-form
function Reactform() {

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

    /*
    register:This help to get
    information from the input and
    add to react form.

    required:
    ........ min--1-10 = 1
    ........ max--1-10 = 10
    ........ minLenght- 50
    ........ maxLenght- 250
    ........ pattern -@

    regex:

    handlesubmit: This help to
    check if all information are
    correct before submittion

    formState: {errors, isLoading}: formState
    help us to check for error or
    display errore messages

    reset: clear or remove all information
    after submission
    */


    const {
        register,
        handleSubmit,
        formState: { errors, isLoading },
        reset,
    } = useForm({ defaulValues: { Formdata } })

    const submituser = (data) => {

        fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
            .then(response => response.json())
            .then(json => {
                console.log('Success', json);
                alert('User Successfully Created');
                reset()
            })
            .catch(error => {
                console.error('Error', error);
            })
    };





    return (
        <div className='text-black'>
            <form onSubmit={handleSubmit(submituser)}>
                <h1>Creating React Form</h1>

                <div>
                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"
                        {...register('name', { required: true, message: "Name is Required" })}
                        disabled={isLoading}
                    />
                    <span>{errors.name && <p>{errors.name.message}</p>}</span>
                </div>

                <div>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        {...register('username', { minLenght: { value: 10 } })}
                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        {...register('email', { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="phone">Phone:</label>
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
                    <label htmlFor="address.street">Street:</label>
                    <input
                        type="text"
                        {...register('address.street')}
                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="address.suite">Suite:</label>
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
                        {...register('address,city')}
                        disabled={isLoading} />
                </div>

                <div>
                    <label htmlFor="address.zipcode">Zipcode:</label>
                    <input
                        type="text"
                        {...register('address.zipcode')}
                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="address.geo.lat">Latitude:</label>
                    <input
                        type="text"
                        {...register('address.geo.lat')}
                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="address.geo.lng">Longitude:</label>
                    <input
                        type="text"
                        {...register('address.geo.lng')}
                        disabled={isLoading}
                    />
                </div>

                <h4>Company</h4>
                <div>
                    <label htmlFor="company.name">Company Name:</label>
                    <input
                        type="text"
                        {...register('company.name')}
                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="company.catchPhrase">Catch Phrase:</label>
                    <input
                        type="text"
                        {...register('company.catchPhrase')}
                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label htmlFor="company.bs">BS:</label>
                    <input
                        type="text"
                        {...register('company.bs')}
                        disabled={isLoading}
                    />
                </div>

                <button type='submit' disabled={isLoading}>
                    {isLoading ? 'Creating User...' : "user created"}
                </button>
            </form>
        </div>
    )
}

export default Reactform