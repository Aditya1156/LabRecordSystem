# Random Lab Experiment Record System

A complete full-stack web application for managing college lab experiments, student assignments, and marks with random assignment capabilities.

## 🚀 Features

- **Student Management**: Add, edit, delete students with USN and name
- **Experiment Management**: Create and manage lab experiments
- **Random Assignment**: Fair random distribution of experiments to students
- **Marks Management**: Record write-up, execution, and viva marks with automatic total calculation
- **Dashboard**: Overview with statistics and system status
- **Authentication**: JWT-based secure login system
- **Responsive Design**: Modern UI with Tailwind CSS

## 🛠️ Tech Stack

### Backend
- **Spring Boot 3.2.5** (Java 17)
- **Spring Security** with JWT authentication
- **Spring Data JPA** for database operations
- **PostgreSQL** database
- **Maven** for dependency management

### Frontend
- **React 18** with TypeScript
- **Vite** as build tool
- **Tailwind CSS** for styling
- **React Router DOM** for navigation
- **Axios** for API calls
- **Lucide React** for icons
- **React Query** for data fetching and caching
- **React Hook Form** with Zod validation
- **React Hot Toast** for notifications
- **Production-ready UI components**

## 📋 Prerequisites

- **Java 17** or higher
- **Node.js 18** or higher
- **PostgreSQL** database
- **Maven** 3.6 or higher

## 🗂️ Project Structure

```
lab-experiment-system/
├── backend/                    # Spring Boot backend
│   ├── src/
│   │   └── main/
│   │       ├── java/com/lab/experiment/
│   │       │   ├── controller/     # REST API controllers
│   │       │   ├── service/        # Business logic
│   │       │   ├── repository/     # Data access layer
│   │       │   ├── entity/         # JPA entities
│   │       │   ├── dto/            # Data transfer objects
│   │       │   ├── security/       # JWT security configuration
│   │       │   └── config/         # Application configuration
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   ├── pages/              # Page components
│   │   ├── services/           # API services
│   │   ├── types/              # TypeScript type definitions
│   │   ├── utils/              # Utility functions
│   │   ├── App.tsx             # Main app component
│   │   └── main.tsx            # Entry point
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── database/
│   └── schema.sql               # Database schema
└── docs/                       # Documentation
```

## 🚀 Setup Instructions

### 1. Database Setup

1. Install PostgreSQL on your system
2. Create a new database:
   ```sql
   CREATE DATABASE lab_experiment_db;
   ```
3. Run the schema file:
   ```bash
   psql -d lab_experiment_db -f database/schema.sql
   ```

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Update database credentials in `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/lab_experiment_db
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

3. Build and run the application:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will start on `http://localhost:5173`

## 🔐 Default Login Credentials

- **Username**: `admin`
- **Password**: `admin`

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - Login and get JWT token

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Create new student
- `PUT /api/students/{id}` - Update student
- `DELETE /api/students/{id}` - Delete student

### Experiments
- `GET /api/experiments` - Get all experiments
- `POST /api/experiments` - Create new experiment
- `PUT /api/experiments/{id}` - Update experiment
- `DELETE /api/experiments/{id}` - Delete experiment

### Assignments
- `GET /api/assignments` - Get all assignments
- `POST /api/assignments/generate` - Generate random assignments
- `GET /api/assignments/distribution` - Get assignment distribution

### Marks
- `GET /api/marks` - Get all marks
- `POST /api/marks/student/{studentId}` - Create/update marks
- `GET /api/marks/statistics` - Get marks statistics

## 🎯 Random Assignment Algorithm

The system implements fair random assignment with the following logic:

1. **More students than experiments**: Experiments are distributed evenly among students
2. **More experiments than students**: Some students get multiple experiments
3. **Fair distribution**: Uses shuffling to ensure randomness
4. **Duplicate prevention**: Checks for existing assignments before creating new ones

## 📱 Features Overview

### Dashboard
- Real-time statistics (students, experiments, assignments, average marks)
- Quick action buttons
- System status indicators

### Students Management
- Add, edit, delete students
- Search functionality
- USN uniqueness validation

### Experiments Management
- Create and manage lab experiments
- Edit experiment names
- Delete unused experiments

### Assignments
- Generate random assignments with one click
- View student-experiment mappings
- Assignment distribution statistics
- Clear visual indicators

### Marks Management
- Editable marks table
- Real-time total calculation
- Grade system (A: 80-100, B: 60-79, C: 40-59, D: 0-39)
- Color-coded performance indicators

## 🔧 Configuration

### Backend Configuration
Key configuration files:
- `application.properties` - Database and JWT settings
- `SecurityConfig.java` - Security configuration
- `JwtUtil.java` - JWT token management

### Frontend Configuration
Key configuration files:
- `vite.config.ts` - Build and development settings
- `tailwind.config.js` - Tailwind CSS configuration
- `api.ts` - API service configuration

## 🌐 Live Demo

**🚀 Deployed Application:**
- **Frontend**: [https://lab-experiment-frontend.vercel.app](https://lab-experiment-frontend.vercel.app)
- **Backend**: [https://lab-experiment-backend.onrender.com](https://lab-experiment-backend.onrender.com)

**🔐 Login Credentials:**
- Username: `admin`
- Password: `admin123`

## 🚀 Production Deployment

This application is deployed using modern cloud services:

### 🗄️ Database
- **Neon PostgreSQL** - Cloud database with auto-scaling
- Connection: Managed via environment variables
- Automatic backups and monitoring

### 🔧 Backend Deployment
- **Render** - Spring Boot deployment platform
- **Docker containerization** for consistent deployment
- **Auto-deployment** on Git push
- **Health checks** and monitoring
- **Environment variables** for configuration

### 🎨 Frontend Deployment
- **Vercel** - React application hosting
- **Automatic builds** from GitHub
- **CDN distribution** for fast loading
- **Environment-specific** API configuration

### 📋 Deployment Steps

For detailed deployment instructions, see: [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

#### Quick Deploy Summary:
1. **Database**: Set up Neon/Supabase PostgreSQL
2. **Backend**: Deploy to Render with Docker
3. **Frontend**: Deploy to Vercel with environment variables
4. **CORS**: Configure allowed origins
5. **Test**: Verify all functionality works

#### Environment Variables:
```bash
# Backend (Render)
DATABASE_URL=postgresql://...
JWT_SECRET=your-64-character-secret
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app

# Frontend (Vercel)
VITE_API_BASE_URL=https://your-backend.onrender.com/api
```

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check PostgreSQL is running
   - Verify database credentials in application.properties
   - Ensure database exists

2. **CORS Issues**
   - Frontend URL is configured in backend CORS settings
   - Check `SecurityConfig.java` for allowed origins

3. **JWT Token Issues**
   - Check JWT secret and expiration settings
   - Verify token is being sent in Authorization header

4. **Build Errors**
   - Ensure Java 17+ is installed
   - Check Maven dependencies
   - Verify Node.js version for frontend

## 📝 Development Notes

### Backend
- Follows layered architecture (Controller → Service → Repository)
- Uses Spring Data JPA for database operations
- Implements JWT-based stateless authentication
- Includes comprehensive error handling

### Frontend
- Component-based React architecture
- TypeScript for type safety
- Tailwind CSS for responsive design
- Axios for API communication with interceptors

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For any issues or questions, please refer to the troubleshooting section or create an issue in the repository.
