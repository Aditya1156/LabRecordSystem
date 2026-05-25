package com.example.lab.service;

import com.example.lab.entity.Experiment;
import com.example.lab.repository.ExperimentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExperimentService {
    
    @Autowired
    private ExperimentRepository experimentRepository;
    
    public Experiment createExperiment(Experiment experiment) {
        return experimentRepository.save(experiment);
    }
    
    public List<Experiment> getAllExperiments() {
        return experimentRepository.findAll();
    }
}
