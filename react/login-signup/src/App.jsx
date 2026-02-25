import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import './App.css';
import Login from './Components/Login';
import SignUp from './Components/SignUp';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './index.css';
import './Login.css';
import Course from './Services/Course';
import Nuv from './Components/Nuv'
import { Lecturers } from "./Services/Lectures";
import CoursesByCategory from "./Components/CoursesByCategory";
import Categories from "./Components/Categories";
import CourseDetail from "./Components/CourseDetail";
import ShowCourseDetails from "./Components/ShowCourseDetails";
import CourseCard from "./Components/CourseCard";

function Home() {
  return (
    <div className='home-container'>
      <div className='text-container'>
        <div className='title-and-button' style={{marginLeft: '35%', marginTop: '-25%'}}>
          <h1 >Welcome to our courses!</h1>
          <Link to='/login'>
            <button className='btn-home'>click here to start!</button>
          </Link>
        </div>
      </div>
      <div className='image-container'>
        <img
          src='./3333333333.jpg'
          alt='Promotional'
          className='promo-image'
        />
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className='app-container'>
        <Nuv/>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/' element={<Home />} />
          <Route path='/course' element={<Course />} />
          <Route path='/lectures' element={<Lecturers/>}/>
          <Route path="/category" element={<Categories />} />
          <Route path="/categories/:categoryId" element={<CoursesByCategory />} />
          <Route path='/courses/:courseId' element={<ShowCourseDetails />} />
          {/* <Route path="/courses/:courseId" element={<CourseCard/>}/> */}
         </Routes>
      </div>
    </Router>
  );
}

export default App;