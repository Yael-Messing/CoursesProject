package com.example.demo.Service;

import com.example.demo.Model.Courses;
import com.example.demo.Model.Lecturer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RepositoryLecturer extends JpaRepository<Lecturer,Long> {

}
