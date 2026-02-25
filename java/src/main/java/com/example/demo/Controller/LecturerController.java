package com.example.demo.Controller;

import com.example.demo.Model.Courses;
import com.example.demo.Model.Lecturer;
import com.example.demo.Service.RepositoryLecturer;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/Lecturer")
@CrossOrigin
public class LecturerController {
    private RepositoryLecturer repositoryLecturer;

    public LecturerController(RepositoryLecturer repositoryLecturer) {
        this.repositoryLecturer = repositoryLecturer;
    }
    @GetMapping("/lecturers")
    public ResponseEntity<List<Lecturer>> getLecturers() {
        return new ResponseEntity<>(repositoryLecturer.findAll(), HttpStatus.OK);
    }
    @GetMapping("/lecturerById{id}")
    public ResponseEntity<Lecturer> getLecturerById(@PathVariable Long id){
        Lecturer l= repositoryLecturer.findById(id).orElse(null);
        if(l==null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        return new ResponseEntity<>(l, HttpStatus.OK);
    }
    @PostMapping("/addLecturer")
    public ResponseEntity<Lecturer> addLecturer(@RequestBody Lecturer lecturer) {
        Lecturer newLecturer = repositoryLecturer.save(lecturer);
        return new ResponseEntity<>(newLecturer, HttpStatus.CREATED);
    }

    @PutMapping("/updateLecturer/{id}")
    public ResponseEntity<Lecturer> updateLecturer(@RequestBody Lecturer lecturer, @PathVariable Long id) {
        Lecturer l = repositoryLecturer.findById(id).orElse(null);
        if(l==null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        if(lecturer.getId()!=id){
            return new ResponseEntity<>(lecturer, HttpStatus.CONFLICT);
        }
        l=repositoryLecturer.save(lecturer);
        return new ResponseEntity<>(l, HttpStatus.CREATED);
    }

    @DeleteMapping("/deleteLecturer/{id}")
    public ResponseEntity deleteLecturer(@PathVariable Long id){
        Lecturer l = repositoryLecturer.findById(id).orElse(null);
        if(l==null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        repositoryLecturer.deleteById(id);
        return new ResponseEntity(HttpStatus.NO_CONTENT);
    }
}
