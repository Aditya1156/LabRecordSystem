# 🔧 **Complete System Fix Guide**

## 🎯 **Problem: Login Shows "Invalid Credentials"**

### **Root Cause Analysis**
1. Backend not running or misconfigured
2. Database connection issues
3. Default admin user not created
4. Frontend API connection problems
5. CORS configuration issues

---

## 📋 **STEP 1: Database Setup**

### **Create PostgreSQL Database**
```sql
-- Connect to PostgreSQL as postgres user
CREATE DATABASE lab_experiment_db;

-- Create user with password
CREATE USER postgres WITH PASSWORD 'admin123';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE lab_experiment_db TO postgres;

-- Connect to the database
\c lab_experiment_db;

-- Verify connection
SELECT current_database();
```

### **Test Database Connection**
```bash
# Test connection
psql -h localhost -U postgres -d lab_experiment_db

# Or use pgAdmin/DBeaver to verify connection
```

---

## 📋 **STEP 2: Backend Configuration**

### **Fixed application.properties**
```properties
# Server Configuration
server.port=8080

# Database Configuration (Local Development)
spring.datasource.url=jdbc:postgresql://localhost:5432/lab_experiment_db
spring.datasource.username=postgres
spring.datasource.password=admin123
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# JWT Configuration (Local Development)
jwt.secret=my-super-secret-jwt-key-for-local-development
jwt.expiration=86400000

# CORS Configuration (Local Development)
spring.web.cors.allowed-origins=http://localhost:5173,http://localhost:3000
spring.web.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
spring.web.cors.allowed-headers=*
spring.web.cors.allow-credentials=true
```

---

## 📋 **STEP 3: Start Backend**

### **Run Spring Boot Application**
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### **Verify Backend is Running**
```bash
# Test health endpoint
curl http://localhost:8080/api/actuator/health

# Test login endpoint
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

**Expected Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "admin",
  "message": "Login successful"
}
```

---

## 📋 **STEP 4: Frontend Configuration**

### **Create .env file**
```bash
# In frontend directory
echo "VITE_API_URL=http://localhost:8080/api" > .env
```

### **Start Frontend**
```bash
cd frontend
npm install
npm run dev
```

---

## 📋 **STEP 5: Test Complete System**

### **Manual Testing Steps**
1. **Open Frontend**: http://localhost:5173
2. **Login with**: admin / admin123
3. **Verify Dashboard loads**
4. **Test Add Student**
5. **Test Add Experiment**
6. **Test Generate Assignments**
7. **Test Enter Marks**

### **Automated Testing Script**
```javascript
// Paste this in browser console on your frontend
async function testSystem() {
  console.log('🧪 Testing System...');
  
  try {
    // Test login
    const loginResponse = await fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin123' })
    });
    
    if (loginResponse.ok) {
      const loginData = await loginResponse.json();
      console.log('✅ Login successful:', loginData);
      
      // Test API with token
      const studentsResponse = await fetch('http://localhost:8080/api/students', {
        headers: { 'Authorization': `Bearer ${loginData.token}` }
      });
      
      if (studentsResponse.ok) {
        const students = await studentsResponse.json();
        console.log('✅ Students API working:', students);
      } else {
        console.error('❌ Students API failed');
      }
    } else {
      console.error('❌ Login failed:', await loginResponse.text());
    }
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testSystem();
```

---

## 📋 **STEP 6: Debug Common Issues**

### **Backend Issues**
```bash
# Check if PostgreSQL is running
pg_isready

# Check database exists
psql -l | grep lab_experiment_db

# Check Spring Boot logs
tail -f backend/logs/application.log
```

### **Frontend Issues**
```bash
# Check if Vite dev server is running
curl http://localhost:5173

# Check environment variables
cat frontend/.env

# Check browser console for errors
# Open Chrome DevTools → Console
```

### **Database Issues**
```bash
# Reset database (if needed)
DROP DATABASE lab_experiment_db;
CREATE DATABASE lab_experiment_db;

# Check tables after backend starts
psql -h localhost -U postgres -d lab_experiment_db -c "\dt"
```

---

## 📋 **STEP 7: Verify All Features**

### **Authentication Flow**
- [ ] Login with admin/admin123
- [ ] Token stored in localStorage
- [ ] Dashboard loads after login
- [ ] Logout works correctly

### **CRUD Operations**
- [ ] Add/Edit/Delete students
- [ ] Add/Edit/Delete experiments
- [ ] Generate random assignments
- [ ] Enter marks with auto-calculation

### **Dashboard Features**
- [ ] Shows real statistics
- [ ] Data updates after operations
- [ ] Navigation works correctly

---

## 📋 **STEP 8: Final Verification**

### **No Console Errors**
```bash
# Open browser dev tools
# Check Console tab - should have no red errors
# Check Network tab - all API calls should be successful
```

### **Backend Logs**
```bash
# Check Spring Boot console
# Should see:
# - Database connection successful
# - Tables created
# - Admin user initialized
# - No error messages
```

### **Database State**
```bash
# Verify tables exist
psql -h localhost -U postgres -d lab_experiment_db -c "\dt"

# Verify admin user exists
psql -h localhost -U postgres -d lab_experiment_db -c "SELECT * FROM users;"
```

---

## 🚀 **Expected Final State**

### **Backend**
- Running on http://localhost:8080
- Connected to PostgreSQL database
- All tables created automatically
- Admin user (admin/admin123) ready
- No errors in console

### **Frontend**
- Running on http://localhost:5173
- Connected to backend API
- Login works with admin/admin123
- All features functional
- No console errors

### **Database**
- Database: lab_experiment_db
- Tables: users, students, experiments, assignments, marks
- Default admin user created
- Ready for data operations

---

## 🎯 **Success Criteria**

✅ **Login works**: admin/admin123  
✅ **Backend running**: http://localhost:8080  
✅ **Frontend running**: http://localhost:5173  
✅ **Database connected**: PostgreSQL  
✅ **No console errors**: Clean frontend/backend  
✅ **All features working**: CRUD + assignments + marks  
✅ **Real-time updates**: Dashboard reflects changes  

**🎉 System is fully functional!**
