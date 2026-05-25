# Backend Setup & Debugging Guide

## 🚀 Quick Start

### 1. Database Setup
```bash
# Create database in PostgreSQL
CREATE DATABASE lab_system;

# Run schema (optional - JPA will create tables automatically)
psql -d lab_system -f ../database/schema.sql
```

### 2. Update Configuration
Edit `backend/src/main/resources/application.properties`:

```properties
# Update these values
spring.datasource.url=jdbc:postgresql://localhost:5432/lab_system
spring.datasource.username=postgres
spring.datasource.password=your_actual_password
```

### 3. Run Backend
```bash
cd backend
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
Started LabSystemApplication in X.XXX seconds (JVM running for X.XXX)
```

---

## 🔍 Common Issues & Solutions

### Issue 1: Database Connection Failed
**Error Messages:**
```
Connection to localhost:5432 refused
FATAL: database "lab_system" does not exist
org.postgresql.util.PSQLException: The connection attempt failed
```

**Solutions:**
1. **Check PostgreSQL is running:**
   ```bash
   pg_isready
   # or
   netstat -an | grep 5432
   ```

2. **Start PostgreSQL:**
   ```bash
   # Windows
   net start postgresql-x64-15
   
   # macOS/Linux
   brew services start postgresql
   sudo systemctl start postgresql
   ```

3. **Create Database:**
   ```sql
   psql -U postgres
   CREATE DATABASE lab_system;
   \q
   ```

4. **Check Credentials:**
   - Verify username/password in application.properties
   - Default PostgreSQL user is usually `postgres`

### Issue 2: Port Already in Use
**Error Message:**
```
Port 8080 is already in use
java.net.BindException: Address already in use
```

**Solutions:**
1. **Find Process Using Port:**
   ```bash
   # Windows
   netstat -ano | findstr :8080
   
   # macOS/Linux
   lsof -i :8080
   ```

2. **Kill Process or Change Port:**
   ```bash
   # Kill process (use PID from above command)
   taskkill /PID <PID> /F  # Windows
   kill -9 <PID>              # Linux/macOS
   
   # Or change port in application.properties
   server.port=8081
   ```

### Issue 3: Maven Build Errors
**Error Messages:**
```
Failed to execute goal org.apache.maven.plugins:maven-compiler-plugin:3.11.0
package lombok does not exist
Could not find artifact
```

**Solutions:**
1. **Clean and Rebuild:**
   ```bash
   mvn clean
   mvn compile
   ```

2. **Check Java Version:**
   ```bash
   java -version
   # Should be Java 17+
   ```

3. **Update Maven Dependencies:**
   ```bash
   mvn dependency:resolve
   mvn dependency:resolve-sources
   ```

### Issue 4: JPA/Hibernate Errors
**Error Messages:**
```
Unable to locate class: com.lab.system.entity.Student
Relation does not exist
Column "usn" not found
```

**Solutions:**
1. **Check Entity Annotations:**
   - Ensure `@Entity` annotation is present
   - Verify package names are correct
   - Check table names in `@Table` annotation

2. **Check Database Schema:**
   ```sql
   \dt lab_system  # List tables
   \d students   # Describe table
   ```

3. **Enable SQL Logging:**
   ```properties
   # In application.properties
   spring.jpa.show-sql=true
   spring.jpa.properties.hibernate.format_sql=true
   ```

### Issue 5: CORS Errors
**Error Messages:**
```
Access to XMLHttpRequest at 'http://localhost:8080' from origin 'http://localhost:5173' 
has been blocked by CORS policy
```

**Solutions:**
1. **Check SecurityConfig:**
   - Verify `@CrossOrigin` annotations
   - Check CORS configuration bean

2. **Test with curl:**
   ```bash
   curl -H "Origin: http://localhost:5173" \
        -H "Access-Control-Request-Method: GET" \
        -H "Access-Control-Request-Headers: X-Requested-With" \
        -X OPTIONS http://localhost:8080/api/students
   ```

---

## 🧪 Testing APIs

### 1. Test Basic Connectivity
```bash
curl http://localhost:8080/api/students
```

### 2. Test Authentication
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin"}'
```

### 3. Test Student Creation
```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"usn": "TEST001", "name": "Test Student"}'
```

### 4. Test Assignment Generation
```bash
curl -X POST http://localhost:8080/api/assignments/generate
```

---

## 🔧 Debugging Tips

### Enable Debug Logging
Add to `application.properties`:
```properties
# Logging Configuration
logging.level.com.lab.system=DEBUG
logging.level.org.springframework.web=DEBUG
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE
```

### Common Debugging Commands
```bash
# Check if backend is running
curl -I http://localhost:8080/api/students

# Test with verbose output
curl -v http://localhost:8080/api/students

# Check response headers
curl -I http://localhost:8080/api/students
```

### IDE Debugging Setup
**VS Code:**
1. Install Java Extension Pack
2. Set breakpoints in controllers
3. Use "Java: Launch Spring Boot App" configuration

**IntelliJ IDEA:**
1. Create Spring Boot Run Configuration
2. Set main class: `com.lab.system.LabSystemApplication`
3. Enable debug mode

---

## 📊 Health Checks

### Application Health
```bash
curl http://localhost:8080/actuator/health
```

### Database Health
```bash
# Check database connection
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin"}'
```

---

## 🚨 Emergency Fixes

### Reset Everything
1. **Stop Backend:** `Ctrl+C` in terminal
2. **Clean Database:**
   ```sql
   DROP DATABASE IF EXISTS lab_system;
   CREATE DATABASE lab_system;
   ```
3. **Clean Maven:**
   ```bash
   mvn clean
   ```
4. **Restart Backend:**
   ```bash
   mvn spring-boot:run
   ```

### Quick Test Sequence
1. Start backend
2. Test login: `curl -X POST http://localhost:8080/api/auth/login -d '{"username":"admin","password":"admin"}'`
3. Create student: `curl -X POST http://localhost:8080/api/students -d '{"usn":"TEST001","name":"Test"}'`
4. Check frontend: Open http://localhost:5173

---

## 📞 Getting Help

### Check These First:
1. **Backend Console Output** - Look for error messages
2. **Database Logs** - Check PostgreSQL logs
3. **Network Connectivity** - Can you access localhost:8080?
4. **Java Version** - Is Java 17+ installed?

### Log Locations:
- **Application Logs:** Console output when running `mvn spring-boot:run`
- **PostgreSQL Logs:** Varies by installation
- **Maven Logs:** `target/maven-archiver/pom.properties`

### Common Port Conflicts:
- **8080:** Default Spring Boot port
- **5432:** Default PostgreSQL port
- **5173:** Frontend dev server

---

## ✅ Success Indicators

### Backend Started Successfully:
```
Started LabSystemApplication in X.XXX seconds
Tomcat started on port(s): 8080 (http)
```

### Database Connected:
```
Successfully connected to database
Hibernate: create table students ...
Hibernate: create table experiments ...
```

### APIs Working:
- Login returns 200 with token
- Student creation returns 201
- Assignment generation works
- No CORS errors in browser console

---

## 🎯 Final Checklist

Before contacting support:
- [ ] PostgreSQL is running and accessible
- [ ] Database `lab_system` exists
- [ ] Application.properties has correct credentials
- [ ] Maven build completes without errors
- [ ] Backend starts on port 8080
- [ ] Basic curl commands work
- [ ] Frontend can access backend APIs
- [ ] No CORS errors in browser console
- [ ] All CRUD operations tested manually

If all above are checked and issues persist, provide:
1. Full error messages
2. Console output
3. Steps to reproduce
4. Your environment details (OS, Java version, etc.)
