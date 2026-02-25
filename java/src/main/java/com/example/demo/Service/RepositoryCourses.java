package com.example.demo.Service;

import com.example.demo.Model.Courses;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RepositoryCourses extends JpaRepository<Courses,Long> {

}
