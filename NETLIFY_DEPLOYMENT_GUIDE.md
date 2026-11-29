# Deploying EduAssess Global to Netlify + Cloud Backend

## Overview

- **Frontend**: Deploy to **Netlify** (Free tier available)
- **Backend**: Deploy to **Heroku**, **Railway**, or **Render** (Free tier available)
- **Database**: Deploy to **AWS RDS** or **PlanetScale** (Free tier available)

---

## Part 1: Deploy Frontend to Netlify

### Step 1: Create Netlify Account

1. Go to https://netlify.com
2. Click **Sign up**
3. Choose **GitHub** (recommended)
4. Authorize Netlify to access your GitHub

### Step 2: Prepare Frontend for Netlify

```bash
cd frontend
npm install
npm run build
```

This creates a `build/` folder ready for deployment.

### Step 3: Create GitHub Repository

```bash
cd frontend
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/eduassess-frontend.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy to Netlify

**Option A: Using Netlify UI (Easiest)**

1. Go to https://app.netlify.com
2. Click **Add new site** → **Import an existing project**
3. Choose **GitHub**
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
6. Click **Deploy site**

**Option B: Using Netlify CLI**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
cd frontend
netlify deploy --prod
```

### Step 5: Configure Environment Variables

1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Add environment variable:
   ```
   REACT_APP_API_URL=https://your-backend-url.com/api
   ```
3. Redeploy site

### Step 6: Verify Frontend Deployment

- Your site will be at: `https://your-site-name.netlify.app`
- Check that it loads without errors
- Test login/register (will fail until backend is deployed)

---

## Part 2: Deploy Backend to Heroku

### Step 1: Create Heroku Account

1. Go to https://heroku.com
2. Click **Sign up**
3. Verify email
4. Create account

### Step 2: Install Heroku CLI

```bash
# Windows
choco install heroku-cli

# Mac
brew tap heroku/brew && brew install heroku

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

### Step 3: Create Heroku App

```bash
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Add MySQL database
heroku addons:create cleardb:ignite
```

### Step 4: Prepare Backend for Heroku

Create `Procfile` in backend root:
```
web: java -Dserver.port=$PORT $JAVA_OPTS -jar target/auth-service-0.0.1-SNAPSHOT.jar
```

Create `system.properties` in backend root:
```
java.runtime.version=21
```

### Step 5: Configure Environment Variables

```bash
heroku config:set \
  SPRING_DATASOURCE_URL=mysql://user:pass@host/db \
  SPRING_DATASOURCE_USERNAME=user \
  SPRING_DATASOURCE_PASSWORD=pass \
  JWT_SECRET=your-secret-key-here \
  ADMIN_APPROVAL_CODE=ADMIN_SECRET_2024
```

### Step 6: Deploy Backend

```bash
cd backend/auth-service
mvn clean package -DskipTests
git push heroku main
```

### Step 7: Verify Backend Deployment

```bash
# Check logs
heroku logs --tail

# Test API
curl https://your-app-name.herokuapp.com/api/auth/health
```

---

## Part 3: Deploy Database to PlanetScale (MySQL)

### Step 1: Create PlanetScale Account

1. Go to https://planetscale.com
2. Click **Sign up**
3. Verify email

### Step 2: Create Database

1. Click **Create a database**
2. Name: `eduassess`
3. Region: Choose closest to you
4. Click **Create database**

### Step 3: Get Connection String

1. Click **Connect**
2. Choose **MySQL**
3. Copy connection string
4. Use in backend configuration

### Step 4: Create Tables

```bash
# Connect to PlanetScale
mysql -h aws.connect.psdb.cloud -u root -p

# Create databases
CREATE DATABASE auth_db;
CREATE DATABASE exam_db;
CREATE DATABASE submission_db;
CREATE DATABASE evaluation_db;
CREATE DATABASE analytics_db;
```

---

## Part 4: Complete Deployment Setup

### Step 1: Update Frontend API URL

Edit `frontend/.env.production`:
```
REACT_APP_API_URL=https://your-backend-url.herokuapp.com/api
```

### Step 2: Update Backend Configuration

Update `backend/auth-service/src/main/resources/application-prod.properties`:
```properties
spring.datasource.url=mysql://user:pass@aws.connect.psdb.cloud/auth_db
spring.datasource.username=user
spring.datasource.password=pass
spring.jpa.hibernate.ddl-auto=update
server.port=8080
```

### Step 3: Deploy All Services

```bash
# Deploy Auth Service
cd backend/auth-service
mvn clean package -DskipTests
git push heroku main

# Deploy Exam Service
cd ../exam-service
mvn clean package -DskipTests
heroku create exam-service-app
git push heroku main

# Repeat for other services...
```

### Step 4: Configure CORS

Update `backend/auth-service/src/main/java/com/klu/authservice/config/CorsConfig.java`:
```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("https://your-site-name.netlify.app")
            .allowedMethods("GET", "POST", "PUT", "DELETE")
            .allowCredentials(true);
    }
}
```

---

## Part 5: Alternative: Deploy Backend to Railway

### Step 1: Create Railway Account

1. Go to https://railway.app
2. Click **Start Project**
3. Sign up with GitHub

### Step 2: Create New Project

1. Click **New Project**
2. Select **Deploy from GitHub repo**
3. Choose your backend repository

### Step 3: Configure Environment

1. Go to **Variables**
2. Add:
   ```
   SPRING_DATASOURCE_URL=mysql://...
   SPRING_DATASOURCE_USERNAME=...
   SPRING_DATASOURCE_PASSWORD=...
   JWT_SECRET=...
   ```

### Step 4: Deploy

Railway auto-deploys on push to main branch.

---

## Part 6: Alternative: Deploy Backend to Render

### Step 1: Create Render Account

1. Go to https://render.com
2. Sign up with GitHub

### Step 2: Create Web Service

1. Click **New +** → **Web Service**
2. Connect GitHub repository
3. Configure:
   - **Build command**: `mvn clean package -DskipTests`
   - **Start command**: `java -jar target/auth-service-0.0.1-SNAPSHOT.jar`

### Step 3: Add Environment Variables

1. Go to **Environment**
2. Add all required variables

### Step 4: Deploy

Click **Deploy** to start deployment.

---

## Part 7: Setup Custom Domain (Optional)

### For Netlify Frontend

1. Go to **Site settings** → **Domain management**
2. Click **Add custom domain**
3. Enter your domain
4. Update DNS records at your domain provider

### For Backend (Heroku/Railway/Render)

1. Get the app URL
2. Update frontend API URL to use custom domain
3. Configure DNS CNAME record

---

## Part 8: Monitoring & Logs

### Netlify Logs
```bash
netlify logs
```

### Heroku Logs
```bash
heroku logs --tail
```

### Railway Logs
- View in Railway dashboard

### Render Logs
- View in Render dashboard

---

## Part 9: Troubleshooting

### Frontend Not Loading
- Check Netlify build logs
- Verify environment variables
- Check browser console (F12)

### Backend API Not Responding
- Check service logs
- Verify database connection
- Check CORS configuration
- Verify environment variables

### Database Connection Error
- Check connection string
- Verify credentials
- Check firewall rules
- Verify database exists

### CORS Error
- Add frontend URL to CORS configuration
- Redeploy backend
- Clear browser cache

---

## Part 10: Cost Breakdown

| Service | Free Tier | Cost |
|---------|-----------|------|
| Netlify | ✅ Yes | $0/month |
| Heroku | ❌ No | $7+/month |
| Railway | ✅ Yes | $0-5/month |
| Render | ✅ Yes | $0-7/month |
| PlanetScale | ✅ Yes | $0-29/month |
| AWS RDS | ✅ Limited | $0-15/month |

**Recommended Free Stack**:
- Frontend: Netlify (Free)
- Backend: Railway or Render (Free)
- Database: PlanetScale (Free)
- **Total Cost**: $0/month

---

## Part 11: Quick Deployment Steps

### 1. Frontend to Netlify (10 minutes)
```bash
cd frontend
npm run build
# Push to GitHub
# Connect to Netlify
# Done!
```

### 2. Backend to Railway (15 minutes)
```bash
cd backend/auth-service
# Push to GitHub
# Connect to Railway
# Add environment variables
# Done!
```

### 3. Database to PlanetScale (5 minutes)
```bash
# Create account
# Create database
# Get connection string
# Done!
```

**Total deployment time: ~30 minutes**

---

## Part 12: Deployment Checklist

### Frontend (Netlify)
- [ ] Create Netlify account
- [ ] Push frontend to GitHub
- [ ] Connect GitHub to Netlify
- [ ] Configure build settings
- [ ] Add environment variables
- [ ] Verify deployment
- [ ] Test frontend loads

### Backend (Railway/Render/Heroku)
- [ ] Create account
- [ ] Push backend to GitHub
- [ ] Connect GitHub to service
- [ ] Add environment variables
- [ ] Configure database connection
- [ ] Deploy
- [ ] Verify API responds

### Database (PlanetScale)
- [ ] Create PlanetScale account
- [ ] Create database
- [ ] Get connection string
- [ ] Create tables
- [ ] Verify connection

### Integration
- [ ] Update frontend API URL
- [ ] Configure CORS
- [ ] Test login/register
- [ ] Test exam creation
- [ ] Test submission
- [ ] Verify analytics

---

## Part 13: Final URLs

After deployment, you'll have:

```
Frontend: https://your-site-name.netlify.app
Backend: https://your-backend-app.railway.app/api
Database: mysql://user:pass@aws.connect.psdb.cloud/auth_db
```

---

## Part 14: Continuous Deployment

### Netlify
- Auto-deploys on push to main branch
- No additional setup needed

### Railway/Render
- Auto-deploys on push to main branch
- No additional setup needed

### GitHub Actions (Optional)
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Netlify
        run: npm run build && netlify deploy --prod
```

---

## Part 15: Support & Resources

### Netlify Docs
- https://docs.netlify.com

### Railway Docs
- https://docs.railway.app

### Render Docs
- https://render.com/docs

### PlanetScale Docs
- https://planetscale.com/docs

---

## Summary

✅ **Frontend**: Netlify (Free)
✅ **Backend**: Railway/Render (Free)
✅ **Database**: PlanetScale (Free)
✅ **Total Cost**: $0/month

**Ready to deploy? Start with Netlify!**

