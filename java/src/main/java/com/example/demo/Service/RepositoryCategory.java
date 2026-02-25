package com.example.demo.Service;

import com.example.demo.Model.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RepositoryCategory extends JpaRepository<Category, Long> {

}
