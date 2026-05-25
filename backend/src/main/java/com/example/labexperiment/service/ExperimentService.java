package com.example.labexperiment.service;

import com.example.labexperiment.entity.Experiment;
import com.example.labexperiment.repository.ExperimentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExperimentService {
    
    @Autowired
    private ExperimentRepository experimentRepository;
    
    public List<Experiment> getAllExperiments() {
        return experimentRepository.findAll();
    }
    
    public Experiment getExperimentById(Long id) {
        return experimentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Experiment not found with id: " + id));
    }
    
    public Experiment createExperiment(Experiment experiment) {
        return experimentRepository.save(experiment);
    }
    
    public Experiment updateExperiment(Long id, Experiment experiment) {
        Experiment existingExperiment = getExperimentById(id);
        
        existingExperiment.setName(experiment.getName());
        existingExperiment.setDescription(experiment.getDescription());
        
        return experimentRepository.save(existingExperiment);
    }
    
    public void deleteExperiment(Long id) {
        Experiment experiment = getExperimentById(id);
        experimentRepository.delete(experiment);
    }
    
    public int getExperimentCount() {
        return (int) experimentRepository.count();
    }
}
