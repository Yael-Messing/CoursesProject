import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from 'react-modal';
import { MDBContainer, MDBRow, MDBCol, MDBCard, MDBCardBody, MDBCardTitle, MDBCardText, MDBBtn, MDBInput, MDBTextArea } from 'mdb-react-ui-kit';

Modal.setAppElement('#root');

export const Course = () => {
  const [courses, setCourses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [currentCourse, setCurrentCourse] = useState(null);
  const [formData, setFormData] = useState({ name: '', courseDescription: '', price: '' });
  const [message, setMessage] = useState('');
  const [lecturers, setLecturers] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCourses();
    // fetchLecturers();
    // fetchCategories();
  }, []);

  const fetchCourses = () => {
    axios.get('http://localhost:8080/api/course/courses')
      .then(response => {
        setCourses(response.data);
      })
      .catch(error => {
        console.error('Error fetching courses:', error);
      });
  };

  // const fetchLecturers = () => {
  //   axios.get('http://localhost:8080/api/lecturers')
  //     .then(response => {
  //       setLecturers(response.data);
  //     })
  //     .catch(error => {
  //       console.error('Error fetching lecturers:', error);
  //     });
  // };

  // const fetchCategories = () => {
  //   axios.get('http://localhost:8080/api/categories')
  //     .then(response => {
  //       setCategories(response.data);
  //     })
  //     .catch(error => {
  //       console.error('Error fetching categories:', error);
  //     });
  // };

  const handleOpenModal = (mode, course = null) => {
    setModalMode(mode);
    if (mode === 'update' && course) {
      setCurrentCourse(course);
      setFormData({
        name: course.name,
        courseDescription: course.courseDescription,
        price: course.price,
        lecturerId: course.lecturer ? course.lecturer.id : '',
        categoryId: course.category ? course.category.id : '',
      });
    } else {
      setFormData({ name: '', courseDescription: '', price: '' });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentCourse(null);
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
      const updatedCourse = {
        ...currentCourse,
        ...formData,
        // lecturer: lecturers.find((lecturer) => lecturer.id === formData.lecturerId),
        // category: categories.find((category) => category.id === formData.categoryId),
      };

      axios.put(`http://localhost:8080/api/course/updateCourses/${currentCourse.id}`, updatedCourse)
        .then(response => {
          setCourses(courses.map(course => (course.id === currentCourse.id ? response.data : course)));
          handleCloseModal();
          setMessage('Course updated successfully');
        })
        .catch(error => {
          if (error.response) {
            if (error.response.status === 404) {
              setMessage('Course not found');
            } else if (error.response.status === 409) {
              setMessage('A course with this name already exists');
            } else {
              setMessage('Error updating course');
            }
          } else {
            setMessage('Error updating course');
          }
        });
    }
  };

  // delete course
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

  return (
    <MDBContainer style={{ marginLeft: '10%', marginTop: '9%' }}>
      <MDBBtn onClick={() => handleOpenModal('add')} color='primary' style={{ marginBottom: '20px' }}>Add a New Course</MDBBtn>
      <MDBRow>
        {courses.length > 0 ? (
          courses.map((course) => (
            <MDBCol md='4' key={course.id} style={{ marginBottom: '20px' }}>
              <MDBCard>
                <MDBCardBody>
                  <MDBCardTitle>{course.name}</MDBCardTitle>
                  <MDBCardText>
                    <strong>Description:</strong> {course.courseDescription}
                  </MDBCardText>
                  <MDBCardText>
                    <strong>Price:</strong> ${course.price}
                  </MDBCardText>
                  {/* <MDBCardText> */}
                    {/* <strong>Lecturer name:</strong> {course.lecturer.lecturerName ? course.lecturer.lecturerName : ' '} */}
                  {/* </MDBCardText> */}
                  <MDBBtn onClick={() => handleOpenModal('update', course)} color='warning' style={{ marginRight: '10px' }}>Update</MDBBtn>
                  <MDBBtn onClick={() => deleteCourse(course.id)} color='danger'>Delete</MDBBtn>
                </MDBCardBody>
              </MDBCard>
            </MDBCol>
          ))
        ) : (
          <p>No courses available</p>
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
          {/* Uncomment if needed */}
          {/* <MDBInput
            type='select'
            label='Lecturer'
            name='lecturerId'
            value={formData.lecturerId || ''}
            onChange={handleChange}
          >
            <option value=''>Select Lecturer</option>
            {lecturers.map((lecturer) => (
              <option key={lecturer.id} value={lecturer.id}>
                {lecturer.name}
              </option>
            ))}
          </MDBInput> */}
          {/* <MDBInput
            type='select'
            label='Category'
            name='categoryId'
            value={formData.categoryId || ''}
            onChange={handleChange}
          >
            <option value=''>Select Category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </MDBInput> */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
            <MDBBtn type='submit' color='primary'>
              {modalMode === 'add' ? 'Add Course' : 'Update Course'}
            </MDBBtn>
            <MDBBtn type='button' onClick={handleCloseModal} color='secondary'>
              Cancel
            </MDBBtn>
          </div>
        </form>
        {message && <p>{message}</p>}
      </Modal>
    </MDBContainer>
  );
};

export default Course;
