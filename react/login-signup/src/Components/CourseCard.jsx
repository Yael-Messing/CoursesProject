import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import {
  MDBCard,
  MDBCardBody,
  MDBCardText,
  MDBBtn
} from 'mdb-react-ui-kit';

const CourseCard = ({ course, onAdd, onDelete }) => {
    const { courseId } = useParams();
    const [currentCourse, setCurrentCourse] = useState(null); // שינוי ל-currentCourse כדי להימנע מהתנגשויות
    const [formData, setFormData] = useState({});
    const [message, setMessage] = useState('');
    const [refresh, setRefresh] = useState(false); // State לרענון


  useEffect(() => {
    axios.get(`http://localhost:8080/api/course/coursesById/${courseId}`)
      .then(response => {
        setCurrentCourset(response.data);
        setFormData({
          name: response.data.name,
          courseDescription: response.data.courseDescription,
          price: response.data.price,
          lecturerId: response.data.lecturer ? response.data.lecturer.id : '',
          categoryId: response.data.category ? response.data.category.id : ''
        });
      })
      .catch(error => {
        console.error('Error fetching course:', error);
      });

  }, [courseId, refresh]);

  const deleteCourse = (id) => {
    
    axios.delete(`http://localhost:8080/api/course/deleteCourse/${id}`)
      .then(() => {
        // Handle successful deletion (e.g., redirect or update state)
        console.log('Course deleted');
        window.location.href = '/courses'; // Redirect to courses list or other appropriate page
      })
      .catch(error => {
        console.error('Error deleting course:', error);
        setMessage('Error deleting course');
      });

      
  };

  if (!course) {
    return null; 
  }
    return (
      <MDBCard style={{ height: '100%', display: 'flex', flexDirection: 'column', marginBottom: '20px' }}>
        <MDBCardBody style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          <MDBCardText>
            <strong>{course.name}</strong>
            <br/>

          </MDBCardText>
          <div style={{ marginTop: 'auto' }}>
            <Link to={`/courses/${course.id}`} style={{ marginRight: '10px' }}>
              <MDBBtn color='info' style={{ width: '100%' }}>Show details</MDBBtn>
            </Link>
            <br/>
            <br/>
            <MDBBtn color='info' style={{ width: '100%', marginRight: '10px' }} size='sm' onClick={() => deleteCourse(course.id)}>
                  Delete Course
              </MDBBtn>
          </div>
        </MDBCardBody>
      </MDBCard>
    );
  };

export default CourseCard;
