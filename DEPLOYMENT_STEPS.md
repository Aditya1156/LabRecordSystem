# 🚀 **Production Deployment Guide**

## 🎯 **Overview**

Deploy your Random Lab Experiment Record System to production with Render (backend) + Vercel (frontend) + Neon (database).

---

## 📋 **Prerequisites**

- **GitHub Repository** with your project code
- **Render Account** (for backend deployment)
- **Vercel Account** (for frontend deployment)
- **Neon Account** (for PostgreSQL database)

---

## 🗄️ **Step 1: Database Setup (Neon)**

### **1.1 Create Neon Database**
1. Go to [neon.tech](https://neon.tech)
2. Sign up with GitHub
3. Click "New Project"
4. Configure:
   ```
   Project Name: lab-experiment-db
   Database Name: lab_experiment_db
   Region: Choose nearest to your users
   PostgreSQL Version: 15
   ```
5. Click "Create Project"

### **1.2 Get Connection String**
1. Go to your Neon project dashboard
2. Click "Connection Details"
3. Copy the connection string:
   ```
   postgresql://username:password@host:port/dbname?sslmode=require
   ```

### **1.3 Database Connection Format**
```
DB_URL=postgresql://username:password@host:5432/lab_experiment_db?sslmode=require
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

---

## 🔧 **Step 2: Backend Deployment (Render)**

### **2.1 Prepare Backend**
Your backend is already configured with environment variables in `application.properties`.

### **2.2 Deploy to Render**
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Click "New" → "Web Service"
4. Configure:
   ```
   Repository: your-username/lab-experiment-system
   Branch: main
   Root Directory: backend
   Runtime: Java
   Build Command: mvn clean install
   Start Command: java -jar target/*.jar
   Instance Type: Free
   ```
5. Click "Create Web Service"

### **2.3 Set Environment Variables**
In Render Dashboard → your service → Environment:
```
DB_URL=postgresql://username:password@host:5432/lab_experiment_db?sslmode=require
DB_USERNAME=your_username
DB_PASSWORD=your_password
JWT_SECRET=your-64-character-secret-key
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
```

### **2.4 Generate JWT Secret**
```bash
# Generate a secure 64-character JWT secret
openssl rand -base64 64
```

---

## 🎨 **Step 3: Frontend Deployment (Vercel)**

### **3.1 Prepare Frontend**
Your frontend is already configured to use environment variables.

### **3.2 Deploy to Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Configure:
   ```
   Repository: your-username/lab-experiment-system
   Root Directory: frontend
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```
5. Click "Deploy"

### **3.3 Set Environment Variables**
In Vercel Dashboard → your project → Settings → Environment Variables:
```
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## 🔒 **Step 4: CORS Configuration**

Your backend is already configured to accept requests from:
- `http://localhost:5173` (local development)
- `http://localhost:3000` (alternative local)
- `https://*.vercel.app` (production frontend)
- `https://*.netlify.app` (alternative frontend)

---

## 🧪 **Step 5: Test Live System**

### **5.1 Backend Health Check**
```bash
curl https://your-backend.onrender.com/api/auth/validate
```

### **5.2 Test Authentication**
```bash
curl -X POST https://your-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### **5.3 Frontend Testing**
1. Open your Vercel URL
2. Login with: `admin` / `admin123`
3. Test all features:
   - ✅ Students CRUD
   - ✅ Experiments CRUD
   - ✅ Random Assignment Generation
   - ✅ Marks Entry + Auto Calculation
   - ✅ Dashboard Real Data

---

## 📊 **Environment Variables Summary**

### **Backend (Render)**
```bash
DB_URL=postgresql://user:pass@host:5432/db?sslmode=require
DB_USERNAME=your_username
DB_PASSWORD=your_password
JWT_SECRET=your-64-character-secret
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
```

### **Frontend (Vercel)**
```bash
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## 🔍 **Troubleshooting**

### **Common Issues**

#### **CORS Error**
```
Solution: Add your Vercel URL to CORS_ALLOWED_ORIGINS
```

#### **Database Connection Failed**
```
Solution: Verify DB_URL format includes ?sslmode=require
```

#### **JWT Token Issues**
```
Solution: Regenerate JWT_SECRET and redeploy backend
```

#### **Frontend Can't Connect**
```
Solution: Check VITE_API_URL is correctly set
```

---

## 🎉 **Deployment Complete!**

Your application is now live at:
- **Frontend**: `https://your-project.vercel.app`
- **Backend**: `https://your-backend.onrender.com`

### **Next Steps**
1. **Share your Vercel URL** with others
2. **Add to portfolio/resume**
3. **Prepare for interviews**
4. **Monitor for issues**

---

## 📞 **Support**

- **Render**: Check deployment logs
- **Vercel**: Check build logs
- **Neon**: Check database dashboard
- **Issues**: Review troubleshooting section
