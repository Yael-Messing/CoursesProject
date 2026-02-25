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
import { Link , useNavigate} from 'react-router-dom';

function SignUp() {
  const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const onSubmit = async (data) => {
      console.log(data);
    
      try {
        // שליחת הנתונים לשרת
        const response = await fetch('http://localhost:8080/api/users/signUp', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(data)
        });
    
        // טיפול בתגובה מהשרת
        if (response.status === 201  || response.data === 200) { // סטטוס 201: נוצר בהצלחה
          navigate('/category'); // ניתוב לדף קורסים לאחר הרשמה מוצלחת
        } else if (response.status === 409) { // סטטוס 409: קונפליקט - המשתמש כבר קיים
          const errorData = await response.json();
          alert(errorData.message || 'User already exists');
        } else if (response.status === 500) { // סטטוס 500: שגיאה בשרת
          const errorData = await response.json();
          alert(errorData.message || 'An error occurred while registering the user');
        } else {
          const errorData = await response.json();
          alert(errorData.message || 'Failed to sign up');
        }
      } catch (error) {
        console.error('Error signing up:', error);
        alert('Error signing up');
      }
    };
    

  return (

     <MDBContainer fluid className='p-4 background-radial-gradient'>
      <MDBRow className='d-flex align-items-center'>
        <MDBCol md='6' lg='5' className='text-center text-md-start d-flex flex-column justify-content-center mb-5 mb-md-0'>
        <div style={{ position: 'relative', height: '100vh' }}>
  <h1 className="text-orange my-1" style={{ color: ' hsl(187, 87%, 69%)', top: '8%', left: '30%', fontSize: '240%'}}>We see you are a new user, join us now!</h1>
</div>        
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
    


          <MDBCard className='my-5 bg-glass'>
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

                {/* <MDBInput
                  wrapperClass='mb-4'
                  label='Confirm Password'
                  id='formConfirmPassword'
                  type='password'
                  {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (value) =>
                      value === watch('password') || 'Passwords do not match'
                  })}
                  invalid={!!errors.confirmPassword}
                />
                {errors.confirmPassword && <div className='text-danger'>{errors.confirmPassword.message}</div>} */}

                <MDBInput
                  wrapperClass='mb-4'
                  label='Phone Number'
                  id='formPhoneNumber'
                  type='tel'
                  {...register('phoneNumber', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: 'Phone number must be 10 digits'
                    }
                  })}
                  invalid={errors.phoneNumber ? 'true' : undefined}
                />
                {errors.phoneNumber && <div className='text-danger'>{errors.phoneNumber.message}</div>}

                <MDBInput
                  wrapperClass='mb-4'
                  label='Address'
                  id='formAddress'
                  type='text'
                  {...register('address', {
                    required: 'Address is required',
                    minLength: {
                      value: 5,
                      message: 'Address must be at least 5 characters long'
                    }
                  })}
                  invalid={errors.address ? 'true' : undefined}
                />
                {errors.address && <div className='text-danger'>{errors.address.message}</div>}

                {/* <div className='d-flex justify-content-center mb-4'>
                  <MDBCheckbox
                    name='flexCheck'
                    value=''
                    id='flexCheckDefault'
                    label='Subscribe to our newsletter'
                    {...register('newsletter')}
                  />
                </div> */}

                <MDBBtn className='w-100 mb-4 btn-orange' size='md' type='submit'>Sign Up</MDBBtn>

                <Link to="/Login">
                  <MDBBtn className='w-100 mb-4 btn-orange' size='md' type='submit'>To sign in</MDBBtn>
                </Link>
              </form>

              {/* <div className="text-center">
                <p>or sign up with:</p>
                <MDBBtn tag='a' color='none' className='mx-3 btn-icon'>
                  <MDBIcon fab icon='facebook-f' size="sm" />
                </MDBBtn>
                <MDBBtn tag='a' color='none' className='mx-3 btn-icon'>
                  <MDBIcon fab icon='twitter' size="sm" />
                </MDBBtn>
                <MDBBtn tag='a' color='none' className='mx-3 btn-icon'>
                  <MDBIcon fab icon='google' size="sm" />
                </MDBBtn>
                <MDBBtn tag='a' color='none' className='mx-3 btn-icon'>
                  <MDBIcon fab icon='github' size="sm" />
                </MDBBtn>
              </div> */}
            </MDBCardBody>
          </MDBCard>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
}

export default SignUp;
