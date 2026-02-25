import React, { useEffect, useState } from 'react';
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
  MDBCardImage
} from 'mdb-react-ui-kit';

import { Link } from 'react-router-dom';
import '../Login.css';
import drawImage from '../images/draw.jpg';
import comCourse from '../images/news-43.jpg'
import nusicCourse from '../images/gitar.jpg'
import graphyCourse from '../images/graphi.jpg'
import lunCourse from '../images/lun.jpg'
import videoCourse from '../images/pr.jpg'

const CardComponent = ({ imageUrl, category, categoryId }) => (
  <MDBCard>
    <MDBRipple rippleColor='light' rippleTag='div' className='bg-image hover-overlay'>
      <MDBCardImage src={imageUrl} fluid alt='Category Image' />
      <a>
        <div className='mask' style={{ backgroundColor: 'rgba(251, 251, 251, 0.15)' }}></div>
      </a>
    </MDBRipple>
    <MDBCardBody>
      {category && <MDBCardText className='text-muted'>{category}</MDBCardText>}
      <Link to={`/categories/${categoryId}`}>
        <MDBBtn outline className='mx-2' color='info'>Show Now </MDBBtn>
      </Link>
    </MDBCardBody>
  </MDBCard>
);

export default function Categories() {
  const [cardsData, setCardsData] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/category/categories')
      .then(response => response.json())
      .then(data => {
        setCategories(data);

        fetch('http://localhost:8080/api/course/courses')
          .then(response => response.json())
          .then(courseData => {
            const updatedCardsData = data.map(category => ({
              imageUrl: getImageUrl(category.id),
              categoryId: category.id,
              category: category.name
            }));
            setCardsData(updatedCardsData);
          })
          .catch(error => console.error('Error fetching courses:', error));
      })
      .catch(error => console.error('Error fetching categories:', error));
  }, []);

  const getImageUrl = (categoryId) => {
    switch (categoryId) {
      case 1: return comCourse;
      case 2: return drawImage;
      case 3: return nusicCourse;
      case 4: return graphyCourse;
      case 5: return videoCourse;
      case 6: return lunCourse;
      default: return '';
    }
  };

  return (
    <MDBContainer style={{ marginLeft: '10%', marginTop: '3%' }}>
      {cardsData.length > 0 && (
        <>
          {Array.from({ length: Math.ceil(cardsData.length / 3) }).map((_, rowIndex) => (
            <MDBRow key={rowIndex} className='mb-4 justify-content-center'>
              {cardsData.slice(rowIndex * 3, rowIndex * 3 + 3).map((card, index) => (
                <MDBCol key={index} md='4' className='d-flex justify-content-center mb-4'>
                  <CardComponent
                    imageUrl={card.imageUrl}
                    category={card.category}
                    categoryId={card.categoryId}
                  />
                </MDBCol>
              ))}
            </MDBRow>
          ))}
        </>
      )}
    </MDBContainer>
  );
}
