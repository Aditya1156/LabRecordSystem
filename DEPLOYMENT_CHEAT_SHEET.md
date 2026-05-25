# 🚀 **Deployment Cheat Sheet - Quick Reference**

## 🗄️ **Step 1: Neon Database (5 minutes)**
1. Go to [neon.tech](https://neon.tech) → Sign up
2. Create project: `lab-experiment-db`
3. Copy connection string: `postgresql://user:pass@host:5432/db?sslmode=require`
4. Save: DB_URL, DB_USERNAME, DB_PASSWORD

---

## 🔧 **Step 2: Render Backend (10 minutes)**
1. Go to [render.com](https://render.com) → Sign up
2. New → Web Service → Your GitHub repo
3. Configure:
   ```
   Root: backend
   Runtime: Java
   Build: mvn clean install
   Start: java -jar target/*.jar
   ```
4. Environment Variables:
   ```
   DB_URL=your-neon-connection-string
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   JWT_SECRET=openssl-rand-base64-64-chars
   CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
   ```
5. Deploy → Wait 5 minutes
6. Test: `curl https://your-backend.onrender.com/api/actuator/health`

---

## 🎨 **Step 3: Vercel Frontend (5 minutes)**
1. Go to [vercel.com](https://vercel.com) → Sign up
2. New Project → Your GitHub repo
3. Configure:
   ```
   Root: frontend
   Framework: Vite
   Build: npm run build
   ```
4. Environment Variables:
   ```
   VITE_API_URL=https://your-backend.onrender.com/api
   ```
5. Deploy → Wait 2 minutes
6. Visit your URL → Test login: admin/admin123

---

## 🧪 **Step 4: Quick Testing (5 minutes)**
- [ ] Login works
- [ ] Add student
- [ ] Add experiment  
- [ ] Generate assignments
- [ ] Enter marks
- [ ] Dashboard shows data

---

## 🔥 **Quick Fixes**

### **CORS Error**
```bash
# Update Render environment variable
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
```

### **Database Error**
```bash
# Verify DB_URL format
postgresql://user:pass@host:5432/db?sslmode=require
```

### **JWT Error**
```bash
# Generate new secret
openssl rand -base64 64
# Update JWT_SECRET in Render
```

---

## 🎯 **Your URLs**
- Frontend: `https://your-project.vercel.app`
- Backend: `https://your-backend.onrender.com`
- Database: Neon dashboard

---

## 📞 **Need Help?**
- Check: FINAL_EXECUTION_PLAN.md
- Debug: Common issues section
- Test: Full checklist

**🚀 You're live! Share your Vercel URL!**
