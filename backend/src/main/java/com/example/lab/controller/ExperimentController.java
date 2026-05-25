package com.example.lab.controller;

import com.example.lab.entity.Experiment;
import com.example.lab.service.ExperimentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/experiments")
@CrossOrigin(origins = "http://localhost:5173")
public class ExperimentController {
    
    @Autowired
    private ExperimentService experimentService;
    
    @PostMapping
    public Experiment createExperiment(@RequestBody Experiment experiment) {
        return experimentService.createExperiment(experiment);
    }
    
    @GetMapping
    public List<Experiment> getAllExperiments() {
        return experimentService.getAllExperiments();
    }
}
