package com.example.demo.Controller;

import com.example.demo.Model.Courses;
import com.example.demo.Model.Lecturer;
import com.example.demo.Model.Users;
import com.example.demo.Service.RepositoryUsers;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/users")
@CrossOrigin
public class UsersController {
    private RepositoryUsers repositoryUsers;

    public UsersController(RepositoryUsers repositoryUsers) {
        this.repositoryUsers = repositoryUsers;
    }

    @GetMapping("/users")
    public ResponseEntity<List<Users>> getUsers() {
        return new ResponseEntity<>(repositoryUsers.findAll(), HttpStatus.OK);
    }

    @GetMapping("/usersById/{id}")
    public ResponseEntity<Users> getUsersById(@PathVariable Long id) {
        Users u = repositoryUsers.findById(id).orElse(null);
        if (u == null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        return new ResponseEntity<>(u, HttpStatus.OK);
    }

    @PostMapping("/addUser")
    public ResponseEntity<Users> addUsers(@RequestBody Users user) {
        Users newUser = repositoryUsers.save(user);
        return new ResponseEntity<>(newUser, HttpStatus.CREATED);
    }

    @PutMapping("/updateUsers/{id}")
    public ResponseEntity<Users> updateUsers(@RequestBody Users users, @PathVariable Long id) {
        Users u = repositoryUsers.findById(id).orElse(null);
        if (u == null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        if (!u.getPassword().equals(id)) {
            return new ResponseEntity<>(users, HttpStatus.CONFLICT);
        }
        u = repositoryUsers.save(users);
        return new ResponseEntity<>(u, HttpStatus.CREATED);
    }

    @DeleteMapping("/deleteUsers/{id}")
    public ResponseEntity deleteUsers(@PathVariable Long id) {
        Users u = repositoryUsers.findById(id).orElse(null);
        if (u == null)
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        repositoryUsers.deleteById(id);
        return new ResponseEntity(HttpStatus.NO_CONTENT);
    }

//@GetMapping("/checkUsername")
//public ResponseEntity<Boolean> checkUserName(@RequestParam String email) {
//    boolean exists = repositoryUsers.existsById(email);
//    return new ResponseEntity<>(exists, HttpStatus.OK);
//}

    /// =============================================================================
    private boolean isUserExists(String userFirstName, String userLastName, String email) {
        List<Users> users = repositoryUsers.findAll();
        for (Users user : users) {
            if (user.getFirstName().equals(userFirstName) && user.getLastName().equals(userLastName) && user.getEmail().equals((email))) {
                return true;
            }
        }
        return false;
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody Users user) {
        if (isUserExists(user.getFirstName(), user.getLastName(), user.getEmail())) {
            Users existingUser = repositoryUsers.findAll().stream()
                    .filter(u -> u.getFirstName().equals(user.getFirstName()) && u.getLastName().equals(user.getLastName()) && u.getEmail().equals(user.getEmail()))
                    .findFirst()
                    .orElse(null);

            if (existingUser != null && existingUser.getPassword().equals(user.getPassword())) {
                return ResponseEntity.ok("Login successful");
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid password");
            }
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Username or email not found");
        }
    }

    @PostMapping("/signUp")
    public ResponseEntity<Users> signUp(@RequestBody Users user) {
        List<Users> users = repositoryUsers.findAll();
        for (Users u : users) {
            if (user.getFirstName().equals(u.getFirstName()) && user.getLastName().equals(u.getLastName())) {
                return new ResponseEntity<>(null, HttpStatus.CONFLICT);
            }
        }
        repositoryUsers.save(user);
        return new ResponseEntity<>(user, HttpStatus.CREATED);
    }

}
