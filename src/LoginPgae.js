import React from 'react';
import {useForm} from 'react-hook-form';


function LoginPgae() {
      const {
        register,
        handleSubmit,
        // formState: { errors },
      } = useForm();
const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:8000/signlogdetails/logins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          password: data.password
        })
      });

      const result = await response.json();
      console.log(result);

      if (response.ok) {
        console.log("login ");

        
        
      } 

    } catch (error) {
      console.log('Network error:', error);
    

    
    }
  };
  return (
    <div>
    <form onSubmit={handleSubmit(onSubmit)}>
        <label className='form-label'>Email</label>
        <input type="text" className='form-input' placeholder='Enter the email ' {...register("email", { required: "Password is required" })} />
         <label className='form-label'>Password</label>
        <input className='form-input' type="password" placeholder='Enter the password '  {...register("password", { required: "Password is required" })} />
        <button className='btn btn-info' type='/submit'>Login</button>
    </form>
    </div>
  )
}

export default LoginPgae