# 🚀 **Deployment Checklist & Testing Guide**

## 📋 **Pre-Deployment Checklist**

### **✅ Backend Preparation**
- [ ] `application-prod.properties` configured
- [ ] `Dockerfile` optimized for production
- [ ] `render.yaml` with correct environment variables
- [ ] JWT secret generated (64 characters)
- [ ] CORS origins configured
- [ ] Health check endpoint working (`/api/actuator/health`)
- [ ] All API endpoints tested locally

### **✅ Frontend Preparation**
- [ ] `vercel.json` configured for production
- [ ] Environment variables set (`VITE_API_BASE_URL`)
- [ ] API service uses environment variable
- [ ] TypeScript types updated for production
- [ ] Build process tested locally (`npm run build`)
- [ ] All pages render correctly in production build

### **✅ Database Setup**
- [ ] Neon/Supabase account created
- [ ] Database instance created
- [ ] Connection string obtained
- [ ] Database permissions configured
- [ ] SSL mode enabled

---

## 🗄️ **Database Deployment**

### **Neon Setup**
```bash
# 1. Create Project
Project Name: lab-experiment-db
Region: Choose nearest
PostgreSQL Version: 15

# 2. Get Connection String
Dashboard → Connection Details → Copy
# Format: postgresql://user:password@host:port/db?sslmode=require
```

### **Supabase Alternative**
```bash
# 1. Create Project
Project Name: lab-experiment-db
Database Password: Create strong password

# 2. Get Connection String
Settings → Database → Connection string
# Format: postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres
```

---

## 🔧 **Backend Deployment (Render)**

### **1. Connect Repository**
```bash
1. Go to render.com
2. Sign up with GitHub
3. Click "New" → "Web Service"
4. Select your repository
5. Root Directory: backend
```

### **2. Configure Service**
```bash
Name: lab-experiment-backend
Runtime: Docker
Instance Type: Free
AutoDeploy: ✅
Health Check Path: /api/actuator/health
```

### **3. Environment Variables**
```bash
SPRING_PROFILES_ACTIVE=production
DATABASE_URL=your-neon-connection-string
JWT_SECRET=your-64-character-secret
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
JWT_EXPIRATION=86400000
PORT=8080
```

### **4. Deploy & Verify**
```bash
# Click "Create Web Service"
# Wait for deployment to complete
# Test health endpoint:
curl https://your-backend.onrender.com/api/actuator/health
```

---

## 🎨 **Frontend Deployment (Vercel)**

### **1. Connect Repository**
```bash
1. Go to vercel.com
2. Sign up with GitHub
3. Click "New Project"
4. Select your repository
5. Root Directory: frontend
```

### **2. Configure Build**
```bash
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

### **3. Environment Variables**
```bash
VITE_API_BASE_URL=https://your-backend.onrender.com/api
```

### **4. Deploy & Verify**
```bash
# Click "Deploy"
# Wait for build to complete
# Visit your Vercel URL
# Test login functionality
```

---

## 🧪 **Post-Deployment Testing**

### **1. Authentication Test**
```bash
# Test login endpoint
curl -X POST https://your-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Expected: {"token":"jwt-token","username":"admin","message":"Login successful"}
```

### **2. Frontend Test**
```bash
# 1. Open frontend URL
# 2. Login with admin/admin123
# 3. Verify dashboard loads with real data
# 4. Test each page functionality
```

### **3. CRUD Operations Test**
```bash
# Students:
- Add new student
- Edit existing student
- Delete student
- Search functionality

# Experiments:
- Add new experiment
- Edit experiment
- Delete experiment

# Assignments:
- Generate random assignments
- View assignment distribution
- Clear assignments

# Marks:
- Enter marks for students
- Verify auto-calculation
- Check grade assignment
```

### **4. Database Verification**
```bash
# Connect to your database
# Verify all tables exist:
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';

# Verify data exists:
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM students;
SELECT COUNT(*) FROM experiments;
SELECT COUNT(*) FROM assignments;
SELECT COUNT(*) FROM marks;
```

---

## 🔍 **Troubleshooting Guide**

### **Common Issues & Solutions**

#### **1. CORS Errors**
```bash
# Problem: Frontend can't connect to backend
# Solution: Add frontend URL to CORS_ALLOWED_ORIGINS
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
```

#### **2. Database Connection Failed**
```bash
# Problem: Backend can't connect to database
# Solution: Verify DATABASE_URL format
# Should include: ?sslmode=require
# Example: postgresql://user:pass@host:5432/db?sslmode=require
```

#### **3. JWT Token Issues**
```bash
# Problem: Authentication fails
# Solution: Generate new JWT secret
openssl rand -base64 64
# Update JWT_SECRET environment variable
```

#### **4. Build Failures**
```bash
# Problem: Frontend build fails
# Solution: Check VITE_API_BASE_URL is set
# Verify all dependencies installed
```

#### **5. Assignment Generation Fails**
```bash
# Problem: Can't generate assignments
# Solution: Ensure students and experiments exist
# Check database tables have data
```

---

## 📊 **Performance Monitoring**

### **Backend Health Checks**
```bash
# Health endpoint
https://your-backend.onrender.com/api/actuator/health

# Application info
https://your-backend.onrender.com/api/actuator/info
```

### **Frontend Analytics**
```bash
# Vercel Analytics (built-in)
# Google Analytics (optional)
```

---

## 🔄 **CI/CD Pipeline**

### **Automatic Deployments**
```bash
# Backend (Render):
- Auto-deploy on push to main branch
- Health checks ensure service is running
- Rollback available in dashboard

# Frontend (Vercel):
- Auto-deploy on push to main branch
- Preview deployments for PRs
- Instant rollback to previous versions
```

---

## 📞 **Support & Maintenance**

### **Regular Tasks**
```bash
# Weekly:
- Check deployment logs
- Monitor database usage
- Verify all functionality working

# Monthly:
- Update dependencies
- Review security settings
- Backup database (automatic with Neon/Supabase)
```

### **Emergency Contacts**
```bash
# Backend Issues: Check Render logs
# Frontend Issues: Check Vercel build logs
# Database Issues: Contact Neon/Supabase support
```

---

## ✅ **Final Verification Checklist**

### **Before Going Live**
- [ ] All environment variables set correctly
- [ ] Frontend can connect to backend
- [ ] Authentication working
- [ ] All CRUD operations functional
- [ ] Assignment generation working
- [ ] Marks auto-calculation working
- [ ] Dashboard showing real data
- [ ] No CORS errors in browser console
- [ ] Database tables created and populated
- [ ] Health checks passing

### **After Deployment**
- [ ] Share frontend URL with users
- [ ] Monitor first 24 hours for issues
- [ ] Collect user feedback
- [ ] Plan for scaling if needed

---

## 🎉 **Deployment Success!**

Your Random Lab Experiment Record System is now live and ready for real-world usage!

### **Live URLs**
- **Frontend**: Your Vercel URL
- **Backend**: Your Render URL
- **Database**: Your Neon/Supabase instance

### **Next Steps**
1. **Share** the frontend URL with users
2. **Monitor** system performance
3. **Collect** user feedback
4. **Maintain** regular updates

**🚀 Your application is now deployed and accessible worldwide!**
