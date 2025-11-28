import React from 'react'
import useForm from './useForm'

export default function RegistrationForm({ onSubmit }) {
    const submitHandler = onSubmit ?? ((data) => {
        console.log('Registration data:', data)
    })
    const { values, handleChange, handleSubmit } = useForm({ username: '', email: '', password: '' }, submitHandler)
  return (
    <form onSubmit={handleSubmit}>
        <h3>Register</h3>
        <input name="username" value={values.username} onChange={handleChange} placeholder="Username" />
        <input name="email" value={values.email} onChange={handleChange} placeholder="Email" />
        <input name="password" value={values.password} onChange={handleChange} placeholder="Password" />
        <button type="submit">Register</button>
    </form>
  )
}