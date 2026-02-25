package com.example.demo.Service;

import com.example.demo.Model.Users;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RepositoryUsers extends JpaRepository<Users, Long> {

}
