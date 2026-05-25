package com.example.labexperiment.service;

import com.example.labexperiment.entity.Marks;
import com.example.labexperiment.entity.Student;
import com.example.labexperiment.entity.Experiment;
import com.example.labexperiment.repository.MarksRepository;
import com.example.labexperiment.repository.StudentRepository;
import com.example.labexperiment.repository.ExperimentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class MarksService {
    
    @Autowired
    private MarksRepository marksRepository;
    
    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private ExperimentRepository experimentRepository;
    
    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }
    
    public Marks getMarksById(Long id) {
        return marksRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Marks not found with id: " + id));
    }
    
    public List<Marks> getMarksByStudent(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));
        return marksRepository.findByStudent(student);
    }
    
    @Transactional
    public Marks createOrUpdateMarks(Long studentId, Long experimentId, Marks marks) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));
        
        Experiment experiment = experimentRepository.findById(experimentId)
                .orElseThrow(() -> new RuntimeException("Experiment not found with id: " + experimentId));
        
        Optional<Marks> existingMarks = marksRepository.findByStudentAndExperiment(student, experiment);
        
        Marks marksToSave;
        if (existingMarks.isPresent()) {
            marksToSave = existingMarks.get();
            marksToSave.setWriteUpMarks(marks.getWriteUpMarks());
            marksToSave.setExecutionMarks(marks.getExecutionMarks());
            marksToSave.setVivaMarks(marks.getVivaMarks());
        } else {
            marksToSave = new Marks(student, experiment, marks.getWriteUpMarks(), marks.getExecutionMarks(), marks.getVivaMarks());
        }
        
        return marksRepository.save(marksToSave);
    }
    
    @Transactional
    public Marks createOrUpdateMarksForStudent(Long studentId, Marks marks) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));
        
        // If experiment is provided in the marks, use it, otherwise find the first assignment
        Experiment experiment = marks.getExperiment();
        if (experiment == null) {
            throw new RuntimeException("Experiment must be specified");
        }
        
        return createOrUpdateMarks(studentId, experiment.getId(), marks);
    }
    
    @Transactional
    public void deleteMarksByStudent(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));
        marksRepository.deleteByStudent(student);
    }
    
    public Map<String, Object> getMarksStatistics() {
        Map<String, Object> statistics = new HashMap<>();
        
        Double averageTotal = marksRepository.findAverageTotalMarks();
        Long totalMarksCount = marksRepository.countTotalMarks();
        
        statistics.put("averageTotal", averageTotal != null ? averageTotal : 0.0);
        statistics.put("totalMarksCount", totalMarksCount != null ? totalMarksCount.intValue() : 0);
        
        return statistics;
    }
    
    public int getMarksCount() {
        return (int) marksRepository.count();
    }
}
