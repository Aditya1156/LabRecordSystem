const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
let students = [];
let experiments = [];
let assignments = [];
let marks = [];
let nextId = 1;

// Helper function to generate timestamp
const now = () => new Date().toISOString();

// Authentication
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && (password === 'admin' || password === 'admin123')) {
    res.json({
      token: 'mock-jwt-token-' + Date.now(),
      username: 'admin',
      role: 'ADMIN'
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.get('/api/auth/validate', (req, res) => {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer mock-jwt-token-')) {
    return res.json({ valid: true });
  }
  res.status(401).json({ error: 'Invalid or missing token' });
});

// Students API
app.get('/api/students', (req, res) => {
  res.json(students);
});

app.post('/api/students', (req, res) => {
  const { usn, name } = req.body;
  
  // Check if USN already exists
  if (students.find(s => s.usn === usn)) {
    return res.status(400).json({ message: 'USN already exists' });
  }
  
  const student = {
    id: nextId++,
    usn,
    name,
    createdAt: now(),
    updatedAt: now()
  };
  
  students.push(student);
  res.json(student);
});

app.put('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { usn, name } = req.body;
  
  const student = students.find(s => s.id === id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  
  // Check if USN already exists for another student
  if (students.find(s => s.usn === usn && s.id !== id)) {
    return res.status(400).json({ message: 'USN already exists' });
  }
  
  student.usn = usn;
  student.name = name;
  student.updatedAt = now();
  
  res.json(student);
});

app.delete('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  const index = students.findIndex(s => s.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }
  
  students.splice(index, 1);
  res.json({ message: 'Student deleted successfully' });
});

// Experiments API
app.get('/api/experiments', (req, res) => {
  res.json(experiments);
});

app.post('/api/experiments', (req, res) => {
  const { name, description } = req.body;
  
  const experiment = {
    id: nextId++,
    name,
    description: description || '',
    createdAt: now(),
    updatedAt: now()
  };
  
  experiments.push(experiment);
  res.json(experiment);
});

app.put('/api/experiments/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, description } = req.body;
  
  const experiment = experiments.find(e => e.id === id);
  if (!experiment) {
    return res.status(404).json({ message: 'Experiment not found' });
  }
  
  experiment.name = name;
  experiment.description = description || experiment.description;
  experiment.updatedAt = now();
  
  res.json(experiment);
});

app.delete('/api/experiments/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  const index = experiments.findIndex(e => e.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Experiment not found' });
  }
  
  experiments.splice(index, 1);
  res.json({ message: 'Experiment deleted successfully' });
});

// Assignments API
app.get('/api/assignments', (req, res) => {
  res.json(assignments);
});

app.post('/api/assignments/generate', (req, res) => {
  if (students.length === 0 || experiments.length === 0) {
    return res.status(400).json({ message: 'Need students and experiments to generate assignments' });
  }
  
  // Clear existing assignments
  assignments = [];
  
  // Simple round-robin assignment
  const studentCount = students.length;
  const experimentCount = experiments.length;
  
  if (studentCount >= experimentCount) {
    // More students than experiments - each experiment gets assigned to one student
    experiments.forEach((experiment, index) => {
      const studentIndex = index % studentCount;
      assignments.push({
        id: nextId++,
        student: students[studentIndex],
        experiment: experiments[index],
        createdAt: now()
      });
    });
  } else {
    // More experiments than students - some students get multiple experiments
    experiments.forEach((experiment, index) => {
      const studentIndex = index % studentCount;
      assignments.push({
        id: nextId++,
        student: students[studentIndex],
        experiment: experiments[index],
        createdAt: now()
      });
    });
  }
  
  res.json(assignments);
});

app.get('/api/assignments/distribution', (req, res) => {
  const distribution = {};
  students.forEach(student => {
    const count = assignments.filter(a => a.student.id === student.id).length;
    distribution[student.id] = count;
  });
  res.json(distribution);
});

// Marks API
app.get('/api/marks', (req, res) => {
  res.json(marks);
});

app.get('/api/marks/student/:studentId', (req, res) => {
  const studentId = parseInt(req.params.studentId);
  const studentMarks = marks.find(m => m.student.id === studentId);
  res.json(studentMarks || null);
});

app.post('/api/marks/student/:studentId', (req, res) => {
  const studentId = parseInt(req.params.studentId);
  const { writeUp, execution, viva } = req.body;
  
  const student = students.find(s => s.id === studentId);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  
  const total = writeUp + execution + viva;
  
  // Check if marks already exist for this student
  const existingIndex = marks.findIndex(m => m.student.id === studentId);
  const marksData = {
    id: existingIndex !== -1 ? marks[existingIndex].id : nextId++,
    student,
    writeUp,
    execution,
    viva,
    total,
    createdAt: existingIndex !== -1 ? marks[existingIndex].createdAt : now(),
    updatedAt: now()
  };
  
  if (existingIndex !== -1) {
    marks[existingIndex] = marksData;
  } else {
    marks.push(marksData);
  }
  
  res.json(marksData);
});

app.get('/api/marks/statistics', (req, res) => {
  if (marks.length === 0) {
    return res.json({ averageTotal: 0, totalMarksCount: 0 });
  }
  
  const averageTotal = marks.reduce((sum, m) => sum + m.total, 0) / marks.length;
  res.json({
    averageTotal: Math.round(averageTotal * 100) / 100,
    totalMarksCount: marks.length
  });
});

// Start server
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`🚀 Mock backend server running on http://localhost:${PORT}`);
  console.log('📊 Available endpoints:');
  console.log('  POST /api/auth/login - Login (admin/admin)');
  console.log('  GET  /api/students - Get all students');
  console.log('  POST /api/students - Create student');
  console.log('  GET  /api/experiments - Get all experiments');
  console.log('  POST /api/experiments - Create experiment');
  console.log('  POST /api/assignments/generate - Generate assignments');
  console.log('  GET  /api/marks - Get all marks');
  console.log('  POST /api/marks/student/:id - Create/update marks');
});
