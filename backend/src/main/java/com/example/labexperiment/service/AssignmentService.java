package com.example.labexperiment.service;

import com.example.labexperiment.entity.Assignment;
import com.example.labexperiment.entity.Student;
import com.example.labexperiment.entity.Experiment;
import com.example.labexperiment.repository.AssignmentRepository;
import com.example.labexperiment.repository.StudentRepository;
import com.example.labexperiment.repository.ExperimentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class AssignmentService {
    
    @Autowired
    private AssignmentRepository assignmentRepository;
    
    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private ExperimentRepository experimentRepository;
    
    public List<Assignment> getAllAssignments() {
        return assignmentRepository.findAll();
    }
    
    public Assignment getAssignmentById(Long id) {
        return assignmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Assignment not found with id: " + id));
    }
    
    public List<Assignment> getAssignmentsByStudent(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));
        return assignmentRepository.findByStudent(student);
    }
    
    public List<Assignment> getAssignmentsByExperiment(Long experimentId) {
        Experiment experiment = experimentRepository.findById(experimentId)
                .orElseThrow(() -> new RuntimeException("Experiment not found with id: " + experimentId));
        return assignmentRepository.findByExperiment(experiment);
    }
    
    @Transactional
    public List<Assignment> generateRandomAssignments() {
        // Clear existing assignments
        assignmentRepository.deleteAll();
        
        List<Student> students = studentRepository.findAll();
        List<Experiment> experiments = experimentRepository.findAll();
        
        if (students.isEmpty()) {
            throw new RuntimeException("No students found. Please add students first.");
        }
        
        if (experiments.isEmpty()) {
            throw new RuntimeException("No experiments found. Please add experiments first.");
        }
        
        List<Assignment> assignments = new ArrayList<>();
        
        // Create a copy of experiments to shuffle
        List<Experiment> shuffledExperiments = new ArrayList<>(experiments);
        Collections.shuffle(shuffledExperiments);
        
        // Assign experiments to students in a round-robin fashion with randomization
        for (int i = 0; i < students.size(); i++) {
            Student student = students.get(i);
            
            // Each student gets at least one experiment
            Experiment assignedExperiment = shuffledExperiments.get(i % shuffledExperiments.size());
            
            Assignment assignment = new Assignment(student, assignedExperiment);
            assignments.add(assignment);
        }
        
        // Additional random assignments if we have more experiments than students
        if (experiments.size() > students.size()) {
            Random random = new Random();
            for (int i = students.size(); i < experiments.size(); i++) {
                Student randomStudent = students.get(random.nextInt(students.size()));
                Experiment remainingExperiment = shuffledExperiments.get(i);
                
                // Check if this student already has this experiment
                boolean alreadyAssigned = assignmentRepository.findByStudentAndExperiment(randomStudent, remainingExperiment).isPresent();
                if (!alreadyAssigned) {
                    Assignment additionalAssignment = new Assignment(randomStudent, remainingExperiment);
                    assignments.add(additionalAssignment);
                }
            }
        }
        
        // Save all assignments
        return assignmentRepository.saveAll(assignments);
    }
    
    @Transactional
    public void deleteAllAssignments() {
        assignmentRepository.deleteAll();
    }
    
    public int getAssignmentCount() {
        return (int) assignmentRepository.count();
    }
    
    public Map<Long, Integer> getAssignmentDistribution() {
        List<Assignment> assignments = getAllAssignments();
        return assignments.stream()
                .collect(Collectors.groupingBy(
                    assignment -> assignment.getExperiment().getId(),
                    Collectors.collectingAndThen(Collectors.counting(), Math::toIntExact)
                ));
    }
}
