package com.example.demo.Controller;

import com.example.demo.Model.Category;
import com.example.demo.Model.Courses;
import com.example.demo.Service.RepositoryCourses;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/course")
@CrossOrigin
public class CoursesController {
    private final RepositoryCourses repositoryCourses;
    private RepositoryCourses courseRepository;

    public CoursesController(RepositoryCourses courseRepository, RepositoryCourses repositoryCourses) {
        this.courseRepository = courseRepository;
        this.repositoryCourses = repositoryCourses;
    }
    @GetMapping("/courses")
    public ResponseEntity<List<Courses>> getCourses() {
        return new ResponseEntity<>(courseRepository.findAll(), HttpStatus.OK);
    }
    @GetMapping("/coursesById/{id}")
    public ResponseEntity<Courses> getCoursesByID(@PathVariable Long id){
        Courses course = courseRepository.findById(id).orElse(null);
        if(course == null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        return new ResponseEntity<>(course, HttpStatus.OK);
    }

    @PostMapping("/addCourses")
    public ResponseEntity<Courses> addCourses(@RequestBody Courses course) {
        Courses newCourse = repositoryCourses.save(course);
        return new ResponseEntity<>(newCourse, HttpStatus.CREATED);
    }

    @PutMapping("/updateCourses/{id}")
    public ResponseEntity<Courses> updateCourses(@RequestBody Courses course, @PathVariable Long id) {
        Courses c = repositoryCourses.findById(id).orElse(null);
        if(c==null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        if(course.getId()!=id){
            return new ResponseEntity<>(course, HttpStatus.CONFLICT);
        }
        c=repositoryCourses.save(course);
        return new ResponseEntity<>(c, HttpStatus.CREATED);
    }

    @DeleteMapping("/deleteCourse/{id}")
    public ResponseEntity deleteCourse(@PathVariable Long id){
        Courses c = repositoryCourses.findById(id).orElse(null);
        if(c==null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        repositoryCourses.deleteById(id);
        return new ResponseEntity(HttpStatus.NO_CONTENT);
    }
}
