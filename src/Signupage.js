import React, { useState } from 'react';
import '../src/Signuppage.css';
import { useForm } from 'react-hook-form';
import Alert from 'react-bootstrap/Alert';
import { useNavigate } from 'react-router';
import loginimage from '../src/assets/loginpage.jpg';

function Signupage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const [alert, setAlert] = useState({ message: '', type: null });

  const onSubmit = async (data) => {
    try {
      const res = await fetch("http://localhost:8000/admindetail/signuppagedetails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const result = await res.json();
      console.log("res", result);

      if (res.ok) {
        console.log("Signup successfully");
        setAlert({ message: 'Signup successfully!', type: 'success' });

        setTimeout(() => {
          navigate("/loginpages");
        }, 1500);

      } else {
        console.log("Signup failed:", result.message);
        setAlert({ message: 'Signup failed. Please try again.', type: 'danger' });
      }

      setTimeout(() => {
        setAlert({ message: '', type: null });
      }, 3000);

    } catch (error) {
      console.log("Signup failed due to network or server error:", error);
      setAlert({ message: 'Network error. Please try again.', type: 'danger' });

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
          <img
            style={{ height: '80vh', width: '90%', borderRadius: '20px' }}
            src={loginimage}
            alt="Login"
          />
        </div>

        <form className='forminputvalues' onSubmit={handleSubmit(onSubmit)}>
          
          <label className='form-label'>First Name</label>
          <input className='form-input' {...register("fname", { required: true })} />
          {errors.fname && <span className="error-message">This field is required</span>}

          
          <label className='form-label'>Last Name</label>
          <input className='form-input' {...register("lname", { required: true })} />
          {errors.lname && <span className="error-message">This field is required</span>}

        
          <label className='form-label'>Phone Number</label>
          <input
            className='form-input'
            type="tel"
            {...register("phoneNumber", {
              required: "Phone number is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Enter a valid 10-digit phone number"
              }
            })}
          />
          {errors.phone && <span className="error-message">{errors.phone.message}</span>}
          <label className='form-label'>Password</label>
          <input
            type='password'
            className='form-input'
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && <span className="error-message">{errors.password.message}</span>}

          <label className='form-label'>Confirm Password</label>
          <input
            type='password'
            className='form-input'
            {...register("confirmPassword", {
              required: "Confirm password is required",
              validate: (value) =>
                value === watch("password") || "Passwords do not match"
            })}
          />
          {errors.confirmPassword && (
            <span className="error-message">{errors.confirmPassword.message}</span>
          )}

          
          <label className='form-label'>Email</label>
          <input
            className='form-input'
            type="email"
            {...register("email", {
              required: "Email is required",
             
                message: "Enter a valid email address"
              
            })}
          />
          {errors.email && <span className="error-message">{errors.email.message}</span>}

          
          <input className='submit-btn' type="submit" value="Sign Up" />

          <div className='login-link-container'>
            <p>Already have an account? <a href="/loginpages">Login</a></p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signupage;
