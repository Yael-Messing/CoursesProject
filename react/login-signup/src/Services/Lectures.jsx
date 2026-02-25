import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBTypography
} from 'mdb-react-ui-kit';

export const Lecturers = () => {
  const [lectures, setLectures] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/Lecturer/lecturers')
      .then(response => {
        setLectures(response.data);
      })
      .catch(error => {
        console.error('Error fetching lectures:', error);
      });
  }, []);

  return (
    <MDBContainer className='py-5' style={{marginLeft: '10%', marginTop: '3%'}}>
      <MDBRow className='justify-content-center'>
        {lectures.length > 0 ? (
          lectures.map((lecturer) => (
            <MDBCol key={lecturer.id} md='4' className='mb-4' >
              <MDBCard style={{ border: '1px solid #dee2e6', borderRadius: '0.8rem' }}>
                <MDBCardBody >
                  <MDBCardTitle style={{ color: '#007bff' }}>{lecturer.lecturerName}</MDBCardTitle>
                  <MDBCardText style={{marginBottom: '10px' }}>
                    <strong>City Address:</strong> {lecturer.address}
                  </MDBCardText>
                  <MDBCardText style={{ marginBottom: '10px' }}>
                    <strong>Profession:</strong> {lecturer.profession}
                  </MDBCardText>
                  <MDBCardText style={{ marginBottom: '10px' }}>
                    <strong>Years of Seniority:</strong> {lecturer.yearsOfSeniority}
                  </MDBCardText>
                </MDBCardBody>
              </MDBCard>
            </MDBCol>
          ))
        ) : (
          <MDBTypography tag='h5' className='text-center' style={{ color: '#6c757d' }}>
            No lecturers available
          </MDBTypography>
        )}
      </MDBRow>
    </MDBContainer>
  );
};

export default Lecturers;
