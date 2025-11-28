import React from 'react'

export default function useForm(initialValues,onSubmit){
    const [values,setValues] = React.useState(initialValues)
    const handleChange = (e) => {
        const {name,value} = e.target
        const nextValues = {
            ...values,
            [name]: value
        }
        setValues(nextValues)
        console.log('useForm.handleChange', { name, value, nextValues })
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('useForm.handleSubmit', { values })
        onSubmit(values)
    }
    return {
        values,
        handleChange,
        handleSubmit
    }
} 