package com.example.demo.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.List;

@Entity
public class Lecturer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String lecturerName;
    private String address;
    private String phone;
    private String profession;
    private int yearsOfSeniority;

    @JsonIgnore
    @OneToMany(mappedBy = "lecturer")
    private List<Courses> coursesList;

    public Lecturer() {

    }

    public Lecturer(String lecturerName, String address, String phone, String profession, int yearsOfSeniority) {
        this.lecturerName = lecturerName;
        this.address = address;
        this.phone = phone;
        this.profession = profession;
        this.yearsOfSeniority = yearsOfSeniority;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getLecturerName() {
        return lecturerName;
    }

    public void setLecturerName(String lecturerName) {
        this.lecturerName = lecturerName;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getProfession() {
        return profession;
    }

    public void setProfession(String profession) {
        this.profession = profession;
    }

    public int getYearsOfSeniority() {
        return yearsOfSeniority;
    }

    public void setYearsOfSeniority(int yearsOfSeniority) {
        this.yearsOfSeniority = yearsOfSeniority;
    }
}