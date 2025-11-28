import React from 'react'
import useForm from './useForm'

export default function Loginform({ onSubmit }) {
   const submitHandler = onSubmit ?? ((data) => {
        console.log('Form submitted with data:', data)
   })
   const { values, handleChange, handleSubmit } = useForm({ email: '', password: '' }, submitHandler)
  return (
    <form onSubmit={handleSubmit}>
        <h3>Login</h3>
        <input name="email" value={values.email} onChange={handleChange} placeholder="Email" />
        <input name="password" value={values.password} onChange={handleChange} placeholder="Password" />
        <button type="submit">Submit</button>
    </form>
  )
}