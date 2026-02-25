import React from 'react';
import {
    MDBBtn,
    MDBContainer,
    MDBRow,
    MDBCol,
    MDBCard,
    MDBCardBody,
    MDBInput,
    MDBCheckbox,
    MDBIcon
} from 'mdb-react-ui-kit';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {

    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();


    const onSubmit = async (data) => {

      try {
        const response = await axios.post('http://localhost:8080/api/users/login', data)
    
        if (response.status === 200 || response.status === 201 || response.status === 400) {
            navigate('/category');
        }
      } catch (error) {
          if (error.response && error.response.status === 404) {
              navigate('/signup')
          } else {
              console.error('Error during login or user check:', error);
          }
      }
  };
  
  
    return (
      <MDBContainer fluid className='p-4 background-radial-gradient'>
      <MDBRow className='d-flex align-items-center'>
        <MDBCol md='6' lg='5' className='text-center text-md-start d-flex flex-column justify-content-center mb-5 mb-md-0'>
          <h1 className="text-orange my-2"></h1>
          <div className='image-container'>
            <img
              src='./3333333333.jpg'
              alt='Promotional' 
              className='promo-image'
            />
          </div>
        </MDBCol>
    
        <MDBCol md='6' lg='5' className='login-card-container'>
          <div id='radius-shape-1' className='position-absolute rounded-circle shadow-5-strong'></div>
          <div id='radius-shape-2' className='position-absolute shadow-5-strong'></div>
    
          <MDBCard className='my-5 bg-glass login-card'>
            <MDBCardBody className='p-5'>
              <form onSubmit={handleSubmit(onSubmit)}>
                <MDBRow>
                  <MDBCol col='6'>
                    <MDBInput
                      wrapperClass='mb-4'
                      label='First Name'
                      id='formFirstName'
                      type='text'
                      {...register('firstName', {
                        required: 'First name is required',
                        minLength: {
                          value: 3,
                          message: 'First name must be at least 3 characters long'
                        },
                        maxLength: {
                          value: 15,
                          message: 'First name cannot exceed 15 characters'
                        },
                        pattern: {
                          value: /^[A-Za-z]+$/, 
                          message: 'First name can only contain letters'
                        }
                      })}
                      invalid={errors.firstName ? 'true' : undefined}
                    />
                    {errors.firstName && <div className='text-danger'>{errors.firstName.message}</div>}
                  </MDBCol>
    
                  <MDBCol col='6'>
                    <MDBInput
                      wrapperClass='mb-4'
                      label='Last Name'
                      id='formLastName'
                      type='text'
                      {...register('lastName', {
                        required: 'Last name is required',
                        minLength: {
                          value: 3,
                          message: 'Last name must be at least 3 characters long'
                        },
                        maxLength: {
                          value: 15,
                          message: 'Last name cannot exceed 15 characters'
                        },
                        pattern: {
                          value: /^[A-Za-z]+$/, 
                          message: 'First name can only contain letters'
                        }
                      })}
                      invalid={errors.lastName ? 'true' : undefined}
                    />
                    {errors.lastName && <div className='text-danger'>{errors.lastName.message}</div>}
                  </MDBCol>
                </MDBRow>
    
                <MDBInput
                  wrapperClass='mb-4'
                  label='Email'
                  id='formEmail'
                  type='email'
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Email is not valid'
                    }
                  })}
                  invalid={errors.email ? 'true' : undefined}
                />
                {errors.email && <div className='text-danger'>{errors.email.message}</div>}
    
                <MDBInput
                  wrapperClass='mb-4'
                  label='Password'
                  id='formPassword'
                  type='password'
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters long'
                    }
                  })}
                  invalid={errors.password ? 'true' : undefined}
                />
                {errors.password && <div className='text-danger'>{errors.password.message}</div>}
    
                <MDBBtn className='w-100 mb-4 btn-orange' size='md' type='submit'>Sign in</MDBBtn>
                <Link to="/signup">
                  <MDBBtn className='w-100 mb-4 btn-orange' size='md' >To Sign Up</MDBBtn>
                </Link>

              </form>
            </MDBCardBody>
          </MDBCard>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
}

export default Login;