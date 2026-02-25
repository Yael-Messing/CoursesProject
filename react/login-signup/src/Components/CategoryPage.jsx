import React, { useEffect, useState } from 'react';
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBBtn,
  MDBRipple,
  MDBContainer,
  MDBRow,
  MDBCol
} from 'mdb-react-ui-kit';
import { useParams } from 'react-router-dom';

const CategoryPage = () => {
  const { categoryId } = useParams();
  const [category, setCategory] = useState(null);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // Fetch category details
    fetch(`http://localhost:8080/api/category/${categoryId}`)
      .then(response => response.json())
      .then(data => setCategory(data))
      .catch(error => console.error('Error fetching category:', error));

    // Fetch courses in the category
    fetch(`http://localhost:8080/api/category/${categoryId}/courses`)
      .then(response => response.json())
      .then(data => setCourses(data))
      .catch(error => console.error('Error fetching courses:', error));
  }, [categoryId]);

  return (
    <MDBContainer>
      <h1>{category ? category.name : 'Loading...'}</h1>
      <MDBRow className='mb-4 justify-content-center'>
        {courses.map((course, index) => (
          <MDBCol key={index} md='4' className='d-flex justify-content-center mb-4'>
            <MDBCard>
              <MDBRipple rippleColor='light' rippleTag='div' className='bg-image hover-overlay'>
                <MDBCardImage src={course.imageUrl} fluid alt='Course Image' />
                <a>
                  <div className='mask' style={{ backgroundColor: 'rgba(251, 251, 251, 0.15)' }}></div>
                </a>
              </MDBRipple>
              <MDBCardBody>
                <MDBCardTitle>{course.title}</MDBCardTitle>
                <MDBCardText>
                  {course.description}
                </MDBCardText>
                <MDBBtn href={`/course/${course.id}`}>More Info</MDBBtn>
              </MDBCardBody>
            </MDBCard>
          </MDBCol>
        ))}
      </MDBRow>
    </MDBContainer>
  );
};

export default CategoryPage;
