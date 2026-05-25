package com.example.labexperiment.controller;

import com.example.labexperiment.entity.Marks;
import com.example.labexperiment.service.MarksService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/marks")
@CrossOrigin(origins = "http://localhost:5173")
public class MarksController {
    
    @Autowired
    private MarksService marksService;
    
    @GetMapping
    public ResponseEntity<List<Marks>> getAllMarks() {
        List<Marks> marks = marksService.getAllMarks();
        return ResponseEntity.ok(marks);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Marks> getMarksById(@PathVariable Long id) {
        Marks marks = marksService.getMarksById(id);
        return ResponseEntity.ok(marks);
    }
    
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Marks>> getMarksByStudent(@PathVariable Long studentId) {
        List<Marks> marks = marksService.getMarksByStudent(studentId);
        return ResponseEntity.ok(marks);
    }
    
    @PostMapping("/student/{studentId}/experiment/{experimentId}")
    public ResponseEntity<Marks> createOrUpdateMarks(
            @PathVariable Long studentId,
            @PathVariable Long experimentId,
            @Valid @RequestBody Marks marks) {
        Marks savedMarks = marksService.createOrUpdateMarks(studentId, experimentId, marks);
        return ResponseEntity.ok(savedMarks);
    }
    
    @PostMapping("/student/{studentId}")
    public ResponseEntity<Marks> createOrUpdateMarksForStudent(
            @PathVariable Long studentId,
            @Valid @RequestBody Marks marks) {
        Marks savedMarks = marksService.createOrUpdateMarksForStudent(studentId, marks);
        return ResponseEntity.ok(savedMarks);
    }
    
    @DeleteMapping("/student/{studentId}")
    public ResponseEntity<Map<String, String>> deleteMarksByStudent(@PathVariable Long studentId) {
        marksService.deleteMarksByStudent(studentId);
        Map<String, String> response = Map.of("message", "Marks deleted successfully for student");
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> getMarksStatistics() {
        Map<String, Object> statistics = marksService.getMarksStatistics();
        return ResponseEntity.ok(statistics);
    }
    
    @GetMapping("/count")
    public ResponseEntity<Map<String, Integer>> getMarksCount() {
        int count = marksService.getMarksCount();
        Map<String, Integer> response = Map.of("count", count);
        return ResponseEntity.ok(response);
    }
}
