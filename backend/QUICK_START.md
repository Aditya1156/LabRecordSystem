# Quick Start - Backend

## 🚨 ISSUE: Maven Not Found

Maven is not installed or not in PATH. Here are solutions:

### Option 1: Install Maven (Recommended)
**Windows:**
1. Download Maven from https://maven.apache.org/download.cgi
2. Extract to `C:\Program Files\Apache\maven`
3. Add to PATH: `C:\Program Files\Apache\maven\bin`
4. Restart terminal

**Verify:**
```bash
mvn --version
```

### Option 2: Use Maven Wrapper (Easier)
The project includes Maven wrapper files. Use these instead:

```bash
# Windows
.\mvnw.cmd spring-boot:run

# Linux/macOS
./mvnw spring-boot:run
```

### Option 3: Use IDE (IntelliJ/Eclipse)
1. Import project as Maven project
2. Right-click `LabSystemApplication.java`
3. Run as Spring Boot App

---

## 🧪 Test Backend Without Running

### 1. Check Java Version
```bash
java -version
# Should be Java 17+
```

### 2. Check Project Structure
Your backend structure should be:
```
backend/
├── src/main/java/com/lab/system/
│   ├── LabSystemApplication.java
│   ├── controller/
│   ├── service/
│   ├── repository/
│   └── entity/
├── src/main/resources/
│   └── application.properties
└── pom.xml
```

### 3. Check Database Config
`application.properties` should have:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/lab_system
spring.datasource.username=postgres
spring.datasource.password=your_password
```

---

## 🔧 Manual Database Setup

### 1. Create Database
```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE lab_system;

-- Exit
\q
```

### 2. Create Tables (Optional)
JPA will create tables automatically, but you can run:

```bash
psql -d lab_system -f ../database/schema.sql
```

---

## 🧪 Test With Simple Commands

### 1. Test Database Connection
Create a simple test file `TestConnection.java`:

```java
import java.sql.*;

public class TestConnection {
    public static void main(String[] args) {
        try {
            Connection conn = DriverManager.getConnection(
                "jdbc:postgresql://localhost:5432/lab_system",
                "postgres",
                "your_password"
            );
            System.out.println("✅ Database connection successful!");
            conn.close();
        } catch (Exception e) {
            System.out.println("❌ Database connection failed: " + e.getMessage());
        }
    }
}
```

### 2. Compile and Run
```bash
javac TestConnection.java
java -cp ".:postgresql-xx.x.x.jar" TestConnection
```

---

## 🚀 Start Backend (When Maven Works)

### Option A: Maven Command
```bash
cd backend
mvn spring-boot:run
```

### Option B: Maven Wrapper
```bash
cd backend
./mvnw spring-boot:run  # Linux/macOS
.\mvnw.cmd spring-boot:run  # Windows
```

### Option C: JAR File
```bash
cd backend
mvn clean package
java -jar target/experiment-record-system-0.0.1-SNAPSHOT.jar
```

---

## 🔍 Expected Output

When backend starts successfully, you should see:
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

## 📞 Troubleshooting

### If Backend Won't Start:

1. **Java Version**: Must be Java 17+
   ```bash
   java -version
   ```

2. **PostgreSQL Running**: 
   ```bash
   pg_isready
   ```

3. **Database Exists**:
   ```sql
   \l lab_system
   ```

4. **Port Available**:
   ```bash
   netstat -an | grep 8080
   ```

5. **Dependencies Downloaded**:
   - Check `~/.m2/repository` for Maven artifacts
   - Try `mvn clean install`

---

## 🎯 Next Steps After Backend Starts

1. **Test APIs**: Use curl commands from API_EXAMPLES.md
2. **Check Frontend**: Open http://localhost:5173
3. **Test Integration**: Login with admin/admin

---

## 📱 Quick Test Commands

Once backend is running:

```bash
# Test basic connectivity
curl http://localhost:8080/api/students

# Test login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin"}'

# Test student creation
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"usn": "TEST001", "name": "Test Student"}'
```

---

## ✅ Success Indicators

✅ Backend is working when:
- [ ] Java 17+ installed
- [ ] PostgreSQL running
- [ ] Database `lab_system` exists
- [ ] Maven can build project
- [ ] Spring Boot starts on port 8080
- [ ] API endpoints respond with 200 OK
- [ ] Frontend can connect without CORS errors
- [ ] Login works with admin/admin

---

## 🆘 If Nothing Works

### Use Docker (Alternative):
```dockerfile
# Dockerfile
FROM openjdk:17-jdk-slim
COPY . /app
WORKDIR /app
RUN ./mvnw spring-boot:run
EXPOSE 8080
```

```bash
docker build -t lab-system .
docker run -p 8080:8080 lab-system
```

---

## 📞 Get Help

If issues persist:
1. Check full error messages
2. Verify Java and PostgreSQL versions
3. Test database connection manually
4. Try running from IDE instead of command line
