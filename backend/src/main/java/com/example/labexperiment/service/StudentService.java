package com.example.labexperiment.service;

import com.example.labexperiment.entity.Student;
import com.example.labexperiment.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {
    
    @Autowired
    private StudentRepository studentRepository;
    
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }
    
    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
    }
    
    public Student createStudent(Student student) {
        if (studentRepository.existsByUsn(student.getUsn())) {
            throw new RuntimeException("Student with USN " + student.getUsn() + " already exists");
        }
        return studentRepository.save(student);
    }
    
    public Student updateStudent(Long id, Student student) {
        Student existingStudent = getStudentById(id);
        
        // Check if USN is being changed and if it already exists
        if (!existingStudent.getUsn().equals(student.getUsn()) && 
            studentRepository.existsByUsn(student.getUsn())) {
            throw new RuntimeException("Student with USN " + student.getUsn() + " already exists");
        }
        
        existingStudent.setUsn(student.getUsn());
        existingStudent.setName(student.getName());
        
        return studentRepository.save(existingStudent);
    }
    
    public void deleteStudent(Long id) {
        Student student = getStudentById(id);
        studentRepository.delete(student);
    }
    
    public int getStudentCount() {
        return (int) studentRepository.count();
    }
    
    public Optional<Student> findByUsn(String usn) {
        return studentRepository.findByUsn(usn);
    }
}
