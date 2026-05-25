package com.example.labexperiment.repository;

import com.example.labexperiment.entity.Assignment;
import com.example.labexperiment.entity.Student;
import com.example.labexperiment.entity.Experiment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    
    List<Assignment> findByStudent(Student student);
    
    List<Assignment> findByExperiment(Experiment experiment);
    
    Optional<Assignment> findByStudentAndExperiment(Student student, Experiment experiment);
    
    @Query("SELECT COUNT(a) FROM Assignment a WHERE a.student.id = :studentId")
    int countByStudentId(@Param("studentId") Long studentId);
    
    @Query("SELECT COUNT(a) FROM Assignment a WHERE a.experiment.id = :experimentId")
    int countByExperimentId(@Param("experimentId") Long experimentId);
    
    void deleteByStudent(Student student);
    
    void deleteByExperiment(Experiment experiment);
}
