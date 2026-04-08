import React, { useState } from 'react'
import './RegisterForm.css'

export default function RegisterForm() {

    const [error, setError] = useState('')
    const [passwordcorrect, setPasswordcorrect] = useState('')
    const [passworderror, setPassworderror] = useState('')
    const [numberError, setNumberError] = useState('')
    const [pincodeError, setPincodeError] = useState('')
    const [emailError, setEmailerror] = useState('')
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        number: '',
        address: '',
        city: '',
        state: '',
        country: '',
        pincode: ''
    })

    const handleinput = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value
        })
    }

    const login = (e) => {

        setError('')
        setEmailerror('')
        setPassworderror('')
        setNumberError('')
        setPincodeError('')

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        e.preventDefault()
        if (!form.email || !form.name || !form.number || !form.password || !form.address || !form.city || !form.country || !form.state || !form.pincode) {
            setError("All Fields Are Required")
            return;
        }
        if (!emailPattern.test(form.email)) {
            setEmailerror('please give proper Email')
            return;
        }
        if (form.number.length !== 10) {
            setNumberError('Invalid Number')
            return;
        }

        if (passwordcorrect !== form.password) {
            setPassworderror('Password is not match')
            return;
        }

        if (form.pincode.length !== 6) {
            setPincodeError('Please Enter Valid Pinzip')
            return;
        }

        alert('Succesfully Submitted')

    }



    return (
        <div>
            <form className='main-container' onSubmit={login}>
                <div className='loginpage-main-container'>
                    <div style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                        <h3 style={{ color: 'red' }}>Register Form</h3>
                    </div>
                    <div>
                        <label>Name</label> <br />
                        <input onChange={handleinput} name='name' value={form.name} type='text' placeholder='Enter your Name' className='input-style' />
                    </div>
                    <div>
                        <label>Email</label> <br />
                        <input onChange={handleinput} name='email' value={form.email} type='text' placeholder='Enter your Email' className='input-style' />
                        <div>
                            <p className='error-message'>{emailError}</p>
                        </div>
                    </div>
                    <div>
                        <label>Number</label> <br />
                        <input onChange={handleinput} name='number' value={form.number} type='number' placeholder='Enter your Phone Number' className='input-style' />
                        <div>
                            <p className='error-message'>{numberError}</p>
                        </div>
                    </div>
                    <div>
                        <label>Password</label> <br />
                        <input onChange={handleinput} name='password' value={form.password} type='password' placeholder='Enter your Password' className='input-style' />
                    </div>
                    <div>
                        <label>Confirm Password</label> <br />
                        <input onChange={(e) => setPasswordcorrect(e.target.value)} name='confirmpassword' type='password' placeholder='Enter your Password' className='input-style' />
                        <div>
                            <p className='error-message'>{passworderror}</p>
                        </div>
                    </div>
                    <div>
                        <label>Address</label> <br />
                        <textarea onChange={handleinput} name='address' value={form.address} type='password' placeholder='Address' className='input-style' />
                    </div>
                    <div>
                        <label>City</label> <br />
                        <input onChange={handleinput} name='city' type='text' value={form.city} placeholder='Enter your City' className='input-style' />
                    </div>
                    <div>
                        <label>State</label> <br />
                        <input onChange={handleinput} name='state' type='text' value={form.state} placeholder='Enter your Password' className='input-style' />
                    </div>
                    <div>
                        <label>Country</label> <br />
                        <input onChange={handleinput} name='country' value={form.country} type='text' placeholder='Enter your Country' className='input-style' />
                    </div>
                    <div>
                        <label>Pin Code</label> <br />
                        <input onChange={handleinput} name='pincode' value={form.pincode} type='number' placeholder='Enter your Zip code' className='input-style' />
                        <div>
                            <p className='error-message'>{pincodeError}</p>
                        </div>
                    </div>
                    <div>
                        <button type='submit' className='signin-button'>Sign In</button>
                    </div>
                    <div>
                        <p className='error-message'>{error}</p>
                    </div>
                </div>
            </form>
        </div>
    )
}
