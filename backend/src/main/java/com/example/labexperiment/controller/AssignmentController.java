package com.example.labexperiment.controller;

import com.example.labexperiment.entity.Assignment;
import com.example.labexperiment.service.AssignmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/assignments")
@CrossOrigin(origins = "http://localhost:5173")
public class AssignmentController {
    
    @Autowired
    private AssignmentService assignmentService;
    
    @GetMapping
    public ResponseEntity<List<Assignment>> getAllAssignments() {
        List<Assignment> assignments = assignmentService.getAllAssignments();
        return ResponseEntity.ok(assignments);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Assignment> getAssignmentById(@PathVariable Long id) {
        Assignment assignment = assignmentService.getAssignmentById(id);
        return ResponseEntity.ok(assignment);
    }
    
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Assignment>> getAssignmentsByStudent(@PathVariable Long studentId) {
        List<Assignment> assignments = assignmentService.getAssignmentsByStudent(studentId);
        return ResponseEntity.ok(assignments);
    }
    
    @GetMapping("/experiment/{experimentId}")
    public ResponseEntity<List<Assignment>> getAssignmentsByExperiment(@PathVariable Long experimentId) {
        List<Assignment> assignments = assignmentService.getAssignmentsByExperiment(experimentId);
        return ResponseEntity.ok(assignments);
    }
    
    @PostMapping("/generate")
    public ResponseEntity<Map<String, Object>> generateAssignments() {
        List<Assignment> assignments = assignmentService.generateRandomAssignments();
        Map<String, Object> response = Map.of(
            "message", "Assignments generated successfully",
            "count", assignments.size(),
            "assignments", assignments
        );
        return ResponseEntity.ok(response);
    }
    
    @DeleteMapping
    public ResponseEntity<Map<String, String>> deleteAllAssignments() {
        assignmentService.deleteAllAssignments();
        Map<String, String> response = Map.of("message", "All assignments deleted successfully");
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/count")
    public ResponseEntity<Map<String, Integer>> getAssignmentCount() {
        int count = assignmentService.getAssignmentCount();
        Map<String, Integer> response = Map.of("count", count);
        return ResponseEntity.ok(response);
    }
}
