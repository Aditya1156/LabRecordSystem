# 🧪 **Random Lab Experiment Record System**

A full-stack web application for managing college lab experiments, student assignments, and marks with intelligent random assignment capabilities.

## 🌐 **Live Demo**

**🚀 [Live Application](https://lab-experiment-system.vercel.app)**
- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Spring Boot REST API
- **Database**: PostgreSQL (Neon)

**🔐 Login Credentials**
- Username: `admin`
- Password: `admin123`

---

## 📸 **Screenshots**

### **Login Page**
![Login](https://via.placeholder.com/800x600/1e40af/ffffff?text=Login+Page+-+JWT+Authentication)
*Secure JWT-based authentication system*

### **Dashboard**
![Dashboard](https://via.placeholder.com/800x600/059669/ffffff?text=Dashboard+-+Real-time+Statistics)
*Comprehensive dashboard with live statistics and system overview*

### **Students Management**
![Students](https://via.placeholder.com/800x600/1e3a8a/ffffff?text=Students+Management+-+CRUD+Operations)
*Complete student management with search, add, edit, and delete functionality*

### **Experiments Management**
![Experiments](https://via.placeholder.com/800x600/1e40af/ffffff?text=Experiments+-+Lab+Experiment+CRUD)
*Experiment management with descriptions and metadata*

### **Random Assignment Generation**
![Assignments](https://via.placeholder.com/800x600/0f766e/ffffff?text=Random+Assignment+Generation)
*Intelligent random assignment algorithm with fair distribution*

### **Marks Entry System**
![Marks](https://via.placeholder.com/800x600/0f172a/ffffff?text=Marks+Entry+-+Auto+Calculation)
*Marks entry with automatic total calculation and grade assignment*

---

## ✨ **Features**

### **🎯 Core Functionality**
- **Student Management**: Complete CRUD operations with USN validation
- **Experiment Management**: Create and manage lab experiments with descriptions
- **Random Assignment**: Intelligent algorithm for fair experiment distribution
- **Marks Management**: Multi-component marks with auto-calculation and grading
- **Dashboard Analytics**: Real-time statistics and system insights

### **🔒 Security & Authentication**
- **JWT-based Authentication**: Secure token-based login system
- **Role-based Access**: Admin and user roles with different permissions
- **CORS Protection**: Configured cross-origin resource sharing
- **Input Validation**: Client-side and server-side validation

### **🎨 User Experience**
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Real-time Updates**: Live data synchronization
- **Loading States**: Professional loading indicators
- **Error Handling**: Comprehensive error management with user feedback

---

## 🛠️ **Tech Stack**

### **Frontend**
```
React 18 + TypeScript
├── Vite (Build Tool)
├── Tailwind CSS (Styling)
├── React Router DOM (Navigation)
├── Axios (HTTP Client)
├── Lucide React (Icons)
└── React Query (State Management)
```

### **Backend**
```
Spring Boot 3.2.5
├── Spring Security (Authentication)
├── Spring Data JPA (Database)
├── JWT (Token Management)
├── PostgreSQL (Database)
└── Maven (Build Tool)
```

### **Infrastructure**
```
Cloud Deployment
├── Vercel (Frontend Hosting)
├── Render (Backend Hosting)
├── Neon (PostgreSQL Database)
└── GitHub (Version Control)
```

---

## 🏗️ **Architecture**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React App     │    │  Spring Boot    │    │   PostgreSQL   │
│   (Vercel)      │◄──►│   (Render)      │◄──►│   (Neon)       │
│                 │    │                 │    │                 │
│ • JWT Auth      │    │ • REST APIs     │    │ • Student Data  │
│ • CRUD UI       │    │ • Business Logic│    │ • Experiment    │
│ • Assignment    │    │ • Random Assign │    │ • Assignment    │
│ • Marks Entry   │    │ • JWT Security  │    │ • Marks         │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### **Data Flow**
1. **Frontend** sends requests to **Backend API**
2. **Backend** validates JWT tokens and processes requests
3. **Backend** interacts with **PostgreSQL** database
4. **Database** returns data to **Backend**
5. **Backend** returns JSON response to **Frontend**
6. **Frontend** updates UI with real-time data

---

## 🚀 **Getting Started**

### **Prerequisites**
- **Node.js 18+** for frontend
- **Java 17+** for backend
- **PostgreSQL** for database
- **Git** for version control

### **Local Development**

#### **1. Clone Repository**
```bash
git clone https://github.com/your-username/lab-experiment-system.git
cd lab-experiment-system
```

#### **2. Database Setup**
```bash
# Create PostgreSQL database
createdb lab_experiment_db

# Run schema (auto-created by JPA)
# Tables will be created automatically
```

#### **3. Backend Setup**
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

#### **4. Frontend Setup**
```bash
cd frontend
npm install
npm run dev
```

#### **5. Access Application**
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:8080
- **Login**: admin / admin123

---

## 📊 **API Endpoints**

### **Authentication**
```
POST /api/auth/login      - User login
POST /api/auth/register   - User registration
GET  /api/auth/validate   - Token validation
```

### **Students**
```
GET    /api/students      - Get all students
POST   /api/students      - Create student
PUT    /api/students/{id}  - Update student
DELETE /api/students/{id}  - Delete student
```

### **Experiments**
```
GET    /api/experiments      - Get all experiments
POST   /api/experiments      - Create experiment
PUT    /api/experiments/{id}  - Update experiment
DELETE /api/experiments/{id}  - Delete experiment
```

### **Assignments**
```
GET  /api/assignments           - Get all assignments
POST /api/assignments/generate  - Generate random assignments
GET  /api/assignments/student/{id}  - Get student assignments
```

### **Marks**
```
GET  /api/marks              - Get all marks
POST /api/marks/student/{id}  - Create/update marks
GET  /api/marks/statistics   - Get statistics
```

---

## 🎲 **Random Assignment Algorithm**

The system implements an intelligent random assignment algorithm:

### **Algorithm Logic**
```java
1. Shuffle experiments randomly
2. Distribute to students in round-robin
3. Ensure fair distribution
4. Avoid duplicate assignments
5. Handle edge cases (more students than experiments)
```

### **Features**
- **Fair Distribution**: Each student gets at least one experiment
- **Randomization**: Prevents predictable patterns
- **Duplicate Prevention**: No duplicate assignments per student
- **Scalability**: Handles varying student/experiment ratios

---

## 🔧 **Configuration**

### **Environment Variables**
```bash
# Backend (Render)
DB_URL=postgresql://user:pass@host:5432/db
DB_USERNAME=your_username
DB_PASSWORD=your_password
JWT_SECRET=your-64-character-secret
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app

# Frontend (Vercel)
VITE_API_URL=https://your-backend.onrender.com/api
```

### **Database Schema**
```sql
users          - Authentication and user management
students       - Student information and records
experiments    - Lab experiment definitions
assignments    - Student-experiment relationships
marks          - Student marks and grades
```

---

## 🧪 **Testing**

### **Backend Tests**
```bash
cd backend
mvn test
```

### **Frontend Tests**
```bash
cd frontend
npm test
```

### **Integration Testing**
```bash
# Test authentication
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Test API endpoints with JWT token
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  http://localhost:8080/api/students
```

---

## 🚀 **Deployment**

### **Production Deployment**
1. **Database**: Set up Neon PostgreSQL
2. **Backend**: Deploy to Render with environment variables
3. **Frontend**: Deploy to Vercel with API URL
4. **CORS**: Configure allowed origins
5. **Testing**: Verify all functionality

### **CI/CD Pipeline**
- **Automatic Deployment**: Git push triggers deployments
- **Health Checks**: Backend health monitoring
- **Environment Variables**: Secure configuration management
- **Rollback**: One-click rollback to previous versions

---

## 📈 **Performance & Monitoring**

### **Backend Monitoring**
- **Health Checks**: `/api/actuator/health`
- **Application Metrics**: Response times and error rates
- **Database Performance**: Query optimization and connection pooling

### **Frontend Performance**
- **Bundle Optimization**: Vite build optimization
- **Lazy Loading**: Component-level code splitting
- **Caching**: API response caching with React Query

---

## 🔒 **Security**

### **Authentication Security**
- **JWT Tokens**: Secure token-based authentication
- **Token Expiration**: 24-hour token validity
- **Password Hashing**: BCrypt encryption for user passwords

### **API Security**
- **CORS Configuration**: Restricted cross-origin requests
- **Input Validation**: Comprehensive input sanitization
- **Error Handling**: Secure error responses without sensitive information

---

## 🤝 **Contributing**

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

---

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 **Author**

**Your Name** - Full Stack Developer

- **GitHub**: [@your-username](https://github.com/your-username)
- **LinkedIn**: [Your LinkedIn](https://linkedin.com/in/your-profile)
- **Portfolio**: [Your Portfolio](https://your-portfolio.com)

---

## 📞 **Support & Contact**

For questions, issues, or contributions:

- 📧 **Email**: your.email@example.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/your-username/lab-experiment-system/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/your-username/lab-experiment-system/discussions)

---

## 🎯 **Project Highlights**

- **🏆 Production-Ready**: Deployed and accessible worldwide
- **🔒 Enterprise Security**: JWT authentication and CORS protection
- **📊 Real-time Analytics**: Live dashboard with statistics
- **🎲 Smart Algorithms**: Intelligent random assignment system
- **📱 Responsive Design**: Works on all devices and screen sizes
- **🚀 Modern Tech Stack**: React 18, Spring Boot 3, PostgreSQL
- **🔧 DevOps Ready**: CI/CD pipeline and monitoring

---

**⭐ Star this project if you find it helpful!**

**🚀 Try the live demo: [lab-experiment-system.vercel.app](https://lab-experiment-system.vercel.app)**
