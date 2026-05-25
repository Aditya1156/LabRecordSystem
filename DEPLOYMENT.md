# 🚀 Deployment Guide

This guide covers deploying the Random Lab Experiment Record System to production platforms.

## 📋 Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend) + Supabase (Database)

#### Frontend Deployment (Vercel)

1. **Prepare Environment Variables**
   ```bash
   # Copy .env.example to .env.production
   cp frontend/.env.example frontend/.env.production
   
   # Update with production API URL
   VITE_API_BASE_URL=https://your-backend-name.onrender.com/api
   VITE_NODE_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

2. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

3. **Deploy to Vercel**
   ```bash
   cd frontend
   vercel --prod
   ```

4. **Configure Environment Variables in Vercel Dashboard**
   - Go to Vercel dashboard → Project → Settings → Environment Variables
   - Add `VITE_API_BASE_URL` with your Render backend URL

#### Backend Deployment (Render)

1. **Prepare for Docker**
   - The `Dockerfile` is already configured
   - Update `render.yaml` with your settings

2. **Connect GitHub Repository**
   - Go to Render dashboard
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `backend` directory

3. **Configure Environment Variables**
   ```bash
   # In Render dashboard, set these environment variables:
   SPRING_PROFILES_ACTIVE=production
   DATABASE_URL=postgresql://user:password@host:port/database
   JWT_SECRET=your-super-secret-jwt-key
   CORS_ALLOWED_ORIGINS=https://your-frontend-domain.vercel.app
   ```

4. **Deploy**
   - Render will automatically build and deploy
   - The app will be available at `https://your-app-name.onrender.com`

#### Database Setup (Supabase)

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note the database connection string

2. **Run Database Schema**
   ```sql
   -- Run the schema from database/schema.sql
   -- Or use Supabase SQL editor to create tables
   ```

3. **Update Backend Configuration**
   - Set `DATABASE_URL` in Render to your Supabase connection string

---

### Option 2: Railway (All-in-One)

1. **Prepare Railway**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login
   railway login
   ```

2. **Configure Railway**
   ```yaml
   # railway.toml
   [build]
   builder = "NIXPACKS"
   
   [deploy]
   startCommand = "java -jar target/experiment-record-system-0.0.1-SNAPSHOT.jar"
   
   [[services]]
   name = "lab-experiment-system"
   
   [services.variables]
   SPRING_PROFILES_ACTIVE = "production"
   JWT_SECRET = "your-jwt-secret"
   ```

3. **Deploy**
   ```bash
   railway init
   railway up
   ```

---

### Option 3: AWS (Production Grade)

#### Frontend (S3 + CloudFront)

1. **Build for Production**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to S3**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name --delete
   aws s3 website s3://your-bucket-name --index-document index.html
   ```

3. **Configure CloudFront**
   - Create CloudFront distribution
   - Set origin to S3 bucket
   - Configure caching and security

#### Backend (EC2 + RDS)

1. **Launch EC2 Instance**
   - Ubuntu 22.04 LTS
   - Security groups: 22, 80, 443, 8080

2. **Install Dependencies**
   ```bash
   sudo apt update
   sudo apt install -y openjdk-17-jdk maven postgresql
   ```

3. **Setup Application**
   ```bash
   # Clone repository
   git clone <your-repo>
   cd lab-experiment-system/backend
   
   # Build application
   mvn clean package -DskipTests
   
   # Run as service
   sudo systemctl start lab-experiment
   sudo systemctl enable lab-experiment
   ```

---

## 🔧 Production Configuration

### Backend Production Settings

Update `application.properties` for production:

```properties
# Server Configuration
server.port=8080
server.address=0.0.0.0

# Database Configuration
spring.datasource.url=${DATABASE_URL}
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}

# JPA Configuration
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=false

# JWT Configuration
jwt.secret=${JWT_SECRET}
jwt.expiration=86400000

# CORS Configuration
spring.web.cors.allowed-origins=${CORS_ALLOWED_ORIGINS}
spring.web.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
spring.web.cors.allowed-headers=*
spring.web.cors.allow-credentials=true

# Production Security
management.endpoints.web.exposure.include=health,info
management.endpoint.health.show-details=when-authorized
```

### Frontend Production Settings

Update `vite.config.ts`:

```typescript
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          query: ['@tanstack/react-query'],
        },
      },
    },
  },
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_API_BASE_URL || 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      }
    }
  }
});
```

---

## 🔒 Security Best Practices

### Backend Security

1. **Environment Variables**
   - Never commit secrets to Git
   - Use platform-specific secret management
   - Rotate JWT secrets regularly

2. **Database Security**
   - Use SSL connections
   - Implement connection pooling
   - Regular backups

3. **API Security**
   - Rate limiting
   - Input validation
   - HTTPS only in production

### Frontend Security

1. **Content Security Policy**
   ```html
   <meta http-equiv="Content-Security-Policy" 
         content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';">
   ```

2. **Environment Variables**
   - Use `.env.production` for production
   - Never expose sensitive data

---

## 📊 Monitoring & Logging

### Application Monitoring

1. **Health Checks**
   - `/api/health` endpoint
   - Database connectivity checks
   - External service monitoring

2. **Logging**
   ```properties
   # application.properties
   logging.level.com.lab.experiment=INFO
   logging.pattern.console=%d{yyyy-MM-dd HH:mm:ss} - %msg%n
   logging.file.name=logs/application.log
   ```

3. **Error Tracking**
   - Consider Sentry for error tracking
   - Set up alerts for critical errors

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Render
        uses: johnnyhuy/render-deploy-action@v0.0.6
        with:
          service-id: ${{ secrets.RENDER_SERVICE_ID }}
          api-key: ${{ secrets.RENDER_API_KEY }}
```

---

## 🎯 Performance Optimization

### Frontend Optimization

1. **Bundle Analysis**
   ```bash
   npm run build -- --analyze
   ```

2. **Image Optimization**
   - Use WebP format
   - Implement lazy loading
   - Compress images

3. **Caching Strategy**
   - Static assets: 1 year
   - API responses: 5 minutes
   - HTML: no-cache

### Backend Optimization

1. **Database Optimization**
   - Add indexes to frequently queried columns
   - Use connection pooling
   - Implement query caching

2. **Application Performance**
   - Enable GZIP compression
   - Use CDN for static assets
   - Implement request caching

---

## 📱 Testing in Production

1. **Smoke Tests**
   ```bash
   # Test critical endpoints
   curl https://your-api.com/api/health
   curl https://your-api.com/api/students
   ```

2. **Load Testing**
   - Use tools like k6 or Artillery
   - Test under realistic load
   - Monitor performance metrics

3. **User Acceptance Testing**
   - Test complete user flows
   - Verify all features work
   - Check responsive design

---

## 🆘 Troubleshooting

### Common Production Issues

1. **CORS Errors**
   - Check allowed origins in backend
   - Verify frontend URL is correct
   - Ensure HTTPS is used

2. **Database Connection Issues**
   - Verify connection string
   - Check firewall rules
   - Test database connectivity

3. **Build Failures**
   - Check environment variables
   - Verify dependencies
   - Review build logs

4. **Performance Issues**
   - Monitor resource usage
   - Check database queries
   - Analyze bundle size

---

## 📞 Support

For deployment issues:
1. Check platform-specific documentation
2. Review application logs
3. Monitor error tracking
4. Test in staging environment first

Remember to always test deployments thoroughly before going to production!
