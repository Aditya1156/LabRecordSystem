package com.example.labexperiment.repository;

import com.example.labexperiment.entity.Marks;
import com.example.labexperiment.entity.Student;
import com.example.labexperiment.entity.Experiment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MarksRepository extends JpaRepository<Marks, Long> {
    
    List<Marks> findByStudent(Student student);
    
    List<Marks> findByExperiment(Experiment experiment);
    
    Optional<Marks> findByStudentAndExperiment(Student student, Experiment experiment);
    
    @Query("SELECT AVG(m.totalMarks) FROM Marks m")
    Double findAverageTotalMarks();
    
    @Query("SELECT COUNT(m) FROM Marks m")
    Long countTotalMarks();
    
    @Query("SELECT COUNT(m) FROM Marks m WHERE m.student.id = :studentId")
    int countByStudentId(@Param("studentId") Long studentId);
    
    @Query("SELECT m FROM Marks m WHERE m.student.id = :studentId")
    List<Marks> findByStudentId(@Param("studentId") Long studentId);
    
    void deleteByStudent(Student student);
    
    void deleteByExperiment(Experiment experiment);
}
