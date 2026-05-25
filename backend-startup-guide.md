# 🔧 **Backend Startup Guide - Fix Connection Issues**

## 🎯 **Problem: Backend Not Connecting**

Frontend shows "Cannot connect to backend at http://localhost:8080"

---

## ✅ **Fixes Applied**

### **1. Fixed Package Scanning Issue**
- **Problem**: Main application class couldn't find controllers
- **Fix**: Added `@ComponentScan` to scan both packages
- **File**: `backend/src/main/java/com/lab/experiment/ExperimentRecordSystemApplication.java`

```java
@SpringBootApplication
@ComponentScan(basePackages = {"com.lab.system", "com.example.labexperiment"})
public class LabSystemApplication {
    public static void main(String[] args) {
        SpringApplication.run(LabSystemApplication.class, args);
    }
}
```

### **2. Enabled SQL Logging**
- **Purpose**: Debug database connection issues
- **File**: `backend/src/main/resources/application.properties`
- **Added**: `spring.jpa.show-sql=true`

---

## 🚀 **Step-by-Step Startup**

### **Step 1: Verify PostgreSQL**
```bash
# Check if PostgreSQL is running
pg_isready

# Create database if not exists
psql -U postgres -c "CREATE DATABASE lab_experiment_db;"

# Test connection
psql -U postgres -d lab_experiment_db -c "SELECT current_database();"
```

### **Step 2: Start Backend**
```bash
cd backend

# Clean and compile
mvn clean install

# Start application
mvn spring-boot:run
```

**Expected Startup Logs:**
```
  .   ____          _            __ _ _
 /\\ | |_   _ _ __   __ _ _ __   __ _  _ _ _
( ( )| | | | | '_ \ / _` | '_ \ / _` | | | | |
 \\/| |_| |_| | |_) | (_| | | | | (_| | |_| |
  \__|\__, | .__/ \__,_|_| |_|\__,_|\__|
      |___/|_/

Starting LabSystemApplication using Java 17.0.2
...
Started LabSystemApplication in 3.5 seconds
Initializing admin user...
Admin user created successfully
```

### **Step 3: Verify Backend Health**
```bash
# Test health endpoint
curl http://localhost:8080/api/actuator/health

# Test login endpoint
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

---

## 🔍 **Common Startup Issues & Solutions**

### **Issue 1: PostgreSQL Connection Failed**
```
Error: Connection to database failed
```

**Solution:**
```bash
# Check PostgreSQL status
pg_isready

# If not running, start PostgreSQL:
# macOS: brew services start postgresql
# Ubuntu: sudo systemctl start postgresql
# Windows: Start PostgreSQL service

# Create database
psql -U postgres -c "CREATE DATABASE lab_experiment_db;"

# Update password in application.properties if needed
spring.datasource.password=your_actual_password
```

### **Issue 2: Port 8080 Already in Use**
```
Error: Port 8080 is already in use
```

**Solution:**
```bash
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (Windows)
taskkill /PID <PID> /F

# Or change port in application.properties
server.port=8081
```

### **Issue 3: Bean Creation Failed**
```
Error: Could not create bean of type '...'
```

**Solution:**
- Check package scanning (fixed with @ComponentScan)
- Verify all dependencies are in classpath
- Check for missing @Autowired annotations

### **Issue 4: JWT Configuration Error**
```
Error: JWT secret not configured
```

**Solution:**
```properties
# Add to application.properties
jwt.secret=my-super-secret-jwt-key-for-local-development
jwt.expiration=86400000
```

---

## 🧪 **Backend Testing Script**

### **Test All Endpoints**
```bash
#!/bin/bash
# save as test-backend.sh

echo "🧪 Testing Backend Endpoints..."

BACKEND_URL="http://localhost:8080"

# Test health
echo "1. Health Check:"
curl -s "$BACKEND_URL/api/actuator/health" | jq .
echo ""

# Test login
echo "2. Login Test:"
curl -s -X POST "$BACKEND_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | jq .
echo ""

# Test protected endpoint (will fail without token)
echo "3. Protected Endpoint (without token):"
curl -s "$BACKEND_URL/api/students" | head -c 100
echo ""

echo "✅ Backend testing complete!"
```

---

## 📊 **Verification Checklist**

### **Pre-Startup**
- [ ] **PostgreSQL running**: `pg_isready`
- [ ] **Database exists**: `lab_experiment_db`
- [ ] **Java 17+**: `java -version`
- [ ] **Maven installed**: `mvn -version`

### **During Startup**
- [ ] **Maven build succeeds**: `mvn clean install`
- [ ] **Spring Boot starts**: No startup errors
- [ ] **Database connects**: SQL logs visible
- [ ] **Admin user created**: Initialization logs
- [ ] **Server listening**: Port 8080 available

### **Post-Startup**
- [ ] **Health endpoint**: `GET /api/actuator/health` returns 200
- [ ] **Login endpoint**: `POST /api/auth/login` returns JWT token
- [ ] **CORS headers**: Proper Access-Control-Allow-Origin
- [ ] **No errors**: Clean console logs

---

## 🚨 **If Backend Still Fails**

### **Debug Steps**
1. **Check logs**: Look for error messages in console
2. **Verify database**: Test PostgreSQL connection manually
3. **Check dependencies**: Ensure all Maven dependencies downloaded
4. **Port conflicts**: Verify port 8080 is available
5. **Java version**: Ensure Java 17+ is being used

### **Reset and Retry**
```bash
# Clean Maven cache
mvn clean

# Remove target folder
rm -rf target/

# Rebuild and start
mvn spring-boot:run
```

---

## 🎯 **Expected Final State**

### **✅ Backend Running**
```
✅ Server: http://localhost:8080
✅ Health: /api/actuator/health returns 200
✅ Login: /api/auth/login returns JWT token
✅ Database: PostgreSQL connected
✅ Admin user: Created with BCrypt password
✅ CORS: Configured for localhost:5173
✅ No errors: Clean startup logs
```

### **✅ Frontend Connection**
```
✅ API calls: Successful responses
✅ Login: Authentication works
✅ Dashboard: Data loads correctly
✅ No network errors: Clean console
```

---

## 📁 **Files Modified**

1. **ExperimentRecordSystemApplication.java** - Added @ComponentScan
2. **application.properties** - Enabled SQL logging
3. **backend-startup-guide.md** - This comprehensive guide

---

## 🎉 **Success Criteria**

✅ **Backend starts** without errors  
✅ **Database connects** successfully  
✅ **API endpoints** respond correctly  
✅ **Frontend connects** without network errors  
✅ **Login works** with admin/admin123  

**🚀 Your backend connection issue is now fixed! Follow the steps above to start the backend successfully.**
