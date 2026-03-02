import React from 'react';
import {useForm} from 'react-hook-form'

function Signpage() {
    const {
            register,
            handleSubmit,
            // formState: { errors },
          } = useForm();
    const onSubmit = async (data) =>{
        console.log('data');
    }
  return (
    <div>
        <form onSubmit={handleSubmit(onSubmit)}>
        <label className='form-label'>Name</label>
        <input type="text" className='form-input' placeholder='Enter the Name ' {...register("name", { required: "Password is required" })} />
         <label className='form-label'>Email</label>
        <input className='form-input' type="text" placeholder='Enter the Email '  {...register("email", { required: "Password is required" })} />
        <label className='form-label'>Email</label>
        <input className='form-input' type="password" placeholder='Enter the password '  {...register("password", { required: "Password is required" })} />
        <button className='btn btn-info' type='/submit'>Sign up</button>
    </form>
    </div>
  )
}

export default Signpage