# 🚀 **Random Lab Experiment Record System - Deployment Guide**

## 🎯 **Overview**

Complete deployment guide for the Random Lab Experiment Record System - a full-stack application with React frontend, Spring Boot backend, and PostgreSQL database.

---

## 🏗️ **Architecture**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React App     │    │  Spring Boot    │    │   PostgreSQL   │
│   (Vercel)      │◄──►│   (Render)      │◄──►│   (Neon/Supa)  │
│                 │    │                 │    │                 │
│ • JWT Auth      │    │ • REST APIs     │    │ • Student Data  │
│ • CRUD UI       │    │ • Business Logic│    │ • Experiment    │
│ • Assignment    │    │ • Random Assign │    │ • Assignment    │
│ • Marks Entry   │    │ • JWT Security  │    │ • Marks         │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

---

## 📋 **Prerequisites**

- **Git**: Version control
- **Node.js**: 18+ for frontend
- **Java**: 17+ for backend
- **Maven**: Build tool
- **Render Account**: Backend hosting
- **Vercel Account**: Frontend hosting
- **Neon/Supabase Account**: Database hosting

---

## 🗄️ **Step 1: Database Setup**

### **Option A: Neon (Recommended)**

1. **Sign up**: [neon.tech](https://neon.tech)
2. **Create Project**: 
   ```bash
   Project Name: lab-experiment-db
   Region: Choose nearest to your users
   PostgreSQL Version: 15
   ```
3. **Get Connection String**:
   ```bash
   # Go to Dashboard → Connection Details
   # Copy the connection string
   postgresql://username:password@host:port/database?sslmode=require
   ```

### **Option B: Supabase**

1. **Sign up**: [supabase.com](https://supabase.com)
2. **Create Project**: 
   ```bash
   Project Name: lab-experiment-db
   Database Password: Create strong password
   Region: Choose nearest
   ```
3. **Get Connection String**:
   ```bash
   # Go to Settings → Database → Connection string
   postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   ```

---

## 🔧 **Step 2: Backend Deployment (Render)**

### **2.1 Prepare Backend**

1. **Update render.yaml** (already configured):
   ```yaml
   services:
     - type: web
       name: lab-experiment-backend
       env: docker
       dockerfilePath: ./Dockerfile
       plan: free
       autoDeploy: true
       healthCheckPath: /api/actuator/health
   ```

2. **Verify application-prod.properties**:
   ```properties
   spring.datasource.url=${DATABASE_URL}
   spring.datasource.username=${DB_USERNAME}
   spring.datasource.password=${DB_PASSWORD}
   jwt.secret=${JWT_SECRET}
   ```

### **2.2 Deploy to Render**

1. **Connect GitHub**:
   - Go to [render.com](https://render.com)
   - Sign up with GitHub
   - Click "New" → "Web Service"

2. **Configure Repository**:
   ```bash
   Repository: your-username/lab-experiment-system
   Branch: main
   Root Directory: backend
   Runtime: Docker
   Instance Type: Free
   ```

3. **Set Environment Variables**:
   ```bash
   SPRING_PROFILES_ACTIVE=production
   DATABASE_URL=your-neon-connection-string
   JWT_SECRET=your-super-secret-jwt-key-64-chars
   CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
   ```

4. **Deploy**: Click "Create Web Service"

### **2.3 Verify Backend**

```bash
# Test health endpoint
curl https://your-backend.onrender.com/api/actuator/health

# Test authentication
curl -X POST https://your-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

---

## 🎨 **Step 3: Frontend Deployment (Vercel)**

### **3.1 Prepare Frontend**

1. **Update vercel.json** (already configured):
   ```json
   {
     "version": 2,
     "env": {
       "VITE_API_BASE_URL": "@api_base_url"
     }
   }
   ```

2. **Verify API Service**:
   ```typescript
   const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
   ```

### **3.2 Deploy to Vercel**

1. **Connect GitHub**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Click "New Project"

2. **Configure Repository**:
   ```bash
   Repository: your-username/lab-experiment-system
   Root Directory: frontend
   Framework Preset: Vite
   ```

3. **Set Environment Variables**:
   ```bash
   VITE_API_BASE_URL=https://your-backend.onrender.com/api
   ```

4. **Deploy**: Click "Deploy"

---

## 🔒 **Step 4: CORS Configuration**

### **Backend CORS Update**

Update `application-prod.properties`:
```properties
spring.web.cors.allowed-origins=${CORS_ALLOWED_ORIGINS}
```

Add your Vercel domain to Render environment variables:
```bash
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app,https://your-frontend-domain.vercel.app
```

### **Frontend Headers**

`vercel.json` already includes CORS headers for API routes.

---

## 🧪 **Step 5: Testing Live System**

### **5.1 Authentication Test**

```bash
# Test login
curl -X POST https://your-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### **5.2 CRUD Operations Test**

1. **Open Frontend**: Visit your Vercel URL
2. **Login**: Use admin/admin123
3. **Test Students**: Add, edit, delete students
4. **Test Experiments**: Add, edit, delete experiments
5. **Test Assignments**: Generate random assignments
6. **Test Marks**: Enter marks and verify auto-calculation

### **5.3 Database Verification**

```bash
# Connect to your Neon/Supabase database
# Verify tables were created:
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';

# Verify data:
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM students;
SELECT COUNT(*) FROM experiments;
SELECT COUNT(*) FROM assignments;
SELECT COUNT(*) FROM marks;
```

---

## 📊 **Step 6: Environment Variables Summary**

### **Backend (Render)**
```bash
SPRING_PROFILES_ACTIVE=production
DATABASE_URL=postgresql://user:pass@host:5432/db
JWT_SECRET=your-64-character-secret
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
JWT_EXPIRATION=86400000
PORT=8080
```

### **Frontend (Vercel)**
```bash
VITE_API_BASE_URL=https://your-backend.onrender.com/api
```

---

## 🔧 **Troubleshooting**

### **Common Issues**

#### **1. CORS Errors**
```bash
# Solution: Add frontend domain to CORS_ALLOWED_ORIGINS
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
```

#### **2. Database Connection Failed**
```bash
# Solution: Verify DATABASE_URL format
# Should include: postgresql://user:password@host:port/database?sslmode=require
```

#### **3. JWT Token Issues**
```bash
# Solution: Ensure JWT_SECRET is set and consistent
# Generate new secret: openssl rand -base64 64
```

#### **4. Frontend Build Errors**
```bash
# Solution: Check VITE_API_BASE_URL is set correctly
# Should point to deployed backend URL
```

#### **5. Assignment Generation Fails**
```bash
# Solution: Ensure students and experiments exist first
# Check database tables have data
```

### **Debugging Commands**

```bash
# Check backend logs (Render)
# Go to Render Dashboard → Logs

# Check frontend build (Vercel)
# Go to Vercel Dashboard → Build Logs

# Test API directly
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  https://your-backend.onrender.com/api/students
```

---

## 🎯 **Production URLs (Placeholders)**

Replace these with your actual deployed URLs:

- **Frontend**: `https://lab-experiment-frontend.vercel.app`
- **Backend**: `https://lab-experiment-backend.onrender.com`
- **Database**: Neon/Supabase connection string

---

## 🔄 **CI/CD Pipeline**

Both platforms provide automatic deployment:

### **Render (Backend)**
- Auto-deploy on push to `main` branch
- Health checks ensure service is running
- Rollback available in dashboard

### **Vercel (Frontend)**
- Auto-deploy on push to `main` branch
- Preview deployments for PRs
- Instant rollback to previous versions

---

## 📈 **Monitoring**

### **Backend Health**
```bash
# Health endpoint
https://your-backend.onrender.com/api/actuator/health

# Application info
https://your-backend.onrender.com/api/actuator/info
```

### **Frontend Analytics**
- Vercel Analytics (built-in)
- Google Analytics (optional)

---

## 🎉 **Deployment Complete!**

Your Random Lab Experiment Record System is now live and accessible to users worldwide!

### **Next Steps**
1. **Share URLs**: Distribute frontend URL to users
2. **Monitor**: Check logs and performance
3. **Backup**: Regular database backups
4. **Updates**: CI/CD handles deployments automatically

---

## 📞 **Support**

For issues:
- **Backend**: Check Render logs
- **Frontend**: Check Vercel build logs
- **Database**: Contact Neon/Supabase support
- **General**: Review this guide and troubleshoot section
