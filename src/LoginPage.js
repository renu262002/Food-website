import React, { useState } from 'react';
import '../src/LoginPage.css';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { Button } from 'react-bootstrap';
import Alert from 'react-bootstrap/Alert';
import loginimage from '../src/assets/loginpage.jpg';

function LoginPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  
  const [alert, setAlert] = useState({ message: '', type: null });

  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:8000/admindetail/loginpagedetils", {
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
        setAlert({ message: 'Login successful!', type: 'success' });

        setTimeout(() => {
          localStorage.setItem("token", result.token);
          localStorage.setItem("id", result.data._id);
          navigate("/header");
        }, 1500); 
        
      } else {
        setAlert({ message: result.message || 'Login failed. Please try again.', type: 'danger' });
       
        setTimeout(() => {
          setAlert({ message: '', type: null });
        }, 3000);
      }

    } catch (error) {
      console.log('Network error:', error);
      setAlert({ message: 'Network error. Please check your connection.', type: 'danger' });

      setTimeout(() => {
        setAlert({ message: '', type: null });
      }, 3000);
    }
  };

  return (
    <div className='signup-container'>
   
      {alert.type && (
        <div className="toast-container">
          <Alert variant={alert.type}>{alert.message}</Alert>
          
       
        </div>
      )}
      
      <div className='d-flex'>
        
        <div>
          
          <img style={{ height: '60vh', width: '100%', borderRadius: '20px',marginLeft:'70%' }} src={loginimage} alt="Login"></img>
        </div>
      
        
        <div className='forminputvalues'>
          <form onSubmit={handleSubmit(onSubmit)}>
            <label className='form-labels'>Email</label><br />
            <input
              className='text-area-contents'
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && <span style={{ color: 'red' }}>{errors.email.message}</span>}
            <br />

            <label className='form-labels'>Password</label><br />
            <input
              type='password'
              className='text-area-contents'
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && <span style={{ color: 'red' }}>{errors.password.message}</span>}
            <br />
            
           
            <Button className='sub-btn' type="submit">Login</Button>
            
            <div className='login-link-container'>
              <p>Don't have an account? <a href="/signuppage">Sign Up</a></p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;