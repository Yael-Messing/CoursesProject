import React, { Component } from 'react'

const CourseDetail=()=>{
      const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/course/courses')
      .then(response => {
        console.log('Courses fetched:', response.data);
        setCourses(response.data);
      })
      .catch(error => {
        console.error('Error fetching courses:', error);
      });
  }, []);

  return (
    <MDBContainer className='py-5' style={{marginLeft: '10%', marginTop: '3%'}}>
      <MDBRow className='justify-content-center'>
        {courses.length > 0 ? (
          courses.map((course) => (
            <MDBCol key={course.id} md='4' className='mb-4'>
                <MDBCard className='mb-4 d-flex flex-column' style={{ border: '1px solid #dee2e6', borderRadius: '0.8rem', height: '100%' }}>
                <MDBCardImage 
                  src={course.imageUrl || 'https://via.placeholder.com/150'} 
                  position='top' 
                  alt={course.name} 
                  style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />
                <MDBCardBody className='d-flex flex-column' style={{ flex: '1 0 auto' }}>

                  <MDBCardTitle style={{ color: '#007bff' }}>{course.name}</MDBCardTitle>
                  <MDBCardText style={{ marginBottom: '10px' }}>
                    <strong>Description:</strong> {course.courseDescription}
                  </MDBCardText>
                  <MDBCardText style={{ marginBottom: '10px' }}>
                    <strong>Price:</strong> ${course.price}
                  </MDBCardText>
                  <MDBBtn color='danger' onClick={() => deleteCourse(course.id)}>🗑️</MDBBtn>
                  
                </MDBCardBody>
              </MDBCard>
            </MDBCol>
          ))
        ) : (
          <MDBTypography tag='h5' className='text-center' style={{ color: '#6c757d' }}>
            no courses available
          </MDBTypography>
        )}
      </MDBRow>
      <MDBRow className='justify-content-center mt-4'>
        <MDBCol md='4' className='text-center'>
          <button onClick={() => addCourse({ name: "New Course", courseDescription: "Description", price: 100 })}>
            Add Course
          </button>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
    
  }


export default CourseDetail;