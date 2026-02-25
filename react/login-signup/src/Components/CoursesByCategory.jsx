import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Modal from 'react-modal';
import {
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBBtn,
  MDBRipple,
  MDBCardImage,
  MDBInput,
  MDBTextArea
} from 'mdb-react-ui-kit';

Modal.setAppElement('#root');

const CourseByCategory = () => {
  const { categoryId } = useParams();
  const [courses, setCourses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [formData, setFormData] = useState({ name: '', courseDescription: '', price: '' });
  const [message, setMessage] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8080/api/course/courses')
      .then(response => {
        const allCourses = response.data;

        // Define the number of courses per category
        const coursesPerCategory = [9, 6, 6, 6, 3, 6];
        const startIndex = coursesPerCategory.slice(0, parseInt(categoryId) - 1).reduce((sum, count) => sum + count, 0);
        const endIndex = startIndex + coursesPerCategory[parseInt(categoryId) - 1];

        const categorizedCourses = allCourses.slice(startIndex, endIndex);
        setCourses(categorizedCourses);
      })
      .catch(error => {
        console.error('Error fetching courses:', error);
      });
  }, [categoryId]);

  const handleOpenModal = (mode, course = null) => {
    setModalMode(mode);
    setSelectedCourse(course);
    setFormData(course ? { name: course.name, courseDescription: course.courseDescription, price: course.price } : { name: '', courseDescription: '', price: '' });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setMessage('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalMode === 'add') {
      axios.post('http://localhost:8080/api/course/addCourses', formData)
        .then(response => {
          setCourses([...courses, response.data]);
          handleCloseModal();
          setMessage('Course added successfully');
        })
        .catch(error => {
          console.error('Error adding course:', error);
          setMessage('Error adding course');
        });
    } else if (modalMode === 'update') {
      axios.put(`http://localhost:8080/api/course/updateCourse/${selectedCourse.id}`, formData)
        .then(response => {
          setCourses(courses.map(course => course.id === response.data.id ? response.data : course));
          handleCloseModal();
          setMessage('Course updated successfully');
        })
        .catch(error => {
          console.error('Error updating course:', error);
          setMessage('Error updating course');
        });
    }
  };

  const deleteCourse = (id) => {
    axios.delete(`http://localhost:8080/api/course/deleteCourse/${id}`)
      .then(() => {
        setCourses(courses.filter(course => course.id !== id));
        setMessage('Course deleted successfully');
      })
      .catch(error => {
        console.error('Error deleting course:', error);
        setMessage('Error deleting course');
      });
  };

  const CourseCard = ({ course }) => (
    <MDBCard style={{ width: '18rem' }}>
      <MDBRipple rippleTag='div' className='bg-image hover-overlay'>
        {/* <MDBCardImage src={course.imageUrl} fluid alt='Course Image' /> */}
        <a>
          <div className='mask' style={{ backgroundColor: 'rgba(251, 251, 251, 0.15)' }}></div>
        </a>
      </MDBRipple>
      <MDBCardBody>
        <MDBCardTitle>{course.name}</MDBCardTitle>
        {/* <MDBCardText>{course.courseDescription}</MDBCardText> */}
        {/* <MDBCardText>${course.price}</MDBCardText> */}
        <MDBBtn href={`/courses/${course.id}`}>View Course</MDBBtn>
        {/* <MDBBtn onClick={() => handleOpenModal('update', course)} color='warning' style={{ marginTop: '10px' }}>Edit</MDBBtn> */}
        <MDBBtn onClick={() => deleteCourse(course.id)} color='danger' style={{ marginTop: '10px' }}>Delete</MDBBtn>
      </MDBCardBody>
    </MDBCard>
  );

  return (
    <MDBContainer style={{ marginLeft: '10%', marginTop: '4%' }}>
      <MDBBtn onClick={() => handleOpenModal('add')} color='primary' style={{ marginBottom: '20px' }}>Add a New Course</MDBBtn>
      <MDBRow className='mb-4 justify-content-center'>
        {courses.length > 0 ? (
          courses.map((course, index) => (
            <MDBCol key={index} md='4' className='d-flex justify-content-center mb-4' style={{ maxWidth: '350px' }}>
              <CourseCard course={course} />
            </MDBCol>
          ))
        ) : (
          <MDBCol className='d-flex justify-content-center'>
            <div>No courses available</div>
          </MDBCol>
        )}
      </MDBRow>

      <Modal
        isOpen={isModalOpen}
        onRequestClose={handleCloseModal}
        style={{
          content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            marginRight: '-50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: 'auto',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)'
          },
          overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.5)'
          }
        }}
      >
        <h2>{modalMode === 'add' ? 'Add New Course' : 'Update Course'}</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <MDBInput
            label='Name'
            name='name'
            value={formData.name}
            onChange={handleChange}
            type='text'
          />
          <MDBTextArea
            label='Description'
            name='courseDescription'
            value={formData.courseDescription}
            onChange={handleChange}
            rows={4}
          />
          <MDBInput
            label='Price'
            name='price'
            value={formData.price}
            onChange={handleChange}
            type='number'
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
            <MDBBtn type='submit' color='primary'>
              {modalMode === 'add' ? 'Add Course' : 'Update Course'}
            </MDBBtn>
            <MDBBtn type='button' onClick={handleCloseModal} color='secondary'>
              Cancel
            </MDBBtn>
          </div>
        </form>
        {/* {message && <p>{message}</p>} */}
      </Modal>
    </MDBContainer>
  );
};

export default CourseByCategory;
