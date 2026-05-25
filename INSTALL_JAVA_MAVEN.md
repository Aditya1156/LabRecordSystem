# 🔧 **Install Java & Maven - Fix Backend Startup**

## 🎯 **Problem: Spring Boot Backend Not Starting**

**Exact Error**: `mvn: The term 'mvn' is not recognized` and `java: The term 'java' is not recognized`

**Root Cause**: Java and Maven are not installed or not in system PATH.

---

## ✅ **Solution: Install Java & Maven**

### **Option 1: Install Java 17 & Maven (Recommended)**

#### **Install Java 17**
```bash
# Download Java 17 from Oracle or use package manager
# Windows: Download from https://adoptium.net/
# macOS: brew install openjdk@17
# Ubuntu: sudo apt install openjdk-17-jdk

# After installation, verify:
java --version
# Expected: openjdk 17.x.x
```

#### **Install Maven**
```bash
# Download Maven from https://maven.apache.org/download.cgi
# Or use package manager:
# macOS: brew install maven
# Ubuntu: sudo apt install maven

# After installation, verify:
mvn --version
# Expected: Apache Maven 3.x.x
```

### **Option 2: Use Docker (Alternative)**

#### **Create Dockerfile**
```dockerfile
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean install
CMD ["java", "-jar", "target/experiment-record-system-0.0.1-SNAPSHOT.jar"]
```

#### **Run with Docker**
```bash
docker build -t lab-backend .
docker run -p 8080:8080 lab-backend
```

### **Option 3: Use Spring Boot DevTools**

#### **Install Spring Boot CLI**
```bash
# Download Spring Boot CLI
# Windows: Download from https://start.spring.io/
# Or use SDKMAN: sdk install springboot
```

---

## 🚀 **After Installation - Start Backend**

### **Step 1: Verify Installation**
```bash
java --version
mvn --version
```

### **Step 2: Start PostgreSQL**
```bash
# Ensure PostgreSQL is running
pg_isready

# Create database
psql -U postgres -c "CREATE DATABASE lab_experiment_db;"
```

### **Step 3: Start Backend**
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

**Expected Output:**
```
  .   ____          _            __ _ _
 /\\ | |_   _ _ __   __ _ _ __   __ _  _ _ _
( ( )| | | | | '_ \ / _` | '_ \ / _` | | | | |
 \\/| |_| |_| | |_) | (_| | | | | (_| | |_| |
  \__|\__, | .__/ \__,_|_| |_|\__,_|\__|
      |___/|_|

Starting LabSystemApplication using Java 17.0.2
...
Started LabSystemApplication in 3.5 seconds
```

---

## 🔍 **Windows-Specific Setup**

### **Set Environment Variables**
```cmd
# Add to System PATH:
# C:\Program Files\Java\jdk-17\bin
# C:\Program Files\Apache Maven\bin

# Set JAVA_HOME:
# JAVA_HOME=C:\Program Files\Java\jdk-17
```

### **Verify Installation in CMD**
```cmd
java --version
mvn --version
```

---

## 🧪 **Quick Test Script**

### **Test Backend Startup**
```bash
#!/bin/bash
# save as test-backend.sh

echo "🧪 Testing Backend Startup..."

# Check Java
echo "1. Java Version:"
java --version
echo ""

# Check Maven
echo "2. Maven Version:"
mvn --version
echo ""

# Check PostgreSQL
echo "3. PostgreSQL Status:"
pg_isready
echo ""

# Start backend
echo "4. Starting Backend:"
cd backend
mvn spring-boot:run
```

---

## 📊 **Troubleshooting**

### **Issue: Java not found**
```bash
# Check if Java is installed
where java

# If not found, install Java 17
# Windows: Download from Oracle/OpenJDK
# macOS: brew install openjdk@17
# Ubuntu: sudo apt install openjdk-17-jdk
```

### **Issue: Maven not found**
```bash
# Check if Maven is installed
where mvn

# If not found, install Maven
# Windows: Download from Apache Maven
# macOS: brew install maven
# Ubuntu: sudo apt install maven
```

### **Issue: Port 8080 in use**
```bash
# Find process using port 8080
netstat -ano | findstr :8080

# Kill process (Windows)
taskkill /PID <PID> /F
```

### **Issue: PostgreSQL connection**
```bash
# Check PostgreSQL status
pg_isready

# Test connection
psql -U postgres -d lab_experiment_db -c "SELECT 1;"
```

---

## 🎯 **Expected Final State**

### **✅ Development Environment**
```
✅ Java 17+ installed and in PATH
✅ Maven 3.6+ installed and in PATH
✅ PostgreSQL running on port 5432
✅ Database lab_experiment_db created
✅ Backend starts on port 8080
✅ No startup errors
```

### **✅ Backend Running**
```
✅ Spring Boot application starts
✅ Database connection established
✅ Admin user created
✅ Server listening on http://localhost:8080
✅ Health endpoint accessible
✅ Login endpoint working
```

---

## 📁 **Next Steps After Installation**

1. **Install Java 17** from https://adoptium.net/
2. **Install Maven** from https://maven.apache.org/
3. **Add to PATH** both Java and Maven
4. **Verify installation** with `java --version` and `mvn --version`
5. **Start PostgreSQL** and create database
6. **Run backend** with `mvn spring-boot:run`

---

## 🎉 **Success Criteria**

✅ **Java installed**: `java --version` works  
✅ **Maven installed**: `mvn --version` works  
✅ **Backend starts**: No "command not found" errors  
✅ **Port 8080 accessible**: `http://localhost:8080` responds  
✅ **Database connects**: PostgreSQL connection successful  

**🚀 Once Java and Maven are installed, your backend will start successfully!**
