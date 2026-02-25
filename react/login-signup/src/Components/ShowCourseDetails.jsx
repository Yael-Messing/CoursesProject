import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import Modal from 'react-modal';
import {
  MDBCard,
  MDBCardBody,
  MDBCardText,
  MDBCardTitle,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBBtn
} from 'mdb-react-ui-kit';

Modal.setAppElement('#root');

const Notification = ({ message, onClose }) => (
  <div style={{
    position: 'fixed',
    top: '20%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: '#f0f8ff',
    padding: '30px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
    zIndex: 1000,
    textAlign: 'center',
    width: '80%',
    maxWidth: '600px',
    borderRadius: '12px',
    border: '1px solid #b0e0e8',
    fontFamily: 'Arial, sans-serif'
  }}>
    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px' }}>{message}</p>
    <Link to='/category'>
      <MDBBtn color='primary' style={{ fontSize: '1.1rem', padding: '10px 20px', borderRadius: '8px' }}>Add another course</MDBBtn>
    </Link>
  </div>
);

const ShowCourseDetails = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [notification, setNotification] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');
  const [lecturers, setLecturers] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:8080/api/course/coursesById/${courseId}`)
      .then(response => {
        setCourse(response.data);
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

  }, [courseId]);

  const showNotification = () => {
    setNotification(true);
  };

  const closeNotification = () => {
    setNotification(false);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setMessage('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:8080/api/course/updateCourses/${courseId}`, {
      ...course,
      ...formData,
      lecturer: lecturers.find((lecturer) => lecturer.id === formData.lecturerId),
      category: categories.find((category) => category.id === formData.categoryId),
    })
      .then(response => {
        setCourse(response.data);
        handleCloseModal();
        setMessage('Course updated successfully');
      })
      .catch(error => {
        console.error('Error updating course:', error);
        setMessage('Error updating course');
      });
  };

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
    return <p style={{ marginLeft: '10%', marginTop: '10%' }}>The course does not exist</p>;
  }

  return (
    <MDBContainer style={{ marginLeft: '10%', marginTop: '10%' }}>
      <MDBRow className='justify-content-center'>
        <MDBCol md='8'>
          <MDBCard className='mb-4 d-flex flex-column' style={{ border: '1px solid #dee2e6', borderRadius: '0.8rem', height: '100%' }}>
            <MDBCardBody className='d-flex flex-column' style={{ flex: '1 0 auto' }}>
              <MDBCardTitle style={{ color: '#007bff' }}>{course.name}</MDBCardTitle>
              <MDBCardText style={{ marginBottom: '10px' }}>
                <strong>Description:</strong> {course.courseDescription}
              </MDBCardText>
              <MDBCardText style={{ marginBottom: '10px' }}>
                <strong>Price:</strong> ${course.price}
              </MDBCardText>
              <div style={{ display: 'flex', justifyContent: 'center', padding: '10px' }}>
                <MDBBtn onClick={showNotification}>buy now</MDBBtn>
                <MDBBtn size='sm' onClick={handleOpenModal} className='mx-1'>
                  Update Course
                </MDBBtn>
                {/* <MDBBtn size='sm' onClick={() => deleteCourse(course.id)}>
                  Delete Course
                </MDBBtn> */}
              </div>
            </MDBCardBody>
          </MDBCard>
        </MDBCol>
      </MDBRow>

      {notification && <Notification message="The course has been added to your cart!" onClose={closeNotification} />}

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
        <h2>Update Course</h2>
        <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label>Name:</label>
            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>
          <div>
            <label>Description:</label>
            <textarea
              name='courseDescription'
              value={formData.courseDescription}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ccc', height: '100px' }}
            />
          </div>
          <div>
            <label>Price:</label>
            <input
              type='number'
              name='price'
              value={formData.price}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>
          <div>           
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
            <button type='submit'>
              Update Course
            </button>
            <button type='button' onClick={handleCloseModal}>
              Cancel
            </button>
          </div>
        </form>
        {message && <p>{message}</p>}
      </Modal>
    </MDBContainer>
  );
};

export default ShowCourseDetails;
