package com.databaseproject.eventmanager.controller.AdminController;

import com.databaseproject.eventmanager.model.EMS;
import com.databaseproject.eventmanager.Service.AdminService;
import com.databaseproject.eventmanager.repository.EMSRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/admin/ems")
public class AdminEMSConfigController {

    @Autowired
    private AdminService adminService;

    @GetMapping
        public ResponseEntity<EMS> getEMSConfig() {
            EMS config = adminService.getEMS();
            return ResponseEntity.ok(config);
        }

    @PutMapping("/update")
    public ResponseEntity<EMS> updateEMS(@RequestBody EMS ems) {
        EMS updatedEMS = adminService.updateSystemConfig(ems);
        return ResponseEntity.ok(updatedEMS);
    }
}