package com.databaseproject.eventmanager.controller.AdminController;

import com.databaseproject.eventmanager.model.Admin;
import com.databaseproject.eventmanager.Service.AdminServiceImpl;
import com.databaseproject.eventmanager.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

@CrossOrigin(origins = "http://localhost:3000") // Allow only requests from React app
@RestController
@RequestMapping("/admin")
public class AdminLoginController {

    @Autowired
    private AdminServiceImpl adminService;

    @Autowired
    private AdminRepository adminRepository;

    @PostMapping("/login")
    public Admin login(@RequestBody Admin loginRequest) {
        return adminService.login(loginRequest.getUsername(), loginRequest.getPassword());
    }

    @PostMapping("/admins/register")
    public ResponseEntity<Admin> registerAdmin(@RequestBody Admin admin) {
        Admin savedAdmin = adminService.register(admin);
        return new ResponseEntity<>(savedAdmin, HttpStatus.CREATED);
    }
}
