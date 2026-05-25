-- Random Lab Experiment Record System Database Schema
-- PostgreSQL Database

-- Drop existing tables if they exist (for fresh setup)
DROP TABLE IF EXISTS marks;
DROP TABLE IF EXISTS assignments;
DROP TABLE IF EXISTS experiments;
DROP TABLE IF EXISTS students;

-- Create Students table
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    usn VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Experiments table
CREATE TABLE experiments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Assignments table
CREATE TABLE assignments (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    experiment_id INTEGER NOT NULL REFERENCES experiments(id) ON DELETE CASCADE,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, experiment_id) -- Prevent duplicate assignments
);

-- Create Marks table
CREATE TABLE marks (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    writeup INTEGER DEFAULT 0 CHECK (writeup >= 0 AND writeup <= 100),
    execution INTEGER DEFAULT 0 CHECK (execution >= 0 AND execution <= 100),
    viva INTEGER DEFAULT 0 CHECK (viva >= 0 AND viva <= 100),
    total INTEGER GENERATED ALWAYS AS (writeup + execution + viva) STORED,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id) -- One marks record per student
);

-- Insert sample data for testing
INSERT INTO students (usn, name) VALUES 
('CS001', 'Alice Johnson'),
('CS002', 'Bob Smith'),
('CS003', 'Charlie Brown'),
('CS004', 'Diana Prince'),
('CS005', 'Edward Norton');

INSERT INTO experiments (name) VALUES 
('Data Structures Implementation'),
('Algorithm Analysis'),
('Database Design'),
('Web Development'),
('Machine Learning Basics');

-- Create indexes for better performance
CREATE INDEX idx_students_usn ON students(usn);
CREATE INDEX idx_assignments_student ON assignments(student_id);
CREATE INDEX idx_assignments_experiment ON assignments(experiment_id);
CREATE INDEX idx_marks_student ON marks(student_id);

-- Create or replace updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_students_updated_at BEFORE UPDATE ON students
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_experiments_updated_at BEFORE UPDATE ON experiments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_marks_updated_at BEFORE UPDATE ON marks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
