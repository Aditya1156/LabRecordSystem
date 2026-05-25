# Setup Guide - Random Lab Experiment Record System

## 📋 System Requirements

### Software Requirements
- **Java 17** or higher
- **Maven 3.6** or higher  
- **Node.js 18** or higher
- **PostgreSQL 12** or higher

### Hardware Requirements
- **RAM**: Minimum 4GB, Recommended 8GB
- **Storage**: Minimum 2GB free space
- **Processor**: Modern CPU with multi-core support

## 🚀 Step-by-Step Setup

### Phase 1: Database Setup

#### 1.1 Install PostgreSQL
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# Windows
# Download and install from https://www.postgresql.org/download/windows/

# macOS
brew install postgresql
brew services start postgresql
```

#### 1.2 Create Database
```bash
# Switch to postgres user
sudo -u postgres psql

# Create database
CREATE DATABASE lab_experiment_db;

# Create user (optional)
CREATE USER lab_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE lab_experiment_db TO lab_user;

# Exit psql
\q
```

#### 1.3 Run Schema
```bash
# Navigate to project directory
cd "c:/Users/Kirthana/New folder (2)"

# Run schema file
psql -d lab_experiment_db -f database/schema.sql
```

### Phase 2: Backend Setup

#### 2.1 Navigate to Backend Directory
```bash
cd backend
```

#### 2.2 Configure Database Connection
Edit `src/main/resources/application.properties`:

```properties
# Update these values based on your PostgreSQL setup
spring.datasource.url=jdbc:postgresql://localhost:5432/lab_experiment_db
spring.datasource.username=postgres
spring.datasource.password=your_postgres_password
spring.datasource.driver-class-name=org.postgresql.Driver

# JWT Configuration (optional - change for production)
jwt.secret=mySecretKey
jwt.expiration=86400000

# CORS Configuration (ensure frontend URL is correct)
spring.web.cors.allowed-origins=http://localhost:5173
```

#### 2.3 Build and Run Backend
```bash
# Clean and build
mvn clean install

# Run the application
mvn spring-boot:run
```

**Expected Output:**
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::                (v3.2.5)

...
Started ExperimentRecordSystemApplication in X.XXX seconds
```

Backend will be available at: `http://localhost:8080`

### Phase 3: Frontend Setup

#### 3.1 Navigate to Frontend Directory
```bash
cd frontend
```

#### 3.2 Install Dependencies
```bash
# Install npm packages
npm install
```

**Expected Output:**
```
added 1 package, and audited 1 package in Xs

found 0 vulnerabilities
```

#### 3.3 Start Development Server
```bash
# Start Vite dev server
npm run dev
```

**Expected Output:**
```
  VITE v5.2.0  ready in 323 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

Frontend will be available at: `http://localhost:5173`

## 🔧 Verification Steps

### Step 1: Verify Backend
Open your browser and navigate to `http://localhost:8080/api/auth/login`

You should see a JSON response or login page indicating the backend is running.

### Step 2: Verify Frontend
Open your browser and navigate to `http://localhost:5173`

You should see the login page with the Lab Experiment System branding.

### Step 3: Test Login
- **Username**: `admin`
- **Password**: `admin`

You should be successfully logged in and redirected to the dashboard.

## 🧪 Testing the System

### 1. Add Students
1. Navigate to Students page
2. Click "Add Student"
3. Enter USN and name
4. Verify student appears in the table

### 2. Add Experiments
1. Navigate to Experiments page
2. Click "Add Experiment"
3. Enter experiment name
4. Verify experiment appears in the table

### 3. Generate Assignments
1. Navigate to Assignments page
2. Click "Generate Assignments"
3. Verify assignments are created randomly
4. Check distribution statistics

### 4. Manage Marks
1. Navigate to Marks page
2. Click edit icon for a student
3. Enter marks for write-up, execution, viva
4. Verify total is calculated automatically
5. Check grade assignment

## 🐛 Common Issues and Solutions

### Issue 1: Database Connection Failed
**Error**: `Connection refused` or `Authentication failed`

**Solution**:
1. Verify PostgreSQL is running: `pg_isready`
2. Check database credentials in application.properties
3. Ensure database exists: `\l` in psql
4. Verify network connectivity

### Issue 2: Port Already in Use
**Error**: `Port 8080 is already in use`

**Solution**:
```bash
# Find process using port 8080
netstat -ano | findstr :8080  # Windows
lsof -i :8080                  # macOS/Linux

# Kill the process or change port in application.properties
server.port=8081
```

### Issue 3: Frontend Build Errors
**Error**: TypeScript or module resolution errors

**Solution**:
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check Node.js version
node --version  # Should be 18+
```

### Issue 4: CORS Errors
**Error**: `Access-Control-Allow-Origin` errors

**Solution**:
1. Check CORS configuration in SecurityConfig.java
2. Verify frontend URL matches allowed origins
3. Restart backend after configuration changes

### Issue 5: JWT Token Issues
**Error**: `401 Unauthorized` errors

**Solution**:
1. Clear browser localStorage
2. Check JWT secret configuration
3. Verify token expiration settings

## 📊 Performance Optimization

### Backend Optimization
1. **Database Indexing**: Schema includes proper indexes
2. **Connection Pooling**: Spring Boot default HikariCP
3. **Caching**: Add Redis for frequent queries (optional)

### Frontend Optimization
1. **Build Optimization**: Production build with `npm run build`
2. **Code Splitting**: Vite automatic code splitting
3. **Asset Optimization**: Tailwind CSS purging in production

## 🔒 Security Considerations

### Development Environment
- Default credentials are for development only
- JWT secret should be changed in production
- Database should use strong passwords

### Production Deployment
1. Change all default passwords
2. Use environment variables for sensitive data
3. Enable HTTPS
4. Configure proper CORS policies
5. Add rate limiting

## 📱 Mobile Responsiveness

The application is fully responsive and works on:
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Tablet devices
- Mobile devices (iOS Safari, Chrome Mobile)

## 🚀 Production Deployment

### Backend Deployment
```bash
# Build JAR file
mvn clean package -DskipTests

# Run with production profile
java -jar target/experiment-record-system-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

### Frontend Deployment
```bash
# Build for production
npm run build

# Deploy dist/ folder to web server
# Configure reverse proxy for API calls
```

### Docker Deployment (Optional)
```dockerfile
# Dockerfile for backend
FROM openjdk:17-jdk-slim
COPY target/experiment-record-system-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

## 📞 Support Resources

### Documentation
- README.md - Project overview
- API Documentation - Available at `/swagger-ui.html` (if enabled)

### Troubleshooting Checklist
- [ ] Java 17+ installed
- [ ] Maven working correctly
- [ ] PostgreSQL running
- [ ] Database created
- [ ] Schema imported
- [ ] Backend starts without errors
- [ ] Frontend dependencies installed
- [ ] Frontend dev server starts
- [ ] Login works with default credentials
- [ ] All pages load correctly

### Getting Help
1. Check this guide first
2. Review error logs in backend and frontend
3. Verify all setup steps were completed
4. Check system requirements are met
