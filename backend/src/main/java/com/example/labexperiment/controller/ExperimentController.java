package com.example.labexperiment.controller;

import com.example.labexperiment.entity.Experiment;
import com.example.labexperiment.service.ExperimentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/experiments")
@CrossOrigin(origins = "http://localhost:5173")
public class ExperimentController {
    
    @Autowired
    private ExperimentService experimentService;
    
    @GetMapping
    public ResponseEntity<List<Experiment>> getAllExperiments() {
        List<Experiment> experiments = experimentService.getAllExperiments();
        return ResponseEntity.ok(experiments);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Experiment> getExperimentById(@PathVariable Long id) {
        Experiment experiment = experimentService.getExperimentById(id);
        return ResponseEntity.ok(experiment);
    }
    
    @PostMapping
    public ResponseEntity<Experiment> createExperiment(@Valid @RequestBody Experiment experiment) {
        Experiment createdExperiment = experimentService.createExperiment(experiment);
        return ResponseEntity.ok(createdExperiment);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Experiment> updateExperiment(@PathVariable Long id, @Valid @RequestBody Experiment experiment) {
        Experiment updatedExperiment = experimentService.updateExperiment(id, experiment);
        return ResponseEntity.ok(updatedExperiment);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteExperiment(@PathVariable Long id) {
        experimentService.deleteExperiment(id);
        Map<String, String> response = Map.of("message", "Experiment deleted successfully");
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/count")
    public ResponseEntity<Map<String, Integer>> getExperimentCount() {
        int count = experimentService.getExperimentCount();
        Map<String, Integer> response = Map.of("count", count);
        return ResponseEntity.ok(response);
    }
}
