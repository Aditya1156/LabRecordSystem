package com.example.labexperiment.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import java.time.LocalDateTime;

@Entity
@Table(name = "marks")
public class Marks {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "experiment_id", nullable = false)
    private Experiment experiment;
    
    @Min(value = 0, message = "Write-up marks cannot be negative")
    @Max(value = 30, message = "Write-up marks cannot exceed 30")
    @Column(name = "write_up_marks", nullable = false)
    private Integer writeUpMarks = 0;
    
    @Min(value = 0, message = "Execution marks cannot be negative")
    @Max(value = 50, message = "Execution marks cannot exceed 50")
    @Column(name = "execution_marks", nullable = false)
    private Integer executionMarks = 0;
    
    @Min(value = 0, message = "Viva marks cannot be negative")
    @Max(value = 20, message = "Viva marks cannot exceed 20")
    @Column(name = "viva_marks", nullable = false)
    private Integer vivaMarks = 0;
    
    @Column(name = "total_marks", nullable = false)
    private Integer totalMarks = 0;
    
    @Column(name = "grade")
    private String grade;
    
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Constructors
    public Marks() {
        this.createdAt = LocalDateTime.now();
        calculateTotalAndGrade();
    }
    
    public Marks(Student student, Experiment experiment) {
        this();
        this.student = student;
        this.experiment = experiment;
    }
    
    public Marks(Student student, Experiment experiment, Integer writeUpMarks, Integer executionMarks, Integer vivaMarks) {
        this(student, experiment);
        this.writeUpMarks = writeUpMarks;
        this.executionMarks = executionMarks;
        this.vivaMarks = vivaMarks;
        calculateTotalAndGrade();
    }
    
    // Business logic
    public void calculateTotalAndGrade() {
        this.totalMarks = writeUpMarks + executionMarks + vivaMarks;
        this.grade = calculateGrade(totalMarks);
    }
    
    private String calculateGrade(Integer total) {
        if (total >= 90) return "S";
        if (total >= 80) return "A";
        if (total >= 70) return "B";
        if (total >= 60) return "C";
        if (total >= 50) return "D";
        if (total >= 40) return "E";
        return "F";
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public Student getStudent() {
        return student;
    }
    
    public void setStudent(Student student) {
        this.student = student;
    }
    
    public Experiment getExperiment() {
        return experiment;
    }
    
    public void setExperiment(Experiment experiment) {
        this.experiment = experiment;
    }
    
    public Integer getWriteUpMarks() {
        return writeUpMarks;
    }
    
    public void setWriteUpMarks(Integer writeUpMarks) {
        this.writeUpMarks = writeUpMarks;
        calculateTotalAndGrade();
    }
    
    public Integer getExecutionMarks() {
        return executionMarks;
    }
    
    public void setExecutionMarks(Integer executionMarks) {
        this.executionMarks = executionMarks;
        calculateTotalAndGrade();
    }
    
    public Integer getVivaMarks() {
        return vivaMarks;
    }
    
    public void setVivaMarks(Integer vivaMarks) {
        this.vivaMarks = vivaMarks;
        calculateTotalAndGrade();
    }
    
    public Integer getTotalMarks() {
        return totalMarks;
    }
    
    public void setTotalMarks(Integer totalMarks) {
        this.totalMarks = totalMarks;
    }
    
    public String getGrade() {
        return grade;
    }
    
    public void setGrade(String grade) {
        this.grade = grade;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
        calculateTotalAndGrade();
    }
    
    @Override
    public String toString() {
        return "Marks{" +
                "id=" + id +
                ", student=" + (student != null ? student.getUsn() : "null") +
                ", experiment=" + (experiment != null ? experiment.getName() : "null") +
                ", totalMarks=" + totalMarks +
                ", grade='" + grade + '\'' +
                '}';
    }
}
