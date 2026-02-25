package com.example.demo.Controller;

import com.example.demo.Model.Category;
import com.example.demo.Service.RepositoryCategory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/category")
@CrossOrigin
public class CategoryController {
    private RepositoryCategory repositoryCategory;

    public CategoryController(RepositoryCategory repositoryCategory) {
        this.repositoryCategory = repositoryCategory;
    }

    @GetMapping("/categories")
    public ResponseEntity<List<Category>> getCategories() {
        return new ResponseEntity<>(repositoryCategory.findAll(), HttpStatus.OK);
    }

    @GetMapping("/categoryById/{id}")
    public ResponseEntity<Category> getCategoryById(@PathVariable Long id) {
        Category cat = repositoryCategory.findById(id).orElse(null);

        if (cat == null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        return new ResponseEntity<>(cat, HttpStatus.OK);
    }

    @PostMapping("/addCategory")
    public ResponseEntity<Category> addCategory(@RequestBody Category cat) {
        Category newCat = repositoryCategory.save(cat);
        return new ResponseEntity<>(newCat, HttpStatus.CREATED);
    }

    @PutMapping("/updateCategory/{id}")
    public ResponseEntity<Category> updateCategory(@RequestBody Category cat, @PathVariable Long id) {
        Category cat2 = repositoryCategory.findById(id).orElse(null);
        if(cat2==null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        if(cat.getId()!=id){
            return new ResponseEntity<>(cat, HttpStatus.CONFLICT);
        }
        cat2=repositoryCategory.save(cat);
        return new ResponseEntity<>(cat2, HttpStatus.CREATED);
    }

    @DeleteMapping("/deleteCategory/{id}")
    public ResponseEntity deleteCategory(@PathVariable Long id){
        Category cat2 = repositoryCategory.findById(id).orElse(null);
        if(cat2==null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        repositoryCategory.deleteById(id);
        return new ResponseEntity(HttpStatus.NO_CONTENT);
    }
}
